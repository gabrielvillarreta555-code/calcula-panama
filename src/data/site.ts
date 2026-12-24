export const SITE = {
  name: 'Calcula Panamá',
  shortName: 'Calcula PA',
  description: 'Calculadoras gratuitas para Panamá: salario neto, décimo tercer mes, liquidación, préstamos, autos, compras y presupuesto personal, con fórmulas, límites y fuentes explicadas.',
  locale: 'es-PA',
  repositoryUrl: 'https://github.com/gabrielvillarreta555-code/calcula-panama',
  issuesUrl: 'https://github.com/gabrielvillarreta555-code/calcula-panama/issues'
} as const;

/**
 * Google AdSense.
 *
 * Con `client` definido, el script oficial se carga en el <head> de todas las páginas (necesario
 * para verificar el sitio y para los anuncios automáticos). `public/ads.txt` debe usar el mismo ID.
 * Los bloques manuales solo aparecen cuando se rellena el id de cada uno en `slots`.
 * Con `client` vacío no se carga ningún script de Google ni se muestra ningún espacio.
 */
export const ADSENSE = {
  client: 'ca-pub-2150093744862116',
  slots: {
    /** Bloque bajo el resultado de cada calculadora. */
    afterResult: '',
    /** Bloque dentro de las guías, después de la introducción. */
    inArticle: ''
  }
} as const;

export type AdSlotName = keyof typeof ADSENSE.slots;

export const isAdsenseEnabled = () => /^ca-pub-\d{16}$/.test(ADSENSE.client);

export interface NavItem {
  path: string;
  label: string;
  short: string;
  description: string;
  icon: 'salary' | 'thirteenth' | 'vacation' | 'termination';
}

export const CALCULATORS: NavItem[] = [
  {
    path: '/calculadoras/salario-neto/',
    label: 'Salario neto',
    short: 'Salario',
    description: 'Cuánto recibes después de Seguro Social, Seguro Educativo e impuesto sobre la renta.',
    icon: 'salary'
  },
  {
    path: '/calculadoras/decimo-tercer-mes/',
    label: 'Décimo tercer mes',
    short: 'Décimo',
    description: 'Partida de abril, agosto o diciembre con tu salario o con lo devengado en el período.',
    icon: 'thirteenth'
  },
  {
    path: '/calculadoras/vacaciones/',
    label: 'Vacaciones',
    short: 'Vacaciones',
    description: 'Días acumulados y pago de vacaciones completas o proporcionales.',
    icon: 'vacation'
  },
  {
    path: '/calculadoras/liquidacion-laboral/',
    label: 'Liquidación laboral',
    short: 'Liquidación',
    description: 'Vacaciones, décimo proporcional, prima de antigüedad e indemnización según tu caso.',
    icon: 'termination'
  }
];

