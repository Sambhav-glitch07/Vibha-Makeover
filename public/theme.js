/* Vibha Makeover: theme switcher (Classic / Gen Z) + snowfall */
(function(){
var root=document.documentElement,KEY='vibha-look',look='classic';
try{look=localStorage.getItem(KEY)==='genz'?'genz':'classic'}catch(e){}
root.dataset.look=look;
var oldBar;
function setBar(){
  var m=document.querySelector('meta[name="theme-color"]');
  if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}
  if(oldBar===undefined)oldBar=m.content||'#f7f1e9';
  m.content=look==='genz'?'#1e1f2f':oldBar;
}

var G='html[data-look=genz]';
var css=`
.look-btn{position:fixed;left:14px;bottom:18px;z-index:900;display:flex;gap:3px;padding:4px;border-radius:40px;background:#fffaf4ee;border:1px solid #b79a73;box-shadow:0 8px 28px #0003}
.look-btn button{border:0;border-radius:30px;padding:9px 13px;background:none;color:#5a1e31;font:700 12px 'DM Sans',sans-serif;cursor:pointer}
.look-btn button[aria-pressed=true]{background:#5a1e31;color:#fff}
.look-ai .look-btn{bottom:auto;top:58px;left:auto;right:10px;transform:scale(.85)}
#snow{position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:800}
G{--ivory:#fafaf7;--paper:#fff;--wine:#1e1f2f;--wine2:#d93a1c;--ink:#1e1f2f;--muted:#4a4b5c;--line:#1e1f2f;--gold:#ff5a3c;--pop:#ff5a3c;--rose:#b8e0d8}
G body,G button,G input,G select,G textarea{font-family:'Space Grotesk',sans-serif}
G :is(h1,h2,h3,.serif,.italic,figcaption,.signature,.founder-signature,.footer-brand,.foot-brand){font-family:'Bricolage Grotesque',sans-serif!important;font-style:normal!important;font-weight:800!important;letter-spacing:-.03em}
G :is(h1,h2) :is(.italic,em){background:#ffc800;color:#1e1f2f;padding:0 .12em;border-radius:.15em;display:inline-block;transform:rotate(-2deg)}
G .topline{background:#1e1f2f;color:#ffc800;font-weight:700}
G header{background:#fafaf7;border-bottom:3px solid #1e1f2f}
G :is(.button,.nav-cta,.cta:not(section),.filter,.cta a){border:2px solid #1e1f2f!important;border-radius:40px;box-shadow:4px 4px 0 #1e1f2f!important;font-weight:700}
G :is(.button:not(.light),.nav-cta,.filter[aria-pressed=true]){background:#ff5a3c;color:#1e1f2f}
G .button.light{background:#fff;color:#1e1f2f}
G :is(.service-card,.policy-card,.booking-form,.step,.photo,.reel,.featured-card,.certification-badge,.hero-art img,.about-image img,.founder-portrait img,.profile-embed,.empty){border:3px solid #1e1f2f!important;border-radius:24px!important;box-shadow:7px 7px 0 #1e1f2f}
G :is(.hero-art::before,.about-image::after,.founder-portrait::before){display:none}
G .hero-grid{direction:rtl}G .hero-grid>*{direction:ltr}
G .hero-art img{transform:rotate(2deg)}
G .hero h1{text-transform:lowercase}
G .art-label{background:#ffc800;border:3px solid #1e1f2f;border-radius:18px;transform:rotate(-4deg)}
G .art-label :is(strong,span){color:#1e1f2f}
G .trust-strip{background:#ffc800;border:3px solid #1e1f2f;border-width:3px 0;transform:rotate(-1deg)}
G .trust-inner{color:#1e1f2f;font-weight:700}
G .services{background:#b8e0d8}
G .service-grid{grid-template-columns:repeat(2,1fr);gap:24px}
G .service-card{background:#fff}
G .service-card:nth-child(1){background:#ffc800}
G .service-card:nth-child(4){background:#ff5a3c}
G .service-card:nth-child(4) :is(p,span,a){color:#1e1f2f}
G .service-card:hover{transform:translate(-3px,-3px) rotate(-1deg);box-shadow:11px 11px 0 #1e1f2f}
G .featured-card:nth-child(odd),G .photo:nth-child(odd){rotate:-1.5deg}
G .featured-card:nth-child(even),G .photo:nth-child(even){rotate:1.5deg}
G .about{background:#ffc800}
G .booking{background:#1e1f2f}
G .booking h2{color:#fafaf7}
G .contact{border-radius:24px}
G footer,G .developer-credit,G .credit{background:#1e1f2f}
G footer .italic{background:none;color:#ff5a3c!important}
G .look-btn{border:2px solid #1e1f2f;box-shadow:4px 4px 0 #1e1f2f;background:#fff}
G .look-btn button{color:#1e1f2f}
G .look-btn button[aria-pressed=true]{background:#ffc800}
G.look-ai{--bg:#1e1f2f;--glass:#ffffff12;--line:#b8e0d855;--text:#fafaf7;--muted:#b8e0d8;--accent:#ffc800;--grad:linear-gradient(90deg,#ffc800,#ff5a3c);--ring:conic-gradient(#ffc800,#ff5a3c,#b8e0d8,#ffc800)}
G.look-ai body{background:#1e1f2f}
G.look-ai body::before,G.look-ai body::after{display:none}
G.look-ai header{background:none;border:0}
G.look-ai .msg{border:2px solid #b8e0d8;border-radius:8px;box-shadow:4px 4px 0 #ff5a3c}
header{z-index:810!important}
.lightbox{z-index:1000!important}
G .navlinks a,G .nav-mainlink,G .nav-ai-trigger{color:#1e1f2f;font-weight:700}
G :is(.menu-btn,.menu){border:2px solid #1e1f2f;border-radius:14px;background:#ffc800;color:#1e1f2f;box-shadow:3px 3px 0 #1e1f2f}
G .menu span{background:#1e1f2f}
G .nav-chevron{width:8px;height:8px;border-width:0 3px 3px 0}
G .nav-panel{background:#b8e0d8;border:3px solid #1e1f2f;border-radius:18px;box-shadow:5px 5px 0 #1e1f2f}
G .nav-panel-intro{background:#ffc800;border:2px solid #1e1f2f;border-radius:12px}
@media(max-width:760px){
G .navlinks{background:#fafaf7;backdrop-filter:none;left:-6px;right:-6px;padding:14px;border:3px solid #1e1f2f;border-radius:24px;box-shadow:6px 6px 0 #1e1f2f}
G .navlinks>a,G .nav-group{background:#fff;border:2px solid #1e1f2f;border-radius:16px;margin-bottom:10px;padding-left:16px;padding-right:16px}
G .navlinks>a:nth-of-type(odd){background:#b8e0d8}
G .navlinks>a:nth-of-type(3n){background:#ffc800}
G .navlinks>.nav-group:first-child{background:#ff5a3c}
G .nav-panel{box-shadow:none}
G .mobile-nav-note a{color:#1e1f2f}
}
@media(max-width:760px){G .service-grid{grid-template-columns:1fr}.look-btn button{padding:8px 9px;font-size:11px}}
.gz-ticker{display:none}
G body{background:#fafaf7 radial-gradient(#1e1f2f1f 1.3px,transparent 1.3px) 0 0/22px 22px}
G .hero-art::before,G .about-image::after,G .founder-portrait::before{display:none}
G .hero-art::before{display:block;content:"glow up ✦";position:absolute;inset:auto;top:-16px;right:-6px;left:auto;width:auto;height:auto;z-index:3;background:#ff5a3c;color:#1e1f2f;border:3px solid #1e1f2f;border-radius:50px;padding:10px 18px;font:800 18px 'Bricolage Grotesque',sans-serif;box-shadow:4px 4px 0 #1e1f2f;animation:gz-wig 2.4s ease-in-out infinite}
G .hero h1{font-size:clamp(3.8rem,15vw,7.2rem);line-height:.9}
G .hero h1 .italic{background:#ff5a3c;box-shadow:6px 6px 0 #1e1f2f;border:3px solid #1e1f2f;padding:.02em .14em .1em;margin-top:.1em}
G .hero-copy .eyebrow{display:inline-block;background:#b8e0d8;border:2px solid #1e1f2f;border-radius:30px;padding:8px 14px;color:#1e1f2f}
G .hero-art img{box-shadow:10px 10px 0 #ffc800,10px 10px 0 3px #1e1f2f}
G .gz-ticker{display:block;overflow:hidden;background:#ff5a3c;border-block:3px solid #1e1f2f;transform:rotate(1.5deg) scale(1.03);padding:13px 0;white-space:nowrap}
G .gz-ticker div{display:inline-block;font:800 22px 'Bricolage Grotesque',sans-serif;color:#1e1f2f;text-transform:uppercase;animation:gz-run 18s linear infinite}
G .section h2{font-size:clamp(3rem,13vw,5.4rem);line-height:.95}
G .featured-work{background:#ff5a3c}
G .featured-work :is(.section-intro,.gallery-note,.eyebrow){color:#1e1f2f}
G .founder-section{background:#b8e0d8}
G .service-card h3{font-size:2.3rem}
G .service-no{color:#1e1f2f;background:#fff;border:2px solid #1e1f2f;border-radius:30px;padding:5px 11px;font-weight:700}
G :is(.button,.filter,.cta a){transition:transform .2s cubic-bezier(.3,2,.5,1),box-shadow .2s}
G :is(.button,.filter,.cta a):active{transform:translate(4px,4px) scale(.96);box-shadow:0 0 0 #1e1f2f!important}
G .button:not(.light){animation:gz-pulse 2s ease-in-out infinite}
@keyframes gz-run{to{transform:translateX(-50%)}}
@keyframes gz-wig{50%{transform:rotate(7deg) scale(1.06)}}
@keyframes gz-pulse{50%{scale:1.04}}
@media(prefers-reduced-motion:reduce){G .gz-ticker div,G .hero-art::before,G .button{animation:none!important}}
G{--muted:#2c2d40;--wine2:#b02a10}
G .hero-copy p,G .micro-note{color:#1e1f2f;font-weight:500}
G .micro-note{font-weight:700}
G .button:not(.light),G .nav-cta{background:#1e1f2f!important;color:#ffc800!important;box-shadow:5px 5px 0 #ff5a3c!important}
G .hero h1 .italic{background:#ffc800;color:#1e1f2f}
G .hero-art::before{left:-4px;right:auto;background:#ffc800}
G .booking .button:not(.light){background:#ffc800!important;color:#1e1f2f!important}
G .video-card{background:#fff;border:3px solid #1e1f2f;border-radius:24px;overflow:hidden;box-shadow:7px 7px 0 #1e1f2f}
G .video-card:nth-child(3n+1){background:#ffc800}
G .video-card:nth-child(3n+2){background:#b8e0d8}
G .video-card .video-copy p{color:#1e1f2f}
G .watch-link{display:inline-block;background:#1e1f2f;color:#ffc800;border:0;border-radius:30px;padding:10px 16px}
G .channel-strip{background:#1e1f2f;border-block:4px solid #ff5a3c}
G .channel-strip .eyebrow{color:#ffc800!important}
G .channel-strip p{color:#fafaf7}
G .channel-name span,G .footer-brand span{color:#ff5a3c}
G .channel-strip .button.light{background:#ffc800;color:#1e1f2f}
G .navlinks .active{color:#1e1f2f;border-bottom-width:2px}
G,G body{overflow-x:clip;max-width:100%}
G section.hero:not(#home) h1{font-size:clamp(2.2rem,9.5vw,5rem);line-height:1.05;overflow-wrap:anywhere}
@media(max-width:760px){
G .whatsapp-float{right:12px;bottom:16px;height:50px;padding:0 18px;gap:8px;font-size:0;background:#25d366;color:#1e1f2f;border:3px solid #1e1f2f;box-shadow:4px 4px 0 #1e1f2f;border-radius:40px}
G .whatsapp-float svg{width:24px;height:24px}
G .whatsapp-float::after{content:"WhatsApp";font:700 14px 'Space Grotesk',sans-serif}
G .ask-ai{bottom:86px;right:12px}
}
G .button:not(.light){animation:none!important}
`.replace(/\bG(?=[ .{,])/g,G);

var f=document.createElement('link');f.rel='stylesheet';
f.href='https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Space+Grotesk:wght@400;500;700&display=swap';
var s=document.createElement('style');s.textContent=css;
document.head.append(f,s);

document.addEventListener('DOMContentLoaded',function(){
  setBar();
  var ai=/beautyai/.test(location.pathname)||!!document.querySelector('.msg');
  if(ai)root.classList.add('look-ai');
  var box=document.createElement('div');box.className='look-btn';box.setAttribute('role','group');box.setAttribute('aria-label','Website theme');
  [['classic','Classic'],['genz','Gen Z']].forEach(function(t){
    var b=document.createElement('button');b.type='button';b.textContent=t[1];b.dataset.v=t[0];
    b.setAttribute('aria-pressed',t[0]===look);
    b.onclick=function(){look=root.dataset.look=t[0];setBar();try{localStorage.setItem(KEY,look)}catch(e){}
      box.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.v===look)})};
    box.appendChild(b);
  });
  document.body.appendChild(box);
  var strip=document.querySelector('.trust-strip');
  if(strip){var tk=document.createElement('div');tk.className='gz-ticker';tk.setAttribute('aria-hidden','true');
    var line=document.createElement('div');line.textContent='Bridal glam ✦ Soft glow ✦ Party looks ✦ Hair goals ✦ '.repeat(8);
    tk.appendChild(line);strip.after(tk)}
  snow(ai);
});

