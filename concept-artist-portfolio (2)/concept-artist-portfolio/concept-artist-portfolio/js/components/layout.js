export function renderHeader(active=''){
  const inPages=location.pathname.includes('/pages/');
  const base=inPages?'':'pages/';
  const home=inPages?'../index.html':'index.html';
  const links=[['Inicio',home],['Ilustraciones',base+'ilustraciones.html'],['Personajes',base+'personajes.html'],['Modelado 3D',base+'modelado-3d.html'],['Sobre mí',base+'sobre-mi.html'],['Contacto',base+'contacto.html']];
  return `<header class="site-header"><div class="nav-wrap"><a class="brand" href="${home}">PORTFOLIO<span aria-hidden="true">✳</span></a><button class="menu-toggle" aria-label="Abrir menú" aria-expanded="false">☰</button><nav class="nav-links" aria-label="Navegación principal">${links.map(([label,url])=>`<a href="${url}" ${active===label?'aria-current="page"':''}>${label}</a>`).join('')}</nav></div></header>`;
}
export function renderFooter(){
 return `<footer class="site-footer"><div class="footer-inner"><span class="brand">PORTFOLIO ✳</span><span>Concept Art · Ilustración · 3D</span><span>© <span data-year></span> · Todos los derechos reservados</span></div></footer>`;
}
export function mountLayout(active=''){
 const header=document.querySelector('[data-header]'); if(header) header.innerHTML=renderHeader(active);
 const footer=document.querySelector('[data-footer]'); if(footer) footer.innerHTML=renderFooter();
 const toggle=document.querySelector('.menu-toggle'); const nav=document.querySelector('.nav-links');
 toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});
 const year=document.querySelector('[data-year]'); if(year) year.textContent=new Date().getFullYear();
}