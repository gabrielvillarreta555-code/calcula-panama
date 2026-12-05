/**
 * Sección Economía (CP-ECON-001/002): categorías, indicadores nacionales y fotografías con licencia verificada.
 * El texto de cada investigación está en src/content/economia/*.html (cabecera META en JSON, cuerpo y metodología).
 * Datos consultados hasta el 1 de diciembre de 2026. Las licencias se comprobaron en la API de Wikimedia Commons.
 */
export interface EconCategory { key: string; slug: string; name: string; deck: string }

export const ECON_CATEGORIES: EconCategory[] = [
  { key: 'recursos', slug: 'recursos-y-comercio-exterior', name: 'Recursos y comercio exterior', deck: 'Minería, Canal y lo que Panamá vende y compra al mundo.' },
  { key: 'estado', slug: 'estado-y-finanzas-publicas', name: 'Estado y finanzas públicas', deck: 'Deuda, impuestos, gasto y el dólar como moneda.' },
  { key: 'hogares', slug: 'trabajo-y-hogares', name: 'Trabajo y hogares', deck: 'Costo de vida, salarios y empleo.' },
  { key: 'estructura', slug: 'estructura-de-la-economia', name: 'Estructura de la economía', deck: 'Sectores, infraestructura, inversión extranjera y bancos.' },
  { key: 'claves', slug: 'claves-para-entender', name: 'Claves para entender', deck: 'Cómo circula el dinero y qué esperar de 2027.' }
];

export const ECON_DATA_DATE = '2026-12-01';

export interface EconIndicator { name: string; value: string; note: string; source: string }
export const ECON_INDICATORS: EconIndicator[] = [
  { name: 'Crecimiento del PIB', value: '4.4 %', note: '2025, real', source: 'INEC (estimado)' },
  { name: 'Desempleo', value: '8.5 %', note: 'agosto de 2026', source: 'INEC, Encuesta de Mercado Laboral' },
  { name: 'Informalidad', value: '45.8 %', note: 'agosto de 2026', source: 'INEC' },
  { name: 'Inflación interanual', value: '2.8 %', note: 'septiembre de 2026', source: 'INEC, vía La Estrella de Panamá' },
  { name: 'Mediana salarial', value: 'B/. 755.80', note: 'septiembre de 2025, mensual', source: 'INEC' },
  { name: 'Canasta básica', value: 'B/. 365.88', note: 'marzo de 2026, Panamá y San Miguelito', source: 'MEF' },
  { name: 'Deuda pública', value: 'B/. 62,778 M', note: 'septiembre de 2026', source: 'MEF, vía Infobae' },
  { name: 'Déficit fiscal', value: '3.67 %', note: 'del PIB, 2025', source: 'MEF' },
  { name: 'Aporte del Canal', value: 'B/. 2,965 M', note: 'año fiscal 2025', source: 'ACP' },
  { name: 'Depósitos bancarios', value: 'B/. 120,889 M', note: 'agosto de 2026, Centro Bancario Internacional', source: 'SBP' },
  { name: 'Inversión extranjera', value: 'B/. 905 M', note: '2025', source: 'INEC' },
  { name: 'Proyección 2026', value: '≈ 5 %', note: 'crecimiento real', source: 'FMI, octubre de 2026' }
];

