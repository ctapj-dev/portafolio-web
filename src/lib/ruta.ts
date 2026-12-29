/** Antepone la subruta de GitHub Pages a una ruta interna ('proyectos/x/' -> '/portafolio-web/proyectos/x/'). */
export const ruta = (destino = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${destino}`;
