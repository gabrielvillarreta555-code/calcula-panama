/** Meses sin actualizar a partir de los cuales una ficha se marca como posiblemente desactualizada (ajuste 4). */
export const MESES_VIGENCIA = 6;

/** Diferencia en meses completos entre dos fechas AAAA-MM-DD. */
export function mesesEntre(desde: string, hasta: string): number {
  const [a1, m1, d1] = desde.split('-').map(Number) as [number, number, number];
  const [a2, m2, d2] = hasta.split('-').map(Number) as [number, number, number];
  let meses = (a2 - a1) * 12 + (m2 - m1);
  if (d2 < d1) meses -= 1;
  return meses;
}

/** true si la ficha lleva MESES_VIGENCIA meses o más sin actualizar. */
export function estaDesactualizada(actualizado: string, hoy: string): boolean {
  return mesesEntre(actualizado, hoy) >= MESES_VIGENCIA;
}

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** «10 de diciembre de 2026». Sin depender de Intl para que el resultado sea idéntico en todos los navegadores. */
export function fechaLarga(iso: string): string {
  const [a, m, d] = iso.split('-').map(Number) as [number, number, number];
  return `${d} de ${MESES[m - 1]} de ${a}`;
}

/** Fecha de hoy en Panamá (UTC−5, sin horario de verano). */
export function hoyPanama(ahora: Date = new Date()): string {
  return new Date(ahora.getTime() - 5 * 3600 * 1000).toISOString().slice(0, 10);
}
