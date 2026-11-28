export function projectCard(project, index=0){
 const href=`proyecto.html?id=${encodeURIComponent(project.id)}`;
 return `<article class="card project-card reveal ${index%3===1?'offset-card':''}"><a href="${href}" aria-label="Ver proyecto ${project.title}"><div class="project-image"><img src="${project.cover}" alt="Imagen de ${project.title}" loading="lazy"></div><div class="card-copy"><h3>${project.title}</h3><p>${project.description}</p></div></a></article>`;
}