/** `ai`: ilustración generada con IA (no es una fotografía); se identifica en el pie y en la página de fotografías. */
export interface EconAiOrigin { generator: string; created: string; sha256: string; batch: string }
export interface EconPhoto { key: string; file: string; author: string; license: string; licenseUrl: string; page: string; width: number; height: number; ai?: EconAiOrigin }
const COMMONS_PHOTOS: Record<string, EconPhoto> = Object.fromEntries(([
  ['canal', 'Agua Clara Locks Panorama 09 2019 0743.jpg', 'Mariordo (Mario Roberto Durán Ortiz)', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:Agua_Clara_Locks_Panorama_09_2019_0743.jpg', 1200, 522],
  ['ied', 'Panama City Skyline 1.jpg', 'Dr. Thomas Liptak', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:Panama_City_Skyline_1.jpg', 1200, 675],
  ['portada', 'Panama City skyline 08 2013 panorama 7058.JPG', 'Mariordo (Mario Roberto Durán Ortiz)', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/', 'https://commons.wikimedia.org/wiki/File:Panama_City_skyline_08_2013_panorama_7058.JPG', 1200, 272],
  ['finanzas', 'Palacio de las Garzas Panamá.JPG', 'David A. Nuñez Linares', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/', 'https://commons.wikimedia.org/wiki/File:Palacio_de_las_Garzas_Panam%C3%A1.JPG', 1200, 800],
  ['deuda', 'Asamblea Nacional de Panamá.JPG', 'Ayaita', 'CC0', 'https://creativecommons.org/publicdomain/zero/1.0/', 'https://commons.wikimedia.org/wiki/File:Asamblea_Nacional_de_Panam%C3%A1.JPG', 1200, 800],
  ['salarios', 'Parte Interior de la Estación del Metro de Panamá de Villa Zaita.jpg', 'AnyGang', 'CC0', 'https://creativecommons.org/publicdomain/zero/1.0/', 'https://commons.wikimedia.org/wiki/File:Parte_Interior_de_la_Estaci%C3%B3n_del_Metro_de_Panam%C3%A1_de_Villa_Zaita.jpg', 1200, 536],
  ['circula', 'Avenida Central ciudad de Panamá 2018.jpg', 'Mónica J. Mora', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:Avenida_Central_ciudad_de_Panam%C3%A1_2018.jpg', 1200, 674],
  ['perspectivas', 'Container Vessel HS Mozart Gatun Lake Panama Canal 0682.jpg', 'ImagePerson', 'CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/', 'https://commons.wikimedia.org/wiki/File:Container_Vessel_HS_Mozart_Gatun_Lake_Panama_Canal_0682.jpg', 1200, 731],
  ['bnp', 'SUCURSAL BANCO NACIONAL DE PANAMÁ.jpg', 'RicardoAndres39', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:SUCURSAL_BANCO_NACIONAL_DE_PANAM%C3%81.jpg', 1200, 960],
  ['comercio', 'Aerial view Colón Free Trade Zone.jpg', 'Administración de la Zona Libre de Colón', 'CC0', 'https://creativecommons.org/publicdomain/zero/1.0/', 'https://commons.wikimedia.org/wiki/File:Aerial_view_Col%C3%B3n_Free_Trade_Zone.jpg', 1200, 800],
  ['infra', 'Panama, Centennial Bridge (Puente Centenario).jpg', 'Dr. Thomas Liptak', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:Panama,_Centennial_Bridge_(Puente_Centenario).jpg', 1200, 675],
  ['costo', 'Mercado de Mariscos (Ciudad de Panamá, Panamá).jpg', 'Virpana', 'CC0', 'https://creativecommons.org/publicdomain/zero/1.0/', 'https://commons.wikimedia.org/wiki/File:Mercado_de_Mariscos_(Ciudad_de_Panam%C3%A1,_Panam%C3%A1).jpg', 1200, 900],
  ['dolar', '1-balboa-panamc3a1-2011.jpg', 'Selan 26', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/', 'https://commons.wikimedia.org/wiki/File:1-balboa-panamc3a1-2011.jpg', 533, 526],
  ['sectores', 'Balboa Panama Port.jpg', 'Editorpana', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/', 'https://commons.wikimedia.org/wiki/File:Balboa_Panama_Port.jpg', 1200, 674],
  ['desempleo', 'Avenida Central San Felipe Panamá.jpg', 'Danelet', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:Avenida_Central_San_Felipe_Panam%C3%A1.jpg', 1200, 800],
  // CP-REG-001: Observatorio de Penonomé. Licencias verificadas en la API de Wikimedia Commons el 2 de diciembre de 2026 (obras propias de sus autores).
  ['penonome-catedral', '02-004 San Juan Bautista (2).jpg', 'Jaime Massot Hernández', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:02-004_San_Juan_Bautista_(2).jpg', 960, 640],
  ['penonome-centro', 'Penonomé 15.jpg', 'Luna Delgado 333', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:Penonom%C3%A9_15.jpg', 1200, 904],
  ['penonome-comercio', 'Penonomé 25.jpg', 'Luna Delgado 333', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:Penonom%C3%A9_25.jpg', 1200, 904],
  ['penonome-crecimiento', 'Penonomé 30.jpg', 'Luna Delgado 333', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:Penonom%C3%A9_30.jpg', 1200, 904],
  ['sombrero-pintao', "Sombrero Pinta'o.jpg", 'Marig09', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', "https://commons.wikimedia.org/wiki/File:Sombrero_Pinta%27o.jpg", 1200, 1250],
  ['penonome-museo', 'Museo de Penonome.jpg', 'Ayaita', 'CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/', 'https://commons.wikimedia.org/wiki/File:Museo_de_Penonome.jpg', 1200, 799]
] as const).map(([key, file, author, license, licenseUrl, page, width, height]) => [key, { key, file, author, license, licenseUrl, page, width, height }]));

/**
 * CP-ED-DIC-001: portadas generadas con IA por Blue Lab Studios con OpenAI. El origen consta en sus credenciales de contenido
 * C2PA (firmadas por OpenAI, «OpenAI Media Service API»); los términos de OpenAI asignan al usuario los derechos sobre el
 * resultado. Archivos originales PNG de 1672 × 941, reducidos a AVIF y WebP sin modificar su contenido.
 */
const AI_TERMS = 'https://openai.com/policies/terms-of-use/';
const AI_PAGE = '/economia/fotografias-y-metodo/';
const AI_ILLUSTRATIONS: Record<string, EconPhoto> = {
  tarjetas: { key: 'tarjetas', file: '20953.png', author: 'Blue Lab Studios (ilustración generada con IA)', license: 'Uso propio', licenseUrl: AI_TERMS, page: AI_PAGE, width: 1200, height: 675,
    ai: { generator: 'OpenAI (C2PA: OpenAI Media Service API)', created: '2026-12-02', sha256: 'c41a12167257f0121fc60ce5f88d9e3256abe3b3c72dd255a819c947fd9b1134', batch: 'CP-ED-DIC-001' } },
  ley64: { key: 'ley64', file: '20955.png', author: 'Blue Lab Studios (ilustración generada con IA)', license: 'Uso propio', licenseUrl: AI_TERMS, page: AI_PAGE, width: 1200, height: 675,
    ai: { generator: 'OpenAI (C2PA: OpenAI Media Service API)', created: '2026-12-02', sha256: 'd0f10cf7907246fc45a2ef8cc4f3f294bc1a18c450e31677b111169704d83d82', batch: 'CP-ED-DIC-001' } }
};

export const ECON_PHOTOS: Record<string, EconPhoto> = { ...COMMONS_PHOTOS, ...AI_ILLUSTRATIONS };
