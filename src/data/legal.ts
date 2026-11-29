/**
 * Parámetros legales usados por las calculadoras.
 *
 * Cada valor indica la norma de la que procede. Antes de cambiar uno, verifica el
 * texto vigente, actualiza `reviewedOn` y añade o ajusta un caso en
 * `src/lib/calculations.test.ts`.
 */
export const LEGAL_PARAMETERS = {
  jurisdiction: 'Panamá',
  reviewedOn: '2026-10-24',
  salary: {
    /** Ley 51 de 2005, texto único de 2025 (con la Ley 462), art. 96 num. 1. Base: art. 85 (incluye comisiones y vacaciones). */
    socialSecurityEmployeeRate: 0.0975,
    /** Decreto de Gabinete 168 de 1971, art. 1 (Ley 13 de 1987): 1.25% de los «salarios básicos recibidos». */
    educationalInsuranceEmployeeRate: 0.0125,
    /** Código Fiscal, art. 709 num. 2 (Ley 8 de 2010, art. 25): deducción por declaración conjunta de cónyuges. */
    jointFilingDeduction: 800,
    /** Código Fiscal, art. 700 (Ley 8 de 2010, art. 10): tarifa anual para personas naturales. */
    incomeTaxBrackets: [
      { from: 0, upTo: 11000, rate: 0, base: 0 },
      { from: 11000, upTo: 50000, rate: 0.15, base: 0 },
      { from: 50000, upTo: Number.POSITIVE_INFINITY, rate: 0.25, base: 5850 }
    ]
  },
  thirteenthMonth: {
    /**
     * El DG 221 de 1971 (art. 2) fija «un día de salario por cada once días de trabajo efectivo» y el Decreto 19
     * de 1973 (art. 4) manda calcular cada partida sobre lo percibido en su período. La práctica de planillas lo
     * expresa como lo devengado en el período ÷ 12; la calculadora sigue esa práctica y lo advierte.
     */
    divisor: 12,
    /** Ley 51 de 2005, texto único de 2025, art. 96 num. 5: contribución especial del empleado sobre cada partida. */
    socialSecurityEmployeeRate: 0.0725,
    /** Meses que cubre cada partida; sirve para estimar un período completo con salario fijo. */
    monthsPerPeriod: 4
  },
  vacation: {
    /** Código de Trabajo, art. 54: 30 días por cada 11 meses, a razón de un día por cada 11 días de servicio. */
    daysPerElevenMonths: 30,
    serviceDaysPerVacationDay: 11
  },
  termination: {
    /** Código de Trabajo, art. 224: una semana de salario por año (contratos por tiempo indefinido). */
    seniorityWeeksPerYear: 1,
    /** Código de Trabajo, art. 225 acápite C: relaciones iniciadas desde la vigencia de la Ley 44 de 1995. */
    indemnityWeeksFirstTenYears: 3.4,
    indemnityWeeksAfterTenYears: 1,
    /**
     * La Ley 44 es de 12 de agosto de 1995. Las relaciones que empezaron antes de septiembre
     * de 1995 se envían a revisión manual en lugar de suponer una fecha exacta de vigencia.
     */
    law44ReviewBefore: '1995-09-01',
    /** Art. 212 num. 1: con menos de dos años el despido sin causa exige indemnización y preaviso de 30 días. */
    stabilityYears: 2,
    noticeDays: 30,
    /** Art. 78: período probatorio de hasta tres meses (se usa el máximo posible, 92 días, para el aviso). */
    probationMaxDays: 92,
    /** Código Fiscal art. 701 lit. j y DE 170 de 1993 art. 119: ISR sobre prima, indemnización y preaviso. */
    taxDeductionPerYear: 0.01,
    taxFixedDeduction: 5000
  }
} as const;

export interface OfficialSource {
  institution: string;
  title: string;
  detail: string;
  url: string;
}

