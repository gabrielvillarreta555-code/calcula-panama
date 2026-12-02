/** Clave del presupuesto de Mi Quincena (versión 1). No cambiar: existe en navegadores de usuarios. */
export const BUDGET_KEY = 'cp-mi-quincena-v1';
/** Marca sin datos financieros que indica que este navegador ya trasladó su presupuesto a la app. */
export const MIGRATED_FLAG_KEY = 'cp-mi-quincena-migrated';
/** Canal de ensayo (CP-ADS-004): solo presupuestos ficticios, nunca la clave real. */
export const REHEARSAL_KEY = 'cp-ensayo-quincena-v1';
export const REHEARSAL_FLAG_KEY = 'cp-ensayo-quincena-migrated';
/**
 * Respaldo (CP-ADS-004): tras un traslado verificado, el presupuesto original no se borra; se conserva con esta clave
 * en el dominio principal hasta que el usuario lo descargue o lo borre. Mientras exista, la guardia no carga publicidad.
 */
export const BACKUP_KEY = 'cp-mi-quincena-v1-respaldo';
export const REHEARSAL_BACKUP_KEY = 'cp-ensayo-quincena-v1-respaldo';
