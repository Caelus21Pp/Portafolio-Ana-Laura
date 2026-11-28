import {mountLayout} from '../components/layout.js';
import {initMotion} from '../components/motion.js';
import {getProfile} from '../services/profile-service.js';
mountLayout('Sobre mí'); initMotion();
getProfile().then(p=>{
 document.querySelector('[data-about-name]').textContent=p.name;
 document.querySelector('[data-about-text]').textContent=p.about;
 document.querySelector('[data-skills]').innerHTML=p.skills.map(x=>`<li>${x}</li>`).join('');
 document.querySelector('[data-software]').innerHTML=p.software.map(x=>`<li>${x}</li>`).join('');
}).catch(console.error);