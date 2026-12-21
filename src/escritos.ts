import { getCollection } from 'astro:content';

// Los borradores solo se ven en local (npm run dev), nunca en la web publicada.
export const escritos = async () =>
  (await getCollection('escritos', ({ data }) => import.meta.env.DEV || !data.borrador))
    .sort((a, b) => +b.data.fecha - +a.data.fecha);

export const fecha = (d: Date) =>
  d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
