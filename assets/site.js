(function(){
var b=document.querySelector('.nav .menu'),m=document.getElementById('mnav');
if(b&&m){b.addEventListener('click',function(){var o=m.hasAttribute('hidden');if(o){m.removeAttribute('hidden')}else{m.setAttribute('hidden','')}b.setAttribute('aria-expanded',String(o));b.textContent=o?'Close':'Menu'});}
})();
(function(){
window.__mo=true;
var d=document.documentElement;
if(!d.classList.contains('mo'))return;
var sd=window.CSS&&CSS.supports('animation-timeline: view()');
if(!sd)d.classList.add('no-sd');
document.querySelectorAll('[data-reveal]').forEach(function(el){var k=0,c=el.parentElement.firstElementChild;while(c&&c!==el){if(c.hasAttribute('data-reveal'))k++;c=c.nextElementSibling}el.style.setProperty('--i',Math.min(k,6))});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
document.querySelectorAll('[data-rise],[data-reveal]'+(sd?'':',[data-open]')).forEach(function(el){io.observe(el)});
})();
(function(){
var b=document.querySelector('.ddbtn'),p=document.getElementById('svcmenu');if(!b||!p)return;
var t=0,at=0,hov=window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches;
function open(){clearTimeout(t);if(!p.hidden)return;p.hidden=false;b.setAttribute('aria-expanded','true');at=Date.now()}
function close(f){clearTimeout(t);if(p.hidden)return;p.hidden=true;b.setAttribute('aria-expanded','false');if(f)b.focus()}
b.addEventListener('click',function(){if(p.hidden)open();else if(Date.now()-at>450)close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden){close(p.contains(document.activeElement)||document.activeElement===b)}});
document.addEventListener('click',function(e){if(!p.hidden&&!p.contains(e.target)&&!b.contains(e.target))close()});
p.addEventListener('focusout',function(e){if(e.relatedTarget&&!p.contains(e.relatedTarget)&&e.relatedTarget!==b)close()});
if(hov){[b,p].forEach(function(el){
el.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse')return;clearTimeout(t);t=setTimeout(open,80)});
el.addEventListener('pointerleave',function(e){if(e.pointerType!=='mouse')return;clearTimeout(t);t=setTimeout(function(){close()},240)})})}
})();
(function(){var s=document.querySelector('.svcin'),c=s&&s.querySelector('[aria-current=page]');if(c&&s.scrollWidth>s.clientWidth){s.scrollLeft=c.offsetLeft-(s.clientWidth-c.offsetWidth)/2}})();

(function(){
var n=document.querySelector('.home .nav');
if(n){var f=function(){n.classList.toggle('scrolled',window.scrollY>40)};f();window.addEventListener('scroll',f,{passive:true})}
var v=document.querySelector('.hx-film video');if(!v)return;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var sd=navigator.connection&&navigator.connection.saveData;
if(rm||sd)return;
var t=document.createElement('source');
if(v.canPlayType('video/webm; codecs="vp9"')){t.src=v.getAttribute('data-src-webm');t.type='video/webm'}else{t.src=v.getAttribute('data-src-mp4');t.type='video/mp4'}
v.appendChild(t);v.load();
v.addEventListener('canplay',function(){var p=v.play();if(p&&p.then)p.then(function(){v.classList.add('on')}).catch(function(){})},{once:true});
document.addEventListener('visibilitychange',function(){if(document.hidden)v.pause();else if(v.classList.contains('on'))v.play().catch(function(){})});
})();

(function(){
var arts=[].slice.call(document.querySelectorAll('.art[data-par]'));
if(!arts.length||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
var draw=[].slice.call(document.querySelectorAll('.art[data-draw]'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.__art.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -20% 0px'});draw.forEach(function(el){el.parentElement.__art=el;io.observe(el.parentElement)})}else{draw.forEach(function(el){el.classList.add('in')})}
var tick=false;
function upd(){tick=false;var vh=window.innerHeight;arts.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;var c=(r.top+r.height/2-vh/2);el.style.translate='0 '+(c*parseFloat(el.getAttribute('data-par'))).toFixed(1)+'px'})}
window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
window.addEventListener('resize',upd);upd();
})();

/* home services: the glass object on the right follows the row you point at or tab to */
(function(){
var l=document.querySelector('[data-svl]');if(!l)return;
var rows=[].slice.call(l.querySelectorAll('.svr')),imgs=[].slice.call(document.querySelectorAll('.svstage img'));
function pick(r){var k=r.getAttribute('data-k');rows.forEach(function(x){x.classList.toggle('on',x===r)});imgs.forEach(function(i){i.classList.toggle('on',i.getAttribute('data-k')===k)})}
rows.forEach(function(r){r.addEventListener('mouseenter',function(){pick(r)});r.addEventListener('focus',function(){pick(r)})});
})();

/* receptionist demo: plays the exchange once when it comes into view; the finished transcript stays */
(function(){
var c=document.querySelector('[data-call]');if(!c)return;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var steps=[].slice.call(c.querySelectorAll('.calltx li')).concat([c.querySelector('.callres')]),re=c.querySelector('.callre'),timers=[];
function play(){
  timers.forEach(clearTimeout);timers=[];
  steps.forEach(function(s){s.classList.add('pend')});re.hidden=true;c.classList.add('playing');
  steps.forEach(function(s,i){timers.push(setTimeout(function(){s.classList.remove('pend');if(i===steps.length-1){c.classList.remove('playing');re.hidden=false}},600+i*1400))});
}
re.addEventListener('click',play);
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();play()}},{threshold:.5});io.observe(c)}else{re.hidden=false}
})();