export const GUIDES = [
  {
    path: '/guias/descuentos-del-salario-en-panama/',
    topic: 'Trabajo',
    title: 'Descuentos del salario en Panamá: CSS, Seguro Educativo e ISR',
    description: 'Qué te descuentan de la quincena, por qué y cuánto queda en salarios habituales.'
  },
  {
    path: '/guias/fechas-de-pago-del-decimo-tercer-mes/',
    topic: 'Trabajo',
    title: 'Décimo tercer mes: fechas de pago, períodos y descuentos',
    description: 'Qué meses cubre cada partida, cómo se calcula y qué pasa si entraste a mitad del período.'
  },
  {
    path: '/guias/prima-de-antiguedad-e-indemnizacion/',
    topic: 'Trabajo',
    title: 'Prima de antigüedad e indemnización: diferencias y cálculo',
    description: 'Quién cobra cada una, cuántas semanas corresponden y qué salario se usa.'
  },
  {
    path: '/guias/horas-extras-en-panama/',
    topic: 'Trabajo',
    title: 'Horas extras en Panamá: recargos, límites, domingos y feriados',
    description: 'Cuánto se paga la hora extra diurna, nocturna y mixta, y el trabajo en descanso o en fiesta nacional.'
  },
  {
    path: '/guias/itbms-en-panama/',
    topic: 'Impuestos',
    title: 'ITBMS en Panamá: tarifas del 7%, 10% y 15% y cómo calcularlo',
    description: 'Qué tarifa corresponde, cómo agregar o quitar el impuesto de un precio y los errores más comunes.'
  },
  {
    path: '/guias/calendario-de-quincenas-2027/',
    topic: 'Trabajo',
    title: 'Calendario de quincenas 2027 en Panamá',
    description: 'Las 24 quincenas de 2027, cuáles caen en fin de semana o feriado, y cómo paga el Gobierno por grupos según el calendario oficial del MEF.'
  },
  {
    path: '/guias/como-administrar-el-decimo/',
    topic: 'Finanzas',
    title: 'Cómo administrar el décimo tercer mes en Panamá',
    description: 'Ejemplos calculados para repartir el décimo entre deudas, ahorro, gastos de diciembre y planes familiares.'
  },
  {
    path: '/guias/pasaporte-panameno-costo-y-requisitos/',
    topic: 'Trámites',
    title: 'Pasaporte panameño: costo, requisitos y urgencias',
    description: 'Cuánto cuesta el pasaporte, qué llevar, cómo lo sacan los menores y qué hacer si es urgente, según la APAP.'
  },
  {
    path: '/guias/gastos-de-comprar-vivienda/',
    topic: 'Vivienda',
    title: 'Gastos de comprar vivienda en Panamá',
    description: 'Abono, gastos de cierre, seguros e ITBI de la vivienda nueva: qué paga el comprador y qué el vendedor.'
  },
  {
    path: '/guias/renuncia-y-preaviso-en-panama/',
    topic: 'Trabajo',
    title: 'Renuncia en Panamá: preaviso y qué te pagan',
    description: 'Cuántos días de aviso exige el Código de Trabajo, qué pasa si no avisas y qué incluye tu liquidación al renunciar.'
  },
  {
    path: '/guias/portabilidad-numerica-panama/',
    topic: 'Trámites',
    title: 'Portabilidad numérica en Panamá: cambiar de compañía sin perder tu número',
    description: 'Cómo pedir la portabilidad, qué llevar, cuánto tarda, por qué la rechazan y qué hacer si falla, si la línea no activa o si necesitas recuperar tu número.'
  },
  {
    path: '/guias/aviso-de-operacion-panama/',
    topic: 'Trámites',
    title: 'Aviso de operación en Panamá: cómo sacarlo y cuánto cuesta',
    description: 'Quién necesita aviso de operación, cómo se saca en Panamá Emprende, la tasa de inicio, el impuesto anual sobre el capital y quién está exento.'
  },
  {
    path: '/guias/cursos-gratis-inadeh/',
    topic: 'Educación',
    title: 'Cursos gratis del INADEH: cómo inscribirte',
    description: 'Cómo preinscribirte en los cursos gratuitos del INADEH en línea, quién puede inscribirse, cuándo abren los períodos y dónde bajar tu certificado.'
  },
  {
    path: '/guias/record-policivo-panama/',
    topic: 'Trámites',
    title: 'Récord policivo en Panamá: cómo sacarlo y validez',
    description: 'Cómo pedir el récord policivo en línea o en la DIJ, cuánto dura, quién debe ir en persona y cómo apostillarlo.'
  },
  {
    path: '/guias/declaracion-de-renta-2027/',
    topic: 'Impuestos',
    title: 'Declaración de renta 2027 en Panamá: plazos y deducciones',
    description: 'Quién presenta la declaración, hasta cuándo, qué gastos se deducen y cómo se calcula el impuesto de una persona natural.'
  },
  {
    path: '/guias/deuda-con-tarjetas-de-credito-en-panama/',
    topic: 'Finanzas',
    title: 'Aumenta la deuda con tarjetas de crédito en Panamá: cifras y evolución',
    description: 'Saldos, crecimiento y morosidad de las tarjetas, los préstamos de autos y el consumo según la Superintendencia de Bancos, octubre de 2026.'
  },
  {
    path: '/guias/becas-ifarhu-2027/',
    topic: 'Educación',
    title: 'Becas del IFARHU 2027: promedio, montos y requisitos',
    description: 'Qué promedio piden las becas del IFARHU, cuánto pagan al mes por nivel y qué se sabe del concurso 2027.'
  },
  {
    path: '/guias/admision-universidad-de-panama-2027/',
    topic: 'Educación',
    title: 'Admisión a la Universidad de Panamá 2027: fechas, pruebas y resultados',
    description: 'Cuándo salen los resultados de admisión 2027 de la Universidad de Panamá, qué pruebas se hacen, cuánto cuesta y qué sigue después, con fuentes oficiales.'
  },
  {
    path: '/guias/interes-de-tarjeta-de-credito-en-panama/',
    topic: 'Finanzas',
    title: '¿Cuánto interés cobra una tarjeta de crédito en Panamá?',
    description: 'Tasa promedio, tasa nominal y efectiva, cómo se cobran los intereses según la Ley 81 de 2009 y ejemplos en dólares.'
  },
  {
    path: '/guias/pagar-solo-el-minimo-de-la-tarjeta/',
    topic: 'Finanzas',
    title: '¿Qué pasa si solo pagas el mínimo de tu tarjeta de crédito?',
    description: 'Cuántos años y cuántos intereses cuesta pagar solo el mínimo, comparado con pagos fijos, con un ejemplo de B/.2,000.'
  },
  {
    path: '/guias/tarifa-de-agua-idaan/',
    topic: 'Servicios',
    title: 'Tarifa de agua del IDAAN: cuánto cuesta el m³',
    description: 'Cargo fijo, precio por metro cúbico por tramo y cómo reclamar un recibo de agua alto ante el IDAAN y la ASEP.'
  },
  {
    path: '/guias/cuanto-cuesta-financiar-un-auto-en-panama/',
    topic: 'Finanzas',
    title: '¿Cuánto cuesta financiar un automóvil en Panamá?',
    description: 'Cuota, intereses y costo total de un auto de B/.25,000 según el abono, la tasa y el plazo, más FECI y seguros.'
  },
  {
    path: '/guias/como-calcular-los-intereses-de-una-deuda/',
    topic: 'Finanzas',
    title: '¿Cómo calcular los intereses de una deuda bancaria?',
    description: 'Interés simple, tasa nominal y efectiva, cuota fija y tabla de amortización, con fórmulas y ejemplos paso a paso.'
  },
  {
    path: '/guias/calendario-2027-panama/',
    topic: 'Fechas',
    title: 'Calendario 2027 de Panamá: feriados, Carnaval y fechas clave',
    description: 'Feriados, fines de semana largos, Carnaval, Semana Santa, año escolar, décimo y declaración de renta de 2027, con la fuente oficial de cada fecha.'
  },
  {
    path: '/guias/permiso-de-construccion-panama/',
    topic: 'Vivienda',
    title: 'Permiso de construcción en Panamá: qué piden',
    description: 'Quién da el permiso de construcción, qué pide el Municipio de Panamá y qué se sabe de Penonomé y Coclé.'
  },
  {
    path: '/guias/carnavales-2027-panama/',
    topic: 'Fechas',
    title: 'Carnavales 2027 en Panamá: dónde ir, cuánto cuesta y cómo llegar',
    description: 'Los lugares más conocidos, el pasaje y el tiempo de viaje al interior, y en qué se va el dinero del carnaval.'
  }
] as const;
