import {mountLayout} from '../components/layout.js';
import {initMotion} from '../components/motion.js';
import {getProfile} from '../services/profile-service.js';
mountLayout('Inicio'); initMotion();
getProfile().then(profile=>{
 document.querySelector('[data-profile-name]').textContent=profile.name;
 document.querySelector('[data-profile-role]').textContent=profile.role;
 document.querySelector('[data-profile-intro]').textContent=profile.intro;
}).catch(console.error);