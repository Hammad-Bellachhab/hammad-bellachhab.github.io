import xray from './img/xray.png';

export const proyectos = [
  {
    titulo: 'Embat X-Ray',
    contexto: 'Equipo finhackers, HackSpain 2026',
    texto: 'Lee 24 meses de tesorería de 1.286 empresas y estima la salud financiera de cada una, hacia dónde va y qué señales la han movido. Combina LightGBM y CatBoost, con explicaciones por empresa y mes.',
    img: xray,
    pie: 'Evolución de la cartera por nivel de riesgo.',
    enlaces: [
      ['Demo', 'https://finhackers.hammad-bellachhab.workers.dev/'],
      ['Código', 'https://github.com/Hammad-Bellachhab/finhackers'],
    ],
  },
  {
    titulo: 'The engineering agents',
    contexto: 'Proyecto personal, 2026',
    texto: 'Colección de 272 agentes especializados para Claude Code, generados a partir de ficheros JSON, con motor de flujos de trabajo y panel de control. Funciona solo con la librería estándar de Python.',
    enlaces: [['Código', 'https://github.com/Hammad-Bellachhab/the-engineering-agents-']],
  },
];
