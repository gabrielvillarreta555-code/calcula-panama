/**
 * Calendario de registro y pago de salarios del sector público, segundo semestre de 2026.
 * Transcrito del documento firmado por el MEF (Dirección General de Tesorería) y la Contraloría General
 * (Dirección Nacional de Métodos y Sistemas de Contabilidad). Solo se recogen las columnas «Fecha de pago»
 * y «XIII mes aprox.». Consulta: 1 de diciembre de 2026. El MEF aún no había publicado el calendario de 2027.
 */
export const PUBLIC_PAY_SOURCE = {
  title: 'MEF y Contraloría — Calendario de registro y pago de salarios, segundo semestre de 2026',
  url: 'https://www.mef.gob.pa/wp-content/uploads/2026/06/Calendario-de-Registro-y-Pago-de-Salario-Segundo-semestre-del-2026.pdf',
  index: 'https://www.mef.gob.pa/transparencia/calendario-de-pago-del-sector-publico/',
  consultedOn: '2026-12-01',
} as const;

export type PayGroup = 'jubilados' | 'grupo1' | 'grupo2' | 'grupo3';
export const PAY_GROUP_LABELS: Record<PayGroup, string> = { jubilados: 'Jubilados', grupo1: 'Grupo 1', grupo2: 'Grupo 2', grupo3: 'Grupo 3' };

/** Fechas de pago [primera quincena, segunda quincena] por mes y grupo. «Gastos de representación» coincide con jubilados. */
export const PUBLIC_PAY_2026_H2: { month: string; dates: Record<PayGroup, [string, string]>; thirteenth?: string }[] = [
  { month: 'julio', dates: { jubilados: ['2026-07-02', '2026-07-16'], grupo1: ['2026-07-13', '2026-07-27'], grupo2: ['2026-07-14', '2026-07-28'], grupo3: ['2026-07-15', '2026-07-29'] } },
  { month: 'agosto', dates: { jubilados: ['2026-08-03', '2026-08-17'], grupo1: ['2026-08-12', '2026-08-26'], grupo2: ['2026-08-13', '2026-08-27'], grupo3: ['2026-08-14', '2026-08-28'] }, thirteenth: '2026-08-06' },
  { month: 'septiembre', dates: { jubilados: ['2026-09-02', '2026-09-17'], grupo1: ['2026-09-11', '2026-09-25'], grupo2: ['2026-09-14', '2026-09-28'], grupo3: ['2026-09-15', '2026-09-29'] } },
  { month: 'octubre', dates: { jubilados: ['2026-10-01', '2026-10-16'], grupo1: ['2026-10-12', '2026-10-27'], grupo2: ['2026-10-13', '2026-10-28'], grupo3: ['2026-10-14', '2026-10-29'] } },
  { month: 'noviembre', dates: { jubilados: ['2026-11-02', '2026-11-17'], grupo1: ['2026-11-11', '2026-11-25'], grupo2: ['2026-11-12', '2026-11-26'], grupo3: ['2026-11-13', '2026-11-27'] } },
  { month: 'diciembre', dates: { jubilados: ['2026-12-02', '2026-12-17'], grupo1: ['2026-12-11', '2026-12-28'], grupo2: ['2026-12-14', '2026-12-29'], grupo3: ['2026-12-15', '2026-12-30'] }, thirteenth: '2026-12-04' },
];

/** Instituciones por grupo de fecha de pago, tal como las lista el documento. */
export const PUBLIC_PAY_GROUPS: Record<Exclude<PayGroup, 'jubilados'>, string[]> = {
  grupo1: ['Pensiones alimenticias (grupo 1)', 'Servicio de Protección Institucional (SPI)', 'Estamentos de seguridad', 'Ministerio de Educación', 'Ministerio de Cultura'],
  grupo2: ['Pensiones alimenticias (grupos 2 y 3)', 'Asamblea Nacional', 'Contraloría General', 'Ministerio de la Presidencia', 'Ministerio de Relaciones Exteriores', 'Ministerio de Comercio e Industrias', 'Ministerio de Obras Públicas', 'Ministerio de Economía y Finanzas', 'Ministerio de Gobierno', 'Ministerio de Seguridad Pública', 'Ministerio de Ambiente', 'Tribunal Administrativo de la Función Pública', 'Defensoría del Pueblo'],
  grupo3: ['Ministerio de Desarrollo Agropecuario', 'Ministerio de Salud', 'Ministerio de Trabajo y Desarrollo Laboral', 'Ministerio de Vivienda', 'Ministerio de Desarrollo Social', 'Tribunal Administrativo Tributario', 'Ministerio de la Mujer', 'Órgano Judicial', 'Procuraduría General de la Nación', 'Procuraduría de la Administración', 'Tribunal Electoral', 'Fiscalía General Electoral', 'Otros gastos de administración', 'Tribunal de Cuentas', 'Fiscalía de Cuentas'],
};
