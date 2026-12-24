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
  var STEP=6,piles=new WeakMap(),ground=[],els=[],puffs=[],tick=1,feed=0;
  var SURF='.button,.hero-art img,.about-image img,.founder-portrait img,.trust-strip,.service-card,.featured-card,.booking-form,.certification-badge,.policy-card,.contact,.video-card,.photo,.reel,.cta';
  function surfaces(){
    var head=document.querySelector('header'),top=head?head.getBoundingClientRect().bottom:0,out=[];
    els.forEach(function(el){
      var r=el.getBoundingClientRect();
      if(!r.width||r.top<top+10||r.top>h||(el.classList.contains('js-reveal')&&!el.classList.contains('revealed')))return;
      var btn=el.classList.contains('button'),max=btn?7:11,n=Math.ceil(r.width/STEP),o=piles.get(el);
      if(!o||o.length!==n){o=new Array(n).fill(max*.8);piles.set(el,o)}
      /* tilted items: sit the snow on the real edge, not the corner of the box */
      var tilt=Math.max(0,r.height-(el.offsetHeight||r.height))/2;
      out.push({x:r.left,y:r.top+tilt+2,a:o,max:max,drip:btn?.45:1,over:5});
    });
    var g=Math.ceil(w/STEP);if(ground.length!==g)ground=new Array(g).fill(4);
    out.push({x:0,y:h,a:ground,max:10,drip:0,over:0});
    return out;
  }
  function add(s,i,v){
    for(var k=-3;k<=3;k++){var j=i+k;if(j>=0&&j<s.a.length)s.a[j]=Math.min(s.max,s.a[j]+v*(1-Math.abs(k)/4))}
  }
  /* soft natural drift: smoothed heights, tapered ends, shaded, no outline */
  function blob(s,from,to){
    var pts=[],tall=0,len=to-from+1;
    for(var i=from;i<=to;i++){
      var sum=0,c=0;
      for(var k=-3;k<=3;k++){var j=i+k;if(j>=from&&j<=to){sum+=s.a[j];c++}}
      var taper=Math.sin(Math.min(1,(i-from+.6)/5,(to-i+.6)/5)*Math.PI/2);
      var grain=1+.12*Math.sin(i*.45)+.07*Math.sin(i*1.3);
      var v=sum/c*taper*grain;tall=Math.max(tall,v);
      pts.push([s.x+i*STEP+STEP/2,s.y-v]);
    }
    var x0=s.x+from*STEP,x1=s.x+(from+len)*STEP;
    var g=x.createLinearGradient(0,s.y-tall,0,s.y+3);
    g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#f4f9fd');g.addColorStop(1,'#cfe0ee');
    x.save();
    x.shadowColor='rgba(46,70,104,.28)';x.shadowBlur=6;x.shadowOffsetY=2;
    x.fillStyle=g;x.beginPath();x.moveTo(x0,s.y);
    for(var n=0;n<pts.length-1;n++)x.quadraticCurveTo(pts[n][0],pts[n][1],(pts[n][0]+pts[n+1][0])/2,(pts[n][1]+pts[n+1][1])/2);
    x.quadraticCurveTo(pts[pts.length-1][0],pts[pts.length-1][1],x1,s.y);
    x.quadraticCurveTo((x0+x1)/2,s.y+5,x0,s.y);
    x.fill();x.restore();
  }
  function pile(s){
    var from=-1;
    for(var i=0;i<=s.a.length;i++){
      var on=i<s.a.length&&s.a[i]>1;
      if(on&&from<0)from=i;
      if(!on&&from>=0){blob(s,from,i-1);from=-1}
    }
  }
  function swipe(px,py){
    surfaces().forEach(function(s){
      if(py>s.y+18||py<s.y-s.max-24)return;
      for(var i=0;i<s.a.length;i++){
        var sx=s.x+i*STEP;
        if(Math.abs(sx-px)<30&&s.a[i]>.5){
          if(puffs.length<90)puffs.push({x:sx,y:s.y-s.a[i],vx:R(-70,70),vy:R(-110,-20),l:1,s:R(3,7)});
          s.a[i]=0;
        }
      }
    });
  }
  function touch(e){var p=e.touches[0];if(p)swipe(p.clientX,p.clientY)}
  addEventListener('touchstart',touch,{passive:true});
  addEventListener('touchmove',touch,{passive:true});
  addEventListener('mousemove',function(e){swipe(e.clientX,e.clientY)});
  var lastY=scrollY,wind=0;
  function draw(t){
    var dt=Math.max(0,Math.min((t-last)/1000,.05));last=t;x.clearRect(0,0,w,h);
    var cols=ai?['#ffffff','#cfe4ff']:look==='genz'?['#5fb4e6','#8fd0f5']:['#5f93c4','#7fabd3'];
    tick+=dt;if(tick>1){tick=0;els=Array.from(document.querySelectorAll(SURF))}
    var list2=surfaces();
    feed+=dt;
    if(feed>.12){feed=0;list2.forEach(function(s){add(s,Math.floor(Math.random()*s.a.length),R(.8,2.2))})}
    var dy=scrollY-lastY;lastY=scrollY;
    var push=Math.max(-520,Math.min(520,dy/Math.max(dt,.016)*.35));
    wind+=(push-wind)*Math.min(1,dt*(dy?9:2.2)); /* quick to react, slow to settle */
    if(Math.abs(dy)>5)list2.forEach(function(s){
      var i=Math.floor(Math.random()*s.a.length);
      if(s.a[i]>3&&puffs.length<70&&Math.random()<.35){
        puffs.push({x:s.x+i*STEP,y:s.y-s.a[i],vx:R(-35,35),vy:(dy>0?1:-1)*R(20,90)-25,l:1,s:R(2,5),g:40,fade:.7});
        s.a[i]*=.7;
      }
    });
    list2.forEach(pile);
    list.forEach(function(q){
      var was=q.y,px=q.x+Math.sin(q.p)*18;
      var lift=Math.min(1,Math.abs(wind)/300);q.y+=((14+q.s*2)*(1-lift*.7)+wind*(.35+q.s/30))*dt;px+=Math.sin(q.p*2.3+q.i)*lift*14;q.a+=wind*dt*.004;q.p+=dt*.8;if(q.cr)q.a+=dt*.3;
      var hit=list2.find(function(s){var i=Math.floor((px-s.x)/STEP);return i>=0&&i<s.a.length&&was<s.y-s.a[i]&&q.y>=s.y-s.a[i]&&Math.random()<.6});
      if(hit)add(hit,Math.floor((px-hit.x)/STEP),q.s*.3);
      if(hit||q.y>h+q.s){q.y=-q.s-R(0,60);q.x=R(0,w)}
      else if(q.y<-q.s-70){q.y=h+q.s;q.x=R(0,w)}
      x.save();x.globalAlpha=q.cr?1:.9;x.translate(px,q.y);x.rotate(q.a);
      x.drawImage(sprite(cols[q.i%cols.length],q.cr),-q.s/2,-q.s/2,q.s,q.s);x.restore();
    });
    puffs=puffs.filter(function(f){
      f.l-=dt*(f.fade||1.4);f.vy+=(f.g||260)*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;
      if(f.l<=0)return false;
      x.globalAlpha=f.l;x.drawImage(sprite(cols[0],false),f.x-f.s,f.y-f.s,f.s*2,f.s*2);x.globalAlpha=1;
      return true;
    });
    requestAnimationFrame(draw);
  }
  addEventListener('resize',size);size();requestAnimationFrame(draw);
}
})();