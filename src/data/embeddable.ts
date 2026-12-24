/**
 * BLS-CP-EMBED-001: calculadoras que otras webs pueden insertar con un <iframe>.
 * Solo herramientas que NO piden datos personales. Añadir una aquí la publica en
 * app.calculapanama.com/insertar/<id>/ (tras aprobación del CEO).
 * Reglas: gratis, sin anuncios ni analítica dentro del marco, sin guardar ni enviar datos,
 * sin postMessage, y con enlace visible a Calcula Panamá (solo la marca, sin palabras clave).
 */
export interface EmbeddableTool {
  /** id de la herramienta en src/data/expansion-tools.ts */
  id: string;
  /** Título corto que se muestra dentro del marco. */
  heading: string;
  /** Altura recomendada del iframe, en píxeles, para un teléfono de 390 px. */
  height: number;
  /** Aviso breve bajo la calculadora. */
  note: string;
}

export const EMBEDDABLE_TOOLS: EmbeddableTool[] = [
  { id: 'itbms', heading: 'Calculadora de ITBMS (Panamá)', height: 620, note: 'Resultado orientativo; las tarifas las fija la ley.' },
];

export const embedPath = (id: string) => `/insertar/${id}/`;

/** Código que se le da a otra web: iframe aislado y enlace visible con la marca. */
export const embedSnippet = (appOrigin: string, mainOrigin: string, tool: EmbeddableTool, toolPath: string, title: string) =>
  `<iframe src="${appOrigin}${embedPath(tool.id)}" title="${title} de Calcula Panamá" width="100%" height="${tool.height}" loading="lazy" style="border:0;max-width:520px" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>\n<p><a href="${mainOrigin}${toolPath}">Calcula Panamá</a></p>`;
