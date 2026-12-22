import { armarSolicitud, mensajeSolicitud } from '../lib/solicitud.mjs';

const form = document.querySelector<HTMLFormElement>('[data-form-alta]');
const datos = JSON.parse(document.getElementById('datos-solicitud')?.textContent || '{}');
if (form) {
  const $ = <T extends Element>(s: string) => document.querySelector<T>(s)!;
  const val = (id: string) => (document.getElementById(id) as HTMLInputElement | null)?.value ?? '';
  const marcado = (id: string) => (document.getElementById(id) as HTMLInputElement | null)?.checked ?? false;
  let ubicacion: { lat: number; lng: number } | undefined;

  // Reclamo de una ficha pública: ?ficha=osm-node-N&nombre=…
  const q = new URLSearchParams(location.search);
  const ficha = /^(osm-(node|way|relation)-\d+|pp-[a-z0-9-]+)$/.test(q.get('ficha') ?? '') ? q.get('ficha')! : '';
  if (ficha) {
    $<HTMLElement>('[data-reclamo]').hidden = false;
    const n = (q.get('nombre') ?? '').slice(0, 80);
    if (n && !val('a-negocio')) (document.getElementById('a-negocio') as HTMLInputElement).value = n;
  }

  // Productos: al marcar uno aparecen precio y detalle; el buscador filtra la lista.
  form.addEventListener('change', e => {
    const t = e.target as HTMLInputElement;
    if (t.matches('[data-vende]')) (t.closest('[data-producto]')!.querySelector('.detalle-precio') as HTMLElement).hidden = !t.checked;
  });
  $<HTMLInputElement>('[data-filtro]').addEventListener('input', e => {
    const f = (e.target as HTMLInputElement).value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    document.querySelectorAll<HTMLElement>('[data-producto]').forEach(p => {
      const n = (p.dataset.nombre ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      p.hidden = !!f && !n.includes(f) && !(p.querySelector('[data-vende]') as HTMLInputElement).checked;
    });
    document.querySelectorAll<HTMLElement>('[data-grupo]').forEach(g => { g.hidden = !g.querySelector('[data-producto]:not([hidden])'); });
  });

  const estadoUbic = $<HTMLElement>('[data-ubicacion-estado]');
  $<HTMLButtonElement>('[data-ubicar]').addEventListener('click', () => {
    if (!navigator.geolocation) { estadoUbic.textContent = 'Este teléfono no permite compartir la ubicación desde aquí.'; return; }
    estadoUbic.textContent = 'Buscando tu ubicación…';
    navigator.geolocation.getCurrentPosition(
      p => { ubicacion = { lat: p.coords.latitude, lng: p.coords.longitude }; estadoUbic.textContent = `Ubicación agregada (${ubicacion.lat.toFixed(5)}, ${ubicacion.lng.toFixed(5)}).`; },
      () => { estadoUbic.textContent = 'No se pudo obtener la ubicación. Puedes dejarla para cuando confirmemos.'; },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  });

  const errores = $<HTMLElement>('[data-errores]');
  const envio = $<HTMLElement>('[data-envio]');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const vende = [...document.querySelectorAll<HTMLInputElement>('[data-vende]:checked')].map(c => {
      const p = c.closest('[data-producto]')!;
      return { producto: c.value, precio: (p.querySelector('[data-precio]') as HTMLInputElement).value, detalle: (p.querySelector('[data-detalle]') as HTMLInputElement).value, venta: (p.querySelector('[data-venta]') as HTMLSelectElement).value };
    });
    const autoriza: Record<string, boolean> = {};
    document.querySelectorAll<HTMLInputElement>('[data-autoriza]').forEach(c => { autoriza[c.dataset.autoriza!] = c.checked; });
    const hoyPa = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
    const codigo = `SOL-${hoyPa.replaceAll('-', '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const r = armarSolicitud({
      negocio: val('a-negocio'), categoria: val('a-categoria'), sector: val('a-sector'), referencia: val('a-referencia'),
      descripcion: val('a-descripcion'), dias: val('a-dias'), horas: val('a-horas'), entregas: marcado('a-entregas'),
      pagos: [...document.querySelectorAll<HTMLInputElement>('[data-pago]:checked')].map(c => c.value),
      whatsapp: val('a-whatsapp'), telefono: val('a-telefono'), ubicacion, autoriza, quien: val('a-quien'), acepto: marcado('a-acepto'), vende, ficha
    }, { ...datos, hoy: hoyPa, codigo });
    if (r.errores.length) {
      errores.replaceChildren(Object.assign(document.createElement('p'), { textContent: 'Falta revisar esto:' }),
        Object.assign(document.createElement('ul'), {}));
      const ul = errores.querySelector('ul')!;
      r.errores.forEach(m => ul.append(Object.assign(document.createElement('li'), { textContent: m })));
      errores.hidden = false;
      errores.focus?.();
      return;
    }
    errores.hidden = true;
    const msg = mensajeSolicitud(r.alta, datos);
    $<HTMLElement>('[data-mensaje]').textContent = msg;
    const wa = $<HTMLAnchorElement>('[data-enviar-wa]');
    const co = $<HTMLAnchorElement>('[data-enviar-correo]');
    if (datos.whatsapp) { wa.href = `https://wa.me/${datos.whatsapp}?text=${encodeURIComponent(msg)}`; wa.hidden = false; }
    if (datos.correo) {
      co.href = `mailto:${datos.correo}?subject=${encodeURIComponent('Solicitud Conecta Coclé ' + r.alta.solicitud.codigo)}&body=${encodeURIComponent(msg)}`;
      co.hidden = false;
      const ct = $<HTMLElement>('[data-correo-texto]'); ct.textContent = `Si el botón de correo no abre nada, envíala a ${datos.correo}.`; ct.hidden = false;
    }
    $<HTMLElement>('[data-sin-destino]').hidden = !!(datos.whatsapp || datos.correo);
    form.hidden = true;
    envio.hidden = false;
    $<HTMLElement>('#t-envio').focus();
  });
  $<HTMLButtonElement>('[data-copiar]').addEventListener('click', () => {
    navigator.clipboard?.writeText($<HTMLElement>('[data-mensaje]').textContent ?? '')
      .then(() => { $<HTMLElement>('[data-copiado]').textContent = 'Copiada. Pégala en WhatsApp o en un correo.'; })
      .catch(() => { $<HTMLElement>('[data-copiado]').textContent = 'No se pudo copiar: selecciona el texto y cópialo.'; });
  });
  $<HTMLButtonElement>('[data-editar]').addEventListener('click', () => { envio.hidden = true; form.hidden = false; (document.getElementById('a-negocio') as HTMLElement).focus(); });
}
