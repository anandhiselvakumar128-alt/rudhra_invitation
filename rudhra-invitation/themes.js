// Moss, the invitation's colours: jungle green with olive. Animals keep their own colours; everything around them changes.
{
// alt = the second colour that takes turns with the green. scene = [ground, light, far trees, near trees, front]
const T={moss:{bright:'#84993f',deep:'#4d5f1f',alt:'#2f3a17',cover:['#66792d','#3f4d1b'],scene:['#cdd99a','#6d7f38','#4e5e26','#212a0f']}};
const map=n=>{const t=T[n];if(!t.alt)return {};const [a,b,c,d]=t.scene;return{'#a8282a':t.bright,'#a8322b':t.bright,'#98211f':t.deep,'#74161a':t.deep,'#4c0c10':t.alt,'#8c1f22':t.cover[0],'#5f1115':t.cover[1],'#dc8a70':a,'#84302a':b,'#651b1c':c,'#3a080c':d,'#651711':'#54290f','#9c3320':'#8a4f26','#7d2219':'#5f3216','#6b1f17':'#54290f',...t.night}};
const keys=Object.keys(map('moss'));let cur={};
window.tint=s=>s.replace(/#[0-9a-f]{6}(?![0-9a-f])/gi,m=>keys.includes(m.toLowerCase())?`var(--x${m.slice(1).toLowerCase()})`:m);
window.shade=c=>cur[c]||c;
window.setTheme=n=>{if(!T[n])n='moss';cur=map(n);keys.forEach(k=>document.documentElement.style.setProperty('--x'+k.slice(1),cur[k]||k));window.repaint?.()};
document.querySelectorAll('style').forEach(s=>s.textContent=tint(s.textContent));
setTheme('moss');
}
