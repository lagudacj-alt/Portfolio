(function(){
var I={
'Web Development':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
'Database Management':'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
'Debugging':'<path d="M9 9a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM3 13h4M17 13h4M4 6l3 3M20 6l-3 3M5 20l3-3M19 20l-3-3"/>',
'Testing':'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M8.5 15h7"/>'};
var g=document.getElementById('skillGrid');
Object.keys(I).forEach(function(k){var d=document.createElement('div');d.className='glass skill rv';d.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg><span>'+k+'</span>';g.appendChild(d)});
document.getElementById('yr').textContent=new Date().getFullYear();

var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});

var links=[].slice.call(document.querySelectorAll('nav a'));
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section').forEach(function(s){so.observe(s)});

var f=document.getElementById('form'),note=document.getElementById('note'),sl=document.getElementById('sl'),btn=f.querySelector('.send');
f.addEventListener('submit',function(ev){ev.preventDefault();
var n=f.n.value.trim(),e=f.e.value.trim(),m=f.m.value.trim();
if(!n||!/^\S+@\S+\.\S+$/.test(e)||!m){note.textContent='Please fill in your name, a valid email, and a message.';return}
note.textContent='';sl.textContent='SENDING…';
setTimeout(function(){btn.classList.add('done');sl.textContent='MESSAGE SENT';note.textContent='Thanks, '+n+'. Connect this form to a backend or a form service to receive messages.';f.reset();
setTimeout(function(){btn.classList.remove('done');sl.textContent='SEND MESSAGE'},3000)},900)});

var c=document.getElementById('fx'),x=c.getContext('2d'),P=[],W,H;
function rs(){W=c.width=innerWidth;H=c.height=innerHeight}
rs();addEventListener('resize',rs);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
var col=function(){return getComputedStyle(document.documentElement).getPropertyValue('--mint').trim()};
for(var i=0;i<46;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.8+.4,v:Math.random()*.35+.08,d:Math.random()*.4-.2,a:Math.random()*.5+.2});
(function loop(){x.clearRect(0,0,W,H);x.fillStyle=col();
P.forEach(function(p){p.y-=p.v;p.x+=p.d;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}x.globalAlpha=p.a;x.shadowBlur=10;x.shadowColor=col();x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()});
requestAnimationFrame(loop)})()}
})();

(function(){var r=document.documentElement,b=document.getElementById('tg');
b.addEventListener('click',function(){r.setAttribute('data-theme',r.getAttribute('data-theme')==='dark'?'light':'dark')})})();
