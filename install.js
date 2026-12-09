(()=>{const btn=document.querySelector('#installApp');if(!btn)return;let promptEvent=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;btn.hidden=false});
btn.addEventListener('click',async()=>{if(!promptEvent)return;const event=promptEvent;promptEvent=null;btn.hidden=true;try{await event.prompt();await event.userChoice}catch(e){}});
window.addEventListener('appinstalled',()=>{promptEvent=null;btn.hidden=true});})();
