/**
 * Puente del origen antiguo (calculapanama.com/finanzas/mi-quincena/). Solo se monta cuando
 * Mi Quincena ya vive en el origen de la app. Lee el presupuesto antiguo, ofrece una copia
 * descargable y lo traslada al origen de la app. Tras una confirmación verificada no lo borra: lo conserva como respaldo
 * (BACKUP_KEY) hasta que el usuario decida descargarlo o borrarlo (CP-ADS-004: nunca se borran datos automáticamente).
 */
import { BACKUP_KEY, BUDGET_KEY, MIGRATED_FLAG_KEY, REHEARSAL_BACKUP_KEY, REHEARSAL_FLAG_KEY, REHEARSAL_KEY } from './storage-keys';
import { MIGRATION, confirmsTransfer, isImportResult, sha256Hex, type ImportResult } from './migration';

type Outcome = ImportResult | { status: 'timeout' | 'unavailable' };

function transfer(root: HTMLElement, appOrigin: string, payload: string, sha256: string, overwrite: boolean, rehearsal: boolean): Promise<Outcome> {
  return new Promise(resolve => {
    const id = crypto.randomUUID();
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.title = 'Traslado de Mi Quincena';
    frame.src = `${appOrigin}/importar/`;
    let timer = window.setTimeout(() => finish({ status: 'timeout' }), MIGRATION.timeoutMs);
    function onMessage(event: MessageEvent) {
      if (event.origin !== appOrigin || event.source !== frame.contentWindow) return;
      if (event.data?.type === MIGRATION.ready) {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => finish({ status: 'timeout' }), MIGRATION.timeoutMs);
        frame.contentWindow?.postMessage({ type: MIGRATION.data, version: MIGRATION.version, id, payload, sha256, overwrite, ...(rehearsal ? { channel: 'ensayo' } : {}) }, appOrigin);
      } else if (isImportResult(event.data, id)) finish(event.data);
    }
    function finish(outcome: Outcome) {
      window.clearTimeout(timer);
      window.removeEventListener('message', onMessage);
      frame.remove();
      resolve(outcome);
    }
    window.addEventListener('message', onMessage);
    frame.addEventListener('error', () => finish({ status: 'unavailable' }));
    root.append(frame);
  });
}

