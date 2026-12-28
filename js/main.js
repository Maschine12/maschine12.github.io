import { colorearLogos, iconos } from './marca.js';
import { iniciarEfectos } from './efectos.js';
import { iniciarFiltros } from './proyectos.js';
import { iniciarPanel } from './panel.js';
import { iniciar as iniciarSala } from './sala/index.js';
import { iniciar as iniciarDiagramas } from './diagramas/index.js';
import { iniciar as iniciarSimulaciones } from './simulaciones/index.js';

// Si una parte falla, las demás siguen funcionando
[colorearLogos, iconos, iniciarEfectos, iniciarFiltros, iniciarPanel, iniciarSala, iniciarDiagramas, iniciarSimulaciones].forEach(iniciar => {
  try { iniciar(); } catch (e) { console.error(e); }
});
