export async function getProfile(){
  const response = await fetch(new URL('../../data/profile.json', import.meta.url));
  if(!response.ok) throw new Error('No se pudo cargar el perfil');
  return response.json();
}
export async function getLogo(){
  const response = await fetch(new URL('../../data/logo.json', import.meta.url));
  if(!response.ok) throw new Error('No se pudo cargar el logo');
  return response.json();
}