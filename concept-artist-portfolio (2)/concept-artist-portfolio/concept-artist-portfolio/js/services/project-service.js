const DATA_BASE = new URL('../../data/', import.meta.url);
export async function getProjects(){
  // API-ready: replace this fetch with fetch('https://tu-api/...') when the service exists.
  const response = await fetch(new URL('projects.json', DATA_BASE));
  if(!response.ok) throw new Error('No se pudieron cargar los proyectos');
  return response.json();
}
export async function getProjectById(id){
  const projects = await getProjects();
  return projects.find(project => project.id === id) || null;
}