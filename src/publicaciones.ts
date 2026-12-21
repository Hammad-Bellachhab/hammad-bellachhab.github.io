import muscle from './img/best-tool-and-muscle-draft.png';
import dcat from './img/dcat-ap-metadata.png';

// Los PDF están en public/publicaciones/. La más reciente, primero.
export const publicaciones = [
  {
    titulo: 'The best tool and the muscle we do not use',
    lang: 'en',
    autores: 'Hammad Bellachhab',
    estado: 'Borrador, diciembre de 2026',
    resumen: 'Ensayo sobre la IA y el esfuerzo de pensar: es un gran avance para aprender, pero tener la respuesta tan a mano puede quitarnos las ganas de esforzarnos.',
    img: muscle,
    pdfs: [['PDF (inglés)', '/publicaciones/best-tool-and-muscle-draft.pdf']],
  },
  {
    titulo: 'DCAT-AP 3.0 metadata from the data file itself',
    lang: 'en',
    autores: 'Hammad Bellachhab y Javier Conde Díaz',
    estado: 'GING, UPM, noviembre de 2026',
    resumen: 'Genera la descripción estándar de un fichero de datos abiertos a partir del propio fichero. El LLM solo lee y clasifica; el código calcula y decide. Probado con 88 ficheros reales.',
    img: dcat,
    pdfs: [['PDF (inglés)', '/publicaciones/dcat-ap-metadata.pdf']],
  },
];