function snow(ai){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var c=document.createElement('canvas');c.id='snow';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
  var x=c.getContext('2d'),w,h,list=[],last=0,cache={};
  function sprite(col,crystal){
    var k=col+crystal+look;if(cache[k])return cache[k];
    var e=document.createElement('canvas');e.width=e.height=96;var g=e.getContext('2d');g.translate(48,48);
    if(crystal){g.strokeStyle=col;g.lineWidth=3.5;g.lineCap='round';g.shadowColor=col;g.shadowBlur=5;
      for(var i=0;i<6;i++){g.beginPath();g.moveTo(0,0);g.lineTo(0,-40);
        [[18,11],[30,6]].forEach(function(a){g.moveTo(-a[1],-a[0]-a[1]);g.lineTo(0,-a[0]);g.lineTo(a[1],-a[0]-a[1])});
        g.stroke();g.rotate(Math.PI/3)}
    }else{var r=g.createRadialGradient(0,0,0,0,0,46);r.addColorStop(0,col);r.addColorStop(.35,col);r.addColorStop(1,col+'00');g.fillStyle=r;g.fillRect(-48,-48,96,96)}
    return cache[k]=e;
  }
  function R(a,b){return a+Math.random()*(b-a)}
  function size(){
    var d=Math.min(devicePixelRatio||1,2);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);
    var n=w<=760?30:65;
    if(list.length!==n)list=Array.from({length:n},function(_,i){var cr=i%4===0,s=cr?R(12,23):R(4,9);return{cr:cr,s:s,x:R(0,w),y:R(-h,h),p:R(0,6),a:R(0,6),i:i}});
  }
  var STEP=5,items=new Map(),specks=[],tick=1,feed=0,
      SURF='.button,.hero-art img,.about-image img,.founder-portrait img,.trust-strip,.service-card,.featured-card,.booking-form,.certification-badge,.policy-card,.contact,.video-card,.photo,.reel,.cta';
  /* each pile is its own canvas placed in the page, so the browser scrolls it with the item: no lag */
  function make(max,fixed){
    var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
    cv.style.cssText='position:'+(fixed?'fixed;left:0;bottom:0':'absolute;left:0;top:0')+';pointer-events:none;z-index:25';
    document.body.appendChild(cv);
    return{cv:cv,g:cv.getContext('2d'),max:max,a:[],brush:[],w:0,base:max+5,px:null,py:null,dirty:true,fixed:fixed};
  }
  function fit(p,width){
    width=Math.round(width);if(p.w===width)return;
    var d=Math.min(devicePixelRatio||1,2),n=Math.ceil(width/STEP);
    p.w=width;p.cv.width=(width+12)*d;p.cv.height=(p.max+14)*d;
    p.cv.style.width=(width+12)+'px';p.cv.style.height=(p.max+14)+'px';
    p.g.setTransform(d,0,0,d,0,0);
    p.a=new Array(n).fill(p.max*.8);p.brush=new Array(n).fill(0);p.dirty=true;
  }
  var ground=make(10,true);
  function layout(){
    var out=[];
    items.forEach(function(p,el){
      if(!el.isConnected){p.cv.remove();items.delete(el);return}
      var r=el.getBoundingClientRect(),show=r.width>0&&!(el.classList.contains('js-reveal')&&!el.classList.contains('revealed'));
      p.cv.style.display=show?'':'none';if(!show)return;
      var ow=el.offsetWidth||r.width;fit(p,ow);
      var tilt=Math.max(0,r.height-(el.offsetHeight||r.height))/2;
      var px=r.left+scrollX+(r.width-ow)/2-6,py=r.top+scrollY+tilt+2-p.base;
      if(p.px===null||Math.abs(px-p.px)>1.5||Math.abs(py-p.py)>1.5){p.px=px;p.py=py;p.cv.style.transform='translate('+Math.round(px)+'px,'+Math.round(py)+'px)'}
      p.vx=r.left+(r.width-ow)/2;p.vy=r.top+tilt+2;out.push(p);
    });
    fit(ground,w);ground.vx=-6;ground.vy=h-9;out.push(ground);
    return out;
  }
  function add(p,i,v){
    for(var k=-3;k<=3;k++){var j=i+k;if(j>=0&&j<p.a.length&&!p.brush[j]&&p.a[j]<p.max){p.a[j]=Math.min(p.max,p.a[j]+v*(1-Math.abs(k)/4));p.dirty=true}}
  }
  function paint(p){
    var x=p.g,a=p.a,n=a.length,base=p.base;
    x.clearRect(0,0,p.w+12,p.max+14);
    var sm=a.map(function(_,i){var t=0,c=0;for(var k=-3;k<=3;k++){var j=i+k;if(j>=0&&j<n){t+=a[j];c++}}
      var edge=Math.sin(Math.min(1,(i+.6)/5,(n-i-.4)/5)*Math.PI/2);
      return t/c*edge*(1+.1*Math.sin(i*.4)+.06*Math.sin(i*1.1))});
    var g=x.createLinearGradient(0,base-p.max,0,base+3);
    g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#f4f9fd');g.addColorStop(1,'#cfe0ee');
    x.save();x.shadowColor='rgba(46,70,104,.28)';x.shadowBlur=5;x.shadowOffsetY=2;x.fillStyle=g;
    x.beginPath();x.moveTo(6,base);
    for(var i=0;i<n-1;i++)x.quadraticCurveTo(6+i*STEP+STEP/2,base-sm[i],6+(i+1)*STEP,base-(sm[i]+sm[i+1])/2);
    x.lineTo(6+p.w,base);x.quadraticCurveTo(6+p.w/2,base+4,6,base);
    x.fill();x.restore();p.dirty=false;
  }
  /* soft brush: snow melts away smoothly with a fine sparkle of powder */
  function swipe(cx,cy){
    layout().forEach(function(p){
      if(cy>p.vy+20||cy<p.vy-p.max-26)return;
      for(var i=0;i<p.a.length;i++){
        var sx=p.vx+6*p.fixed+i*STEP,near=1-Math.abs(sx-cx)/36;
        if(near<=0||p.a[i]<.6)continue;
        p.brush[i]=Math.max(p.brush[i],near);
        if(specks.length<140&&Math.random()<.25)specks.push({x:sx,y:p.vy-Math.random()*p.a[i],vx:R(-22,22),vy:R(-34,6),l:1,s:R(.6,1.6)});
      }
    });
  }
  var sx0=0,sy0=0;
  addEventListener('touchstart',function(e){sx0=e.touches[0].clientX;sy0=e.touches[0].clientY},{passive:true});
  addEventListener('touchmove',function(e){
    var t=e.touches[0],dx=Math.abs(t.clientX-sx0),dy=Math.abs(t.clientY-sy0);
    if(dx>8&&dx>dy*1.3)swipe(t.clientX,t.clientY); /* sideways only, so scrolling never touches the snow */
  },{passive:true});
  addEventListener('mousemove',function(e){swipe(e.clientX,e.clientY)});
  function draw(t){
    var dt=Math.max(0,Math.min((t-last)/1000,.05));last=t;x.clearRect(0,0,w,h);
    var cols=ai?['#ffffff','#cfe4ff']:look==='genz'?['#5fb4e6','#8fd0f5']:['#5f93c4','#7fabd3'];
    tick+=dt;
    if(tick>1){tick=0;document.querySelectorAll(SURF).forEach(function(el){
      if(!items.has(el))items.set(el,make(el.classList.contains('button')?7:11,false))})}
    var piles=layout();
    feed+=dt;
    if(feed>.15){feed=0;piles.forEach(function(p){add(p,Math.floor(Math.random()*p.a.length),R(.6,1.6))})}
    piles.forEach(function(p){
      for(var i=0;i<p.a.length;i++)if(p.brush[i]){
        p.a[i]*=Math.exp(-dt*11*p.brush[i]);p.brush[i]*=Math.exp(-dt*5);
        if(p.brush[i]<.04)p.brush[i]=0;p.dirty=true;
      }
      if(p.dirty)paint(p);
    });
    list.forEach(function(q){
      var was=q.y,px=q.x+Math.sin(q.p)*18;
      q.y+=(14+q.s*2)*dt;q.p+=dt*.8;if(q.cr)q.a+=dt*.3;
      var hit=piles.find(function(p){var i=Math.floor((px-p.vx-6*p.fixed)/STEP);return i>=0&&i<p.a.length&&was<p.vy-p.a[i]&&q.y>=p.vy-p.a[i]&&Math.random()<.6});
      if(hit)add(hit,Math.floor((px-hit.vx-6*hit.fixed)/STEP),q.s*.25);
      if(hit||q.y>h+q.s){q.y=-q.s-R(0,60);q.x=R(0,w)}
      x.save();x.globalAlpha=q.cr?1:.9;x.translate(px,q.y);x.rotate(q.a);
      x.drawImage(sprite(cols[q.i%cols.length],q.cr),-q.s/2,-q.s/2,q.s,q.s);x.restore();
    });
    specks=specks.filter(function(f){
      f.l-=dt*1.6;if(f.l<=0)return false;
      f.vy+=55*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;
      x.globalAlpha=f.l*.9;x.fillStyle=look==='genz'||ai?'#dff2ff':'#a9c6e0';
      x.beginPath();x.arc(f.x,f.y,f.s,0,6.3);x.fill();x.globalAlpha=1;
      return true;
    });
    requestAnimationFrame(draw);
  }
  addEventListener('resize',size);size();requestAnimationFrame(draw);
}
})();