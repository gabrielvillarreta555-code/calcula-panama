/**
 * CP-REG-001 · Fuentes de los observatorios regionales. Cada una declara cómo se consultó:
 * «Leído directamente» (documento descargado y leído) o «Consulta asistida» (búsqueda web con resumen; cifra pendiente
 * de confirmar en el documento oficial). Las fuentes periodísticas se marcan como tales y nunca se presentan como oficiales.
 */
export type SourceKind = 'oficial' | 'periodistica';
export interface RegionSource { id: string; org: string; title: string; url: string; kind: SourceKind; consulted: string }

const READ = 'Leído directamente el 2 de diciembre de 2026';
const ASSISTED = 'Consulta asistida (búsqueda web) el 2 de diciembre de 2026';

export const REGION_SOURCES: RegionSource[] = [
  { id: 'censo-poblacion', org: 'INEC', title: 'Censos 2023, Cuadro 10: superficie, población y densidad por provincia, distrito y corregimiento (2000, 2010 y 2023)', url: 'https://www.inec.gob.pa/archivos/P0705547520231109105354CUADRO%2010.pdf', kind: 'oficial', consulted: READ },
  { id: 'proyeccion-2024', org: 'INEC', title: 'Proyección de la población por provincia, comarca y distrito al 1 de julio de 2024', url: 'https://www.inec.gob.pa/archivos/P0705547520260319141416b-Estimaci%C3%B3n%20proyecci%C3%B3n%20Distrito%202024.pdf', kind: 'oficial', consulted: READ },
  { id: 'censo-viviendas', org: 'INEC', title: 'Censos 2023, Cuadro 1: viviendas particulares ocupadas y población con algunas características, por distrito y corregimiento', url: 'https://www.inec.gob.pa/archivos/P0705547520240202111515Cuadro%201.pdf', kind: 'oficial', consulted: READ },
  { id: 'censo-indicadores-cocle', org: 'INEC', title: 'Censos 2023, Cuadro 4: principales indicadores sociodemográficos y económicos de Coclé por distrito, corregimiento y lugar poblado', url: 'https://www.inec.gob.pa/archivos/P0705547520240202083233Cocl%C3%A9.pdf', kind: 'oficial', consulted: READ },
  { id: 'pib-provincial', org: 'INEC', title: 'Producto Interno Bruto provincial a precios corrientes y en medidas de volumen encadenadas, año de referencia 2018: años 2018-24', url: 'https://www.inec.gob.pa/archivos/P0705547520251118151612PRODUCTO%20INTERNO%20BRUTO%20PROVINCIAL%20A%20PRECIOS%20CORRIENTES%20Y%20EN%20MEDIDAS%20DE%20VOLUMEN%20ENCADENADAS%20CON%20A%C3%91O%20DE%20REFERENCIA%202018%20A%C3%91OS%202018-24.pdf', kind: 'oficial', consulted: READ },
  { id: 'eml-2025', org: 'INEC', title: 'Encuesta de Mercado Laboral, septiembre de 2025: Cuadro 3 (condición de actividad), Cuadro 7 (empleo informal) y Cuadro 26 (mediana de salario)', url: 'https://www.inec.gob.pa/archivos/P0760723620260304104233Cuadro%2026.pdf', kind: 'oficial', consulted: READ },
  { id: 'asep-oferta-2025', org: 'ASEP', title: 'Estadísticas del sector eléctrico 2025, Oferta: capacidad instalada y generación bruta por planta', url: 'https://asep.gob.pa/wp-content/uploads/electricidad/estadisticas/2025/segundo_semestre/oferta.pdf', kind: 'oficial', consulted: READ },
  { id: 'esia-penonome', org: 'MiAmbiente', title: 'EsIA Cat. I «Construcción de caminos Parque Eólico Penonomé, fase IV» (corregimiento de El Coco)', url: 'https://documentoesia.miambiente.gob.pa/58612.pdf', kind: 'oficial', consulted: READ },
  { id: 'esia-toabre', org: 'MiAmbiente', title: 'EsIA Cat. I «Construcción de sitio de botadero» del Parque Eólico Toabré (corregimiento de Toabré)', url: 'https://documentoesia.miambiente.gob.pa/90424.pdf', kind: 'oficial', consulted: READ },
  { id: 'mef-canasta', org: 'MEF', title: 'Canasta Básica Familiar de Alimentos, agosto de 2026 (Anexos 1 y 2; el Resto Urbano incluye Penonomé)', url: 'https://www.mef.gob.pa/wp-content/uploads/2026/11/MEF-DAES-Canasta-Basica-Familiar-de-Alimentos-AGOSTO-2026.pdf', kind: 'oficial', consulted: READ },
  { id: 'and-proyectos', org: 'Autoridad Nacional de Descentralización', title: 'Portal de proyectos y pagos IBI, PIOPSM y subsidios', url: 'https://descentralizacion.gob.pa/page/PagosRealizados', kind: 'oficial', consulted: READ },
  { id: 'prensa-hospital-costo', org: 'La Prensa', title: '«Cuatro adendas y más de 200 millones después, el hospital Aquilino Tejeira sigue en construcción»', url: 'https://www.prensa.com/politica/cuatro-adendas-y-mas-de-200-millones-despues-el-hospital-aquilino-tejeira-sigue-en-construccion/', kind: 'periodistica', consulted: ASSISTED },
  { id: 'prensa-hospital-avance', org: 'Telemetro', title: '«Contralor supervisa el Hospital Aquilino Tejeira, que ya alcanza un 76 % de avance» (julio de 2026)', url: 'https://www.telemetro.com/nacionales/contralor-supervisa-el-hospital-aquilino-tejeira-que-ya-alcanza-un-76-avance-n6086272/amp', kind: 'periodistica', consulted: ASSISTED }
];

export const regionSource = (id: string) => {
  const s = REGION_SOURCES.find(x => x.id === id);
  if (!s) throw new Error(`Fuente regional desconocida: ${id}`);
  return s;
};