export function mountMigration(root: HTMLElement) {
  const appOrigin = root.dataset.appOrigin ?? '';
  // Modo ensayo: claves separadas; nunca lee, envía ni borra el presupuesto real.
  const rehearsal = root.dataset.channel === 'ensayo';
  const KEY = rehearsal ? REHEARSAL_KEY : BUDGET_KEY;
  const FLAG = rehearsal ? REHEARSAL_FLAG_KEY : MIGRATED_FLAG_KEY;
  const BACKUP = rehearsal ? REHEARSAL_BACKUP_KEY : BACKUP_KEY;
  const panel = root.querySelector<HTMLElement>('[data-migration-panel]');
  const done = root.querySelector<HTMLElement>('[data-migration-done]');
  const status = root.querySelector<HTMLElement>('[data-migration-status]');
  const move = root.querySelector<HTMLButtonElement>('[data-migration-move]');
  const download = root.querySelector<HTMLAnchorElement>('[data-migration-download]');
  if (!panel || !done || !status || !move || !download || !appOrigin) return;
  const backupBox = root.querySelector<HTMLElement>('[data-backup]');
  const backupDownload = root.querySelector<HTMLAnchorElement>('[data-backup-download]');
  const backupDelete = root.querySelector<HTMLButtonElement>('[data-backup-delete]');
  const backupStatus = root.querySelector<HTMLElement>('[data-backup-status]');
  /** Muestra el respaldo, si existe, con su descarga. Solo el usuario puede borrarlo. */
  const showBackup = () => {
    let backup: string | null = null;
    try { backup = localStorage.getItem(BACKUP); } catch { backup = null; }
    if (backupBox) backupBox.hidden = backup === null;
    if (backup !== null && backupDownload) { backupDownload.download = 'mi-quincena-respaldo.json'; backupDownload.href = URL.createObjectURL(new Blob([backup], { type: 'application/json' })); }
    return backup !== null;
  };
  backupDelete?.addEventListener('click', () => {
    if (!window.confirm('¿Borrar la copia de respaldo de este navegador? Tu presupuesto sigue en la nueva dirección. Esta acción no se puede deshacer.')) return;
    try { localStorage.removeItem(BACKUP); } catch { if (backupStatus) backupStatus.textContent = 'No se pudo borrar la copia de respaldo. Inténtalo de nuevo.'; return; }
    showBackup();
    if (backupStatus) backupStatus.textContent = 'Copia de respaldo borrada de este navegador.';
  });

  let payload: string | null = null;
  let flag: string | null = null;
  try { payload = localStorage.getItem(KEY); flag = localStorage.getItem(FLAG); }
  catch { panel.hidden = false; move.disabled = true; status.textContent = 'No podemos leer el almacenamiento de este navegador, así que no sabemos si guardaste un presupuesto aquí.'; return; }
  if (payload === null) { const hasBackup = showBackup(); done.hidden = flag === null && !hasBackup; if (!rehearsal) return; }

  panel.hidden = payload === null;
  // En ensayo, la página puede crear un presupuesto ficticio después de montar el puente.
  root.addEventListener('cp-rehearsal-created', () => { try { payload = localStorage.getItem(KEY); } catch { payload = null; } if (payload !== null) { download.href = URL.createObjectURL(new Blob([payload], { type: 'application/json' })); panel.hidden = false; done.hidden = true; status.textContent = ''; move.disabled = false; } });
  download.download = 'mi-quincena-copia.json';
  if (payload !== null) download.href = URL.createObjectURL(new Blob([payload], { type: 'application/json' }));

  const run = async (overwrite: boolean): Promise<void> => {
    if (payload === null) return;
    move.disabled = true;
    status.textContent = 'Trasladando tu presupuesto…';
    const sent = payload;
    const sha256 = await sha256Hex(sent);
    const outcome = await transfer(root, appOrigin, sent, sha256, overwrite, rehearsal);
    if ('id' in outcome && confirmsTransfer(outcome, sha256)) {
      try {
        if (localStorage.getItem(KEY) !== sent) { status.textContent = 'Tu presupuesto cambió durante el traslado. Vuelve a intentarlo.'; move.disabled = false; return; }
        // Primero se guarda y se comprueba el respaldo; solo entonces deja de ser el presupuesto activo de esta dirección.
        localStorage.setItem(BACKUP, sent);
        if (localStorage.getItem(BACKUP) !== sent) throw new Error('No se pudo guardar el respaldo');
        localStorage.removeItem(KEY);
        localStorage.setItem(FLAG, new Date().toISOString().slice(0, 10));
      } catch {
        status.textContent = 'Tu presupuesto ya está en la nueva dirección y el original sigue guardado en este navegador. Vuelve a intentarlo para terminar.';
        move.disabled = false;
        return;
      }
      payload = null;
      panel.hidden = true;
      done.hidden = false;
      showBackup();
      return;
    }
    if (outcome.status === 'exists') {
      const replace = window.confirm('En la nueva dirección ya hay un presupuesto distinto guardado en este navegador. ¿Quieres reemplazarlo por el de aquí? Si eliges Cancelar, los dos se conservan.');
      if (replace) return run(true);
      status.textContent = 'No se cambió nada: los dos presupuestos se conservan. Puedes descargar una copia de este.';
    } else if (outcome.status === 'invalid') {
      status.textContent = 'El presupuesto guardado aquí no tiene un formato válido, así que no se trasladó. Descarga una copia y repórtalo desde Contacto.';
    } else {
      status.textContent = 'No se pudo completar el traslado. Tu presupuesto sigue guardado en este navegador; inténtalo más tarde o descarga una copia.';
    }
    move.disabled = false;
  };
  move.addEventListener('click', () => { void run(false); });
}
