import {mountLayout} from '../components/layout.js';
import {initMotion} from '../components/motion.js';
import {getProjects} from '../services/project-service.js';
import {projectCard} from '../components/project-card.js';
mountLayout('Ilustraciones');
const grid=document.querySelector('[data-project-grid]');
getProjects().then(projects=>{
 const selected=projects.filter(project=>project.category==='ilustraciones');
 grid.innerHTML=selected.map((project,index)=>projectCard(project,index)).join('') || '<p>Próximamente habrá proyectos en esta categoría.</p>';
 initMotion();
}).catch(error=>{grid.textContent='No fue posible cargar los proyectos. '+error.message;});