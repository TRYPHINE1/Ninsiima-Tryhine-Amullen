(function(){
var d=document,r=d.documentElement;function $(s){return d.querySelector(s)}
r.dataset.theme='dark';
var bar=$('#bar');addEventListener('scroll',function(){var h=r.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%'},{passive:true});
var hero=$('.hero');if(hero)hero.addEventListener('pointermove',function(e){var b=hero.getBoundingClientRect();hero.style.setProperty('--mx',(e.clientX-b.left)+'px');hero.style.setProperty('--my',(e.clientY-b.top)+'px')});
var fs=d.querySelectorAll('.f');fs.forEach(function(b){b.addEventListener('click',function(){fs.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');d.querySelectorAll('.project').forEach(function(p){p.hidden=!(b.dataset.f==='all'||p.dataset.cat===b.dataset.f)})})});
var f=$('#cform');if(f){var em0=f.dataset.email;
f.addEventListener('submit',function(e){e.preventDefault();var el=f.elements,m=$('#fmsg'),n=el['fname'].value.trim(),em=el['femail'].value.trim(),msg=el['fmessage'].value.trim();
if(!n||!/^\S+@\S+\.\S+$/.test(em)||!msg){m.textContent='Please add your name, a valid email and a message.';m.className='err';return}
var body='Name: '+n+'\nEmail: '+em+'\nService: '+el['fservice'].value+'\n\n'+msg;
location.href='mailto:'+em0+'?subject='+encodeURIComponent('Project enquiry: '+el['fservice'].value)+'&body='+encodeURIComponent(body);
m.textContent='Opening your email app with the message ready to send.';m.className='ok'});
var cp=$('#copy');if(cp)cp.addEventListener('click',function(){var done=function(){cp.textContent='Copied'; setTimeout(function(){cp.textContent='Copy email address'},1800)};
if(navigator.clipboard)navigator.clipboard.writeText(em0).then(done,done);else done()})}
})();
(function(){
var d=document;
addEventListener('load',function(){d.querySelectorAll('.shots').forEach(function(g){if(!g.children.length){var s=g.closest('section');if(s)s.remove()}})});
var lb=d.createElement('dialog');lb.id='lb';lb.innerHTML='<button aria-label="Close preview">×</button><img alt=""><p></p>';d.body.appendChild(lb);
lb.querySelector('button').addEventListener('click',function(){lb.close()});
lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
function open(f){var i=f.querySelector('img');if(!i)return;var im=lb.querySelector('img');im.src=i.src;im.alt=i.alt;lb.querySelector('p').textContent=f.querySelector('figcaption').textContent;lb.showModal()}
d.addEventListener('click',function(e){var f=e.target.closest&&e.target.closest('.shot');if(f)open(f)});
d.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('shot')){e.preventDefault();open(e.target)}});
})();
(function(){
var d=document;
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
d.documentElement.classList.add('anim');
var els=d.querySelectorAll('.page-head div,section h2,section .sub,.logos-label,.card,.project,.tool-tile,.logo-tile,.item,.shot,.pcard,.cta>*,.two>*,.contact-list li,.filters');
var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.classList.add('done')},1400)}})},{threshold:.12,rootMargin:'0px 0px -5% 0px'});
els.forEach(function(el){
 var i=0,p=el.previousElementSibling;while(p&&i<8){if(p.className===el.className)i++;p=p.previousElementSibling}
 el.style.setProperty('--d',(Math.min(i,8)*0.07)+'s');
 el.classList.add('rv');io.observe(el)});
})();

(function(){
var rot=document.getElementById('rot');if(!rot)return;
rot.classList.add('typing');
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var w=['build websites','design brands','edit videos','grow audiences'],i=0,j=0,del=false;
rot.textContent='';
(function tick(){var t=w[i],wait=del?35:75;
 if(!del){j++;rot.textContent=t.slice(0,j);if(j===t.length){del=true;wait=1500}}
 else{j--;rot.textContent=t.slice(0,j);if(j===0){del=false;i=(i+1)%w.length;wait=350}}
 setTimeout(tick,wait)})();
})();
(function(){
var c=document.querySelector('.tcar');if(!c)return;
var sl=[].slice.call(c.querySelectorAll('.tslide')),dots=c.querySelector('.tdots'),i=0,timer;
c.classList.add('on');
sl.forEach(function(_,k){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show testimonial '+(k+1));b.addEventListener('click',function(){go(k,true)});dots.appendChild(b)});
function go(n,user){i=(n+sl.length)%sl.length;sl.forEach(function(s,k){s.classList.toggle('active',k===i);s.setAttribute('aria-hidden',k===i?'false':'true')});
 [].forEach.call(dots.children,function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i?'true':'false')});if(user)restart()}
function restart(){clearInterval(timer);if(matchMedia('(prefers-reduced-motion: reduce)').matches||sl.length<2)return;timer=setInterval(function(){go(i+1)},6500)}
c.querySelector('.tprev').addEventListener('click',function(){go(i-1,true)});
c.querySelector('.tnext').addEventListener('click',function(){go(i+1,true)});
c.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(i-1,true);if(e.key==='ArrowRight')go(i+1,true)});
c.addEventListener('mouseenter',function(){clearInterval(timer)});c.addEventListener('mouseleave',restart);c.addEventListener('focusin',function(){clearInterval(timer)});
go(0);restart();
})();

(function(){
var mb=document.querySelector('.menu'),lk=document.getElementById('nav-links');if(!mb||!lk)return;
function set(o){lk.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')}
mb.addEventListener('click',function(e){e.stopPropagation();set(!lk.classList.contains('open'))});
lk.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('click',function(e){if(!lk.contains(e.target))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&lk.classList.contains('open')){set(false);mb.focus()}});
})();