export const OFFICIAL_SOURCES = {
  laborCode: {
    institution: 'Órgano Judicial / MITRADEL',
    title: 'Código de Trabajo (con las reformas de la Ley 44 de 1995)',
    detail: 'Arts. 54 (vacaciones), 74, 75 y 77 (contratos definidos), 78 (período probatorio), 149 (salario base), 212 (preaviso), 213 C, 215, 223, 224, 225, 226 y 227 (prima e indemnizaciones).',
    url: 'https://www.organojudicial.gob.pa/uploads/wp_repo/uploads/2016/11/c%C3%B3digo-detrabajo.pdf'
  },
  laborCodeOvertime: {
    institution: 'Órgano Judicial / MITRADEL (recopilación MITRADEL–OIT)',
    title: 'Código de Trabajo: jornada, horas extraordinarias y descansos',
    detail: 'Arts. 30 (períodos y tipos de jornada), 31 (límites diarios y semanales), 32 (turnos rotativos), 33 (recargos de 25%, 50% y 75%), 34 (tiempo computable), 36 (máximo de 3 horas extra diarias y 9 semanales y 75% adicional), 39 (descansos), 45 a 49 (descanso semanal, días libres, fiestas y duelo nacional) y 50 (acumulación de recargos).',
    url: 'https://www.organojudicial.gob.pa/uploads/wp_repo/uploads/2016/11/c%C3%B3digo-detrabajo.pdf'
  },
  laborCodePay: {
    institution: 'Órgano Judicial / MITRADEL (recopilación MITRADEL–OIT)',
    title: 'Código de Trabajo: período y forma de pago del salario',
    detail: 'Art. 148 (el salario no puede pagarse en plazos que excedan de una quincena), art. 153 (pago en el lugar de trabajo y durante las horas de trabajo) y art. 37 (horas extras trabajadas hasta cinco días laborables antes del día de pago).',
    url: 'https://www.organojudicial.gob.pa/uploads/wp_repo/uploads/2016/11/c%C3%B3digo-detrabajo.pdf'
  },
  law291: {
    institution: 'Gaceta Oficial 29507-B (copia de la Procuraduría de la Administración)',
    title: 'Ley 291 de 2022, que adopta medidas de concientización nacional sobre el 20 de diciembre de 1989',
    detail: 'Art. 7: añade el 20 de diciembre al numeral 2 del artículo 46 del Código de Trabajo (duelo nacional, descanso obligatorio).',
    url: 'https://gacetas.procuraduria-admon.gob.pa/29507-B_57996.pdf'
  },
  minimumWage2025: {
    institution: 'Gaceta Oficial 30438 (copia de LEGISPAN, Asamblea Nacional)',
    title: 'Decreto Ejecutivo 13 de 31 de diciembre de 2025, que fija las tasas de salario mínimo',
    detail: 'Arts. 1 y 2: el salario mínimo se fija por hora; no establece una conversión de salario mensual a valor por hora.',
    url: 'https://s3-legispan.asamblea.gob.pa/legispan/GACETAS/2020/2026/30438_2026.pdf'
  },
  mitradelHolidays: {
    institution: 'Ministerio de Trabajo y Desarrollo Laboral',
    title: 'Disposiciones salariales para quienes laboren durante las fiestas patrias (1 de noviembre de 2025)',
    detail: 'Art. 49: recargo del 150% sobre el salario de la jornada ordinaria; ejemplo oficial de B/.20 + B/.30 = B/.50 por el día trabajado.',
    url: 'https://www.mitradel.gob.pa/mitradel-informa-disposiciones-salariales-para-los-trabajadores-del-sector-privado-que-laboren-durante-las-fiestas-patrias/'
  },
  css: {
    institution: 'Caja de Seguro Social (Gaceta Oficial 30284-B de 2025)',
    title: 'Texto único de la Ley 51 de 2005, con las reformas de la Ley 462 de 2025',
    detail: 'Art. 85 (qué es salario: incluye comisiones y vacaciones), art. 86 (no son salario el décimo, el preaviso, la indemnización ni la prima de antigüedad) y art. 96 (9.75% del empleado; 7.25% sobre el décimo).',
    url: 'https://www.css.gob.pa/wp-content/uploads/2026/01/TEXTO-UNICO-DE-LA-LEY-51-DE-2005-CSS-GACETA-OFICIAL-22-5-25.pdf'
  },
  educationalInsurance: {
    institution: 'Gaceta Oficial (copia de LEGISPAN)',
    title: 'Ley 13 de 1987, que modifica el Decreto de Gabinete 168 de 1971 (Seguro Educativo)',
    detail: 'Art. 1: 1.25% de los salarios básicos recibidos, aportado por el empleado.',
    url: 'https://docs.panama.justia.com/federales/leyes/13-de-1987-aug-5-1987.pdf'
  },
  thirteenth: {
    institution: 'Gaceta Oficial (copia de LEGISPAN)',
    title: 'Decreto de Gabinete 221 de 1971, que establece el décimo tercer mes',
    detail: 'Art. 2: un día de salario por cada once días de trabajo efectivo. Art. 3 (DG 52 de 1972): pagos el 15 de abril, 15 de agosto y 15 de diciembre.',
    url: 'https://docs.panama.justia.com/federales/decretos-de-gabinete/decreto-de-gabinete-221-de-1971-dec-1-1971.pdf'
  },
  thirteenthRegulation: {
    institution: 'Gaceta Oficial 17.436 de 1973',
    title: 'Decreto 19 de 1973, que regula el alcance del décimo tercer mes',
    detail: 'Art. 4: cada partida se calcula sobre los salarios del período, con horas extra, comisiones, primas, vacaciones y licencias pagadas.',
    url: 'https://www.sijusa.com/wp-content/uploads/2021/05/d_19_1973_Lab.pdf'
  },
  incomeTax: {
    institution: 'Dirección General de Ingresos — MEF (Gaceta Oficial 26489-A)',
    title: 'Ley 8 de 2010: Código Fiscal, arts. 700, 704 y 709',
    detail: 'Tarifa anual (art. 700), retención del empleador «aplicando proporcionalmente la tarifa» tras las deducciones (art. 704) y deducción de B/.800 por declaración conjunta (art. 709).',
    url: 'https://dgi.mef.gob.pa/itbms/Normativa/Ley-8-15-marzo-2010.pdf'
  },
  incomeTaxRegulation: {
    institution: 'Texto compilado no oficial (impuestospanama.com)',
    title: 'Decreto Ejecutivo 170 de 1993, reglamento del ISR, actualizado a 2010',
    detail: 'Art. 119: ISR de preaviso, prima e indemnización; art. 140: retención según tablas de la DGI; deducción del Seguro Educativo derogada por el DE 98 de 2010.',
    url: 'https://www.impuestospanama.com/images/docs/decretos_ejecutivos_fiscales/Decreto_Ejecutivo_Fiscal_170_de_1993_Actualizado_al_2010.pdf'
  },
  itbms: {
    institution: 'Dirección General de Ingresos — MEF (Gaceta Oficial 26489-A)',
    title: 'Ley 8 de 2010, art. 76: Código Fiscal, art. 1057-V, parágrafo 6',
    detail: 'Tarifa general del ITBMS de 7% desde el 1 de julio de 2010; 10% para bebidas alcohólicas y hospedaje; 15% para productos derivados del tabaco.',
    url: 'https://dgi.mef.gob.pa/itbms/Normativa/Ley-8-15-marzo-2010.pdf'
  },
  laborCodeResignation: {
    institution: 'Órgano Judicial / MITRADEL (recopilación MITRADEL–OIT)',
    title: 'Código de Trabajo: renuncia y terminación de la relación de trabajo',
    detail: 'Art. 210 (causas de terminación, incluida la renuncia), art. 222 (renuncia sin causa: aviso escrito con 15 días de anticipación, dos meses para trabajadores técnicos; sin aviso, una semana de salario deducible de la prima de antigüedad), art. 223 (renuncia con causa justificada e indemnización) y art. 224 (prima de antigüedad).',
    url: 'https://www.organojudicial.gob.pa/uploads/wp_repo/uploads/2016/11/c%C3%B3digo-detrabajo.pdf'
  },
  dgiIncomeTax: {
    institution: 'Dirección General de Ingresos — MEF',
    title: 'DGI: declaración jurada del impuesto sobre la renta',
    detail: 'Persona natural: hasta el 15 de marzo siguiente al año fiscal, con prórroga hasta el 15 de abril (Código Fiscal, art. 710). Gastos deducibles: médicos, escolares, intereses hipotecarios sin interés preferencial, préstamos del IFARHU y fondo de jubilación privada. Refrendo de CPA si los ingresos brutos anuales superan B/.11,000 (Ley 280 de 2021).',
    url: 'https://dgi.mef.gob.pa/DInforme/D-IsRenta'
  },
  dgiReturnGuide: {
    institution: 'Dirección General de Ingresos — MEF',
    title: 'DGI: instructivo de la declaración jurada de renta de persona natural',
    detail: 'Deducciones personales (líneas 84 a 89): cónyuges B/.800 en declaración conjunta; gastos médicos; intereses hipotecarios de la vivienda principal hasta B/.15,000, salvo préstamos con interés preferencial; intereses de préstamos educativos y del IFARHU; gastos escolares. Fondos de jubilación (línea 91): hasta el 10% del ingreso bruto o B/.15,000, lo menor (Ley 10 de 1993, art. 6). Retenciones por salarios e impuesto a pagar o a favor (líneas 103 a 108).',
    url: 'https://dgi.mef.gob.pa/DC/PDF/InstructivoLlenarDeclaraci%C3%B3nJuradaRentaPersonaNatural.pdf'
  },
  law37of2018: {
    institution: 'Gaceta Oficial 28541-B (copia de la DGI)',
    title: 'Ley 37 de 5 de junio de 2018: gastos escolares (Código Fiscal, art. 709, num. 9)',
    detail: 'Matrícula, mensualidad, útiles, uniformes y transporte escolar de los dependientes, y matrícula y horas crédito universitarias: hasta B/.3,600 al año por dependiente. Sin tope para dependientes con una discapacidad que les impida asistir a un aula regular (art. 2). Vigente desde el período fiscal 2019.',
    url: 'https://dgi.mef.gob.pa/DC/PDF/LEY-37-2018.pdf'
  },
  law546: {
    institution: 'Gaceta Oficial 30601-B (copia de LEGISPAN, Asamblea Nacional)',
    title: 'Ley 546 de 31 de agosto de 2026, que modifica el artículo 4 de la Ley 106 de 1974 (ITBI)',
    detail: 'Exención de los primeros B/.120,000 en la primera venta de vivienda nueva dentro de los 2 años del permiso de ocupación; escala de 0.50% a 1.80% sobre el excedente hasta B/.200,000; nula la cláusula que traslade el impuesto al comprador; régimen transitorio de 30 meses (art. 2).',
    url: 'https://s3-legispan.asamblea.gob.pa/legispan/GACETAS/2020/2026/30601-B_2026.pdf'
  },
  law481: {
    institution: 'Gaceta Oficial 30361-C (copia de LEGISPAN, Asamblea Nacional)',
    title: 'Ley 481 de 9 de septiembre de 2025, que modifica la Ley 468 de 2025 (interés preferencial)',
    detail: 'Modifica el régimen de interés preferencial para ciertos préstamos hipotecarios de vivienda nueva. Vigente desde el 1 de enero de 2026.',
    url: 'https://s3-legispan.asamblea.gob.pa/legispan/NORMAS/2020/2025/LEY/JOSEPH%20VALENCIA_30361-C_2025_9_9_ASAMBLEA%20NACIONAL_481.pdf'
  },
  decree23of2026: {
    institution: 'Gaceta Oficial 30545 (copia de LEGISPAN, Asamblea Nacional)',
    title: 'Decreto Ejecutivo 23 de 2026, que reglamenta la Ley 468 de 2025 modificada por la Ley 481',
    detail: 'Vivienda nueva (comercializada por primera vez), destinada a residencia principal, con precio de hasta B/.120,000.',
    url: 'https://s3-legispan.asamblea.gob.pa/legispan/GACETAS/2020/2026/30545_2026.pdf'
  },
  dgiForm106: {
    institution: 'Dirección General de Ingresos — MEF',
    title: 'Instructivo del Formulario 106 (ITBI), actualizado a 2026',
    detail: 'Declaración del impuesto de transferencia de bienes inmuebles, con la tarifa aplicable (2%, 5% o la de la Ley 546) y el valor catastral actualizado.',
    url: 'https://dgi.mef.gob.pa/TI/nuevostramites/INSTRUCTIVO-F106%20V4-ACTUALIZADO2026.pdf'
  },
  mitradel: {
    institution: 'Ministerio de Trabajo y Desarrollo Laboral',
    title: 'Consultas y cálculo oficial de prestaciones',
    detail: 'Canal oficial para revisar un caso concreto o presentar una reclamación.',
    url: 'https://www.mitradel.gob.pa/'
  }
} satisfies Record<string, OfficialSource>;

export type SourceKey = keyof typeof OFFICIAL_SOURCES;
