import {mountLayout} from '../components/layout.js';
import {initMotion} from '../components/motion.js';
import {getProfile} from '../services/profile-service.js';
mountLayout('Contacto'); initMotion();
getProfile().then(p=>{
 const email=document.querySelector('[data-email]'); email.textContent=p.email; email.href=`mailto:${p.email}`;
 document.querySelector('[data-socials]').innerHTML=p.socials.map(s=>`<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label} ↗</a>`).join('');
}).catch(console.error);