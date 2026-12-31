// Plays the music when the book opens, with a button to turn it off. The file is set in details.js.
{
const song=Object.assign(new Audio(),{src:window.INVITE?.music||'music/jungle.mp3',loop:true,preload:'auto',volume:.8});let on=false;
const btn=document.createElement('button');btn.id='snd';btn.type='button';btn.hidden=true;
const show=()=>{btn.setAttribute('aria-label',on?'Turn music off':'Turn music on');btn.setAttribute('aria-pressed',on);btn.innerHTML=`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.500L12 18.5v-13L7.500 9.5z" fill="currentColor"/>${on?'<path d="M15.500 9q2 3 0 6M18.5 6.500q4 5.500 0 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>'}</svg>`};
const play=()=>{on=true;show();song.play().catch(()=>{if(song.paused){on=false;show()}})}, stop=()=>{on=false;show();song.pause()};
btn.onclick=()=>on?stop():play();
document.addEventListener('visibilitychange',()=>{if(on)document.hidden?song.pause():song.play().catch(()=>{})});
document.body.append(btn);show();window.onopening=()=>{btn.hidden=false;play()};
}
