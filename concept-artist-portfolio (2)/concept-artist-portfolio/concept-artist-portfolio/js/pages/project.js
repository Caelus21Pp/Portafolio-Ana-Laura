import {mountLayout} from '../components/layout.js';
import {initMotion} from '../components/motion.js';
import {getProjects,getProjectById} from '../services/project-service.js';
mountLayout(); initMotion();
const params=new URLSearchParams(location.search);
const id=params.get('id');
const categoryNames={'ilustraciones':'Ilustraciones','personajes':'Personajes','modelado-3d':'Modelado 3D'};
getProjects().then(async projects=>{
 const project=await getProjectById(id);
 if(!project){document.querySelector('[data-project-detail]').innerHTML='<h1>Proyecto no encontrado</h1><a href="ilustraciones.html">Volver a la galería</a>';return;}
 document.title=project.title+' · Portafolio';
 document.querySelector('[data-project-title]').textContent=project.title;
 document.querySelector('[data-project-description]').textContent=project.description;
 document.querySelector('[data-project-category]').textContent=categoryNames[project.category]||'Proyecto';
 document.querySelector('[data-project-category-name]').textContent=categoryNames[project.category]||project.category;
 document.querySelector('[data-project-cover]').src=project.cover;
 document.querySelector('[data-project-cover]').alt=project.title;
 document.querySelector('[data-project-software]').textContent=project.software.join(', ');
 document.querySelector('[data-project-year]').textContent=project.year;
 document.querySelector('[data-project-process]').textContent=project.process;
 document.querySelector('[data-project-images]').innerHTML=project.images.map(src=>`<img src="${src}" alt="Proceso de ${project.title}" loading="lazy">`).join('');
 const same=projects.filter(p=>p.category===project.category); const index=same.findIndex(p=>p.id===id);
 const prev=same[(index-1+same.length)%same.length], next=same[(index+1)%same.length];
 document.querySelector('[data-prev]').href=`proyecto.html?id=${prev.id}`;
 document.querySelector('[data-next]').href=`proyecto.html?id=${next.id}`;
 document.querySelector('.back-link').href=project.category+'.html';
 initMotion();
}).catch(console.error);