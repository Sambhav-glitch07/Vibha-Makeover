/* Vibha Makeover: theme switcher (Classic / Gen Z) */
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

/* tiny painters: your sprite paints the screen, the theme changes underneath */
var painting=false,sheet=new Image();
sheet.src='data:image/png;base64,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';
function paintShow(apply){
  if(painting)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!sheet.complete){apply();return}
  painting=true;
  var c=document.createElement('canvas'),x=c.getContext('2d'),w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,2);
  c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:2000';
  c.width=w*d;c.height=h*d;x.scale(d,d);document.body.appendChild(c);
  var INK='#1e1f2f',band=h/3,size=Math.min(144,band*.7),start=null,last=0,done=false,dots=[];
  function R(a,b){return a+Math.random()*(b-a)}
  var rows=['#ffc800','#ff5a3c','#b8e0d8'].map(function(col,i){return{
    col:col,dark:['#e5a800','#d93a1c','#86c4b7'][i],y:i*band,right:i%2===0,
    hair:Array.from({length:46},function(){return{y:R(0,band),x:R(-60,60),len:R(40,190),t:R(1,3.5),light:Math.random()<.5}}),
    drips:Array.from({length:7},function(){return{x:R(.05,.95)*w,max:R(14,58),t:R(3,6.5),at:null}})
  }});
  function circle(px,py,r,f){x.fillStyle=f;x.beginPath();x.arc(px,py,r,0,6.3);x.fill()}
  function line(a,b,cc,dd,col,t){x.strokeStyle=col;x.lineWidth=t;x.beginPath();x.moveTo(a,b);x.lineTo(cc,dd);x.stroke()}
  function box(px,py,bw,bh,r,f){x.fillStyle=f;x.beginPath();x.moveTo(px+r,py);x.arcTo(px+bw,py,px+bw,py+bh,r);x.arcTo(px+bw,py+bh,px,py+bh,r);x.arcTo(px,py+bh,px,py,r);x.arcTo(px,py,px+bw,py,r);x.fill();x.strokeStyle=INK;x.lineWidth=2;x.stroke()}
  function bucket(px,py,col){
    x.strokeStyle=INK;x.lineWidth=2;x.beginPath();x.arc(px+15,py,15,Math.PI,0);x.stroke();
    box(px,py,30,28,4,'#cfd6de');box(px+2,py+8,26,11,2,col);box(px-2,py-4,34,8,4,col);
    line(px+6,py+3,px+6,py+14,col,4);circle(px+6,py+15,3,col);circle(px+38,py+28,5,col);circle(px+47,py+30,2.5,col);
  }
  function roller(rx,ry,hx,hy,r,spin){
    line(hx,hy,rx-(r.right?24:-24),ry+30,INK,9);line(hx,hy,rx-(r.right?24:-24),ry+30,'#c98a4b',5);
    x.lineJoin='round';x.strokeStyle='#8a94a3';x.lineWidth=4;x.beginPath();
    x.moveTo(rx-(r.right?24:-24),ry+30);x.lineTo(rx-(r.right?18:-18),ry);x.lineTo(rx,ry);x.stroke();
    box(rx-11,ry-32,22,64,9,r.col);
    x.fillStyle=r.dark;x.fillRect(r.right?rx-9:rx+3,ry-28,6,56);
    x.fillStyle='#ffffff99';x.fillRect(r.right?rx+4:rx-7,ry-24,3,44);
    for(var j=0;j<6;j++)circle(rx-6+(j*5)%13,ry-26+((j*11+spin)%52),1.4,'#ffffffaa');
  }
  function frame(t){
    if(start===null)start=last=t;
    var e=(t-start)/1000,dt=Math.min((t-last)/1000,.05);last=t;
    var fade=Math.max(0,Math.min(1,(e-2.9)/.7)),out=1-Math.max(0,Math.min(1,(e-3.35)/.45));
    x.clearRect(0,0,w,h);x.imageSmoothingEnabled=false;x.lineCap='round';
    rows.forEach(function(r,i){
      var k=Math.max(0,Math.min(1,(e-i*.2)/1.9)),ease=k*k*(3-2*k),dir=r.right?1:-1;
      var tip=ease*(w+size*2)-size,px=r.right?tip:w-tip,y=r.y,walking=k<1;
      x.globalAlpha=1-fade;
      x.save();x.beginPath();x.moveTo(r.right?0:w,y-3);
      for(var j=0;j<=24;j++)x.lineTo(px+dir*((j%2?20:2)+Math.sin(j*2.3+i)*7),y+band*j/24+(j===24?3:0));
      x.lineTo(r.right?0:w,y+band+3);x.closePath();x.fillStyle=r.col;x.fill();x.clip();
      r.hair.forEach(function(q){var hx=((q.y*37+q.x*11)%w+w)%w;
        line(hx,y+q.y,hx+q.len,y+q.y+2,q.light?'#ffffff44':r.dark+'77',q.t)});
      var g=x.createLinearGradient(px,0,px-dir*90,0);g.addColorStop(0,'#ffffff77');g.addColorStop(1,'#ffffff00');
      if(walking){x.fillStyle=g;x.fillRect(Math.min(px,px-dir*90),y,90,band)}
      x.restore();
      r.drips.forEach(function(q){
        if(q.at===null&&(r.right?px>q.x:px<q.x))q.at=e;
        if(q.at===null||i===2)return;
        var len=q.max*(1-Math.exp(-(e-q.at)*2.2));
        line(q.x,y+band,q.x,y+band+len,r.col,q.t);circle(q.x,y+band+len,q.t*.75,r.col);circle(q.x-1,y+band+len-1,1.3,'#ffffffaa');
      });
      bucket(r.right?14:w-60,y+band-40,r.col);
      for(var f=20;f<(r.right?px-size:w-px-size);f+=34){
        var fx=r.right?f:w-f,fy=y+band*.5+size*.45+(f/34%2<1?-5:5);
        x.fillStyle=r.dark;x.beginPath();x.ellipse(fx,fy,7,4,0,0,6.3);x.fill();circle(fx+dir*9,fy,2.2,r.dark);
      }
      x.globalAlpha=out;
      var hop=Math.abs(Math.sin(e*(walking?13:9)+i))*(walking?7:20);
      var sx=walking?px-(r.right?size*.95:size*.05):w*(.5+(i-1)*.27)-size/2,sy=y+band/2-size/2-hop;
      x.fillStyle='#1e1f2f33';x.beginPath();x.ellipse(sx+size/2,y+band/2+size*.46,size*.25-hop/4,5,0,0,6.3);x.fill();
      x.drawImage(sheet,48*(walking?(r.right?2:5):7),0,48,48,sx,sy,size,size);
      circle(sx+size*.6,sy+size*.6,3,r.col);circle(sx+size*.42,sy+size*.74,2,rows[(i+1)%3].col);
      if(walking){
        var swing=Math.sin(e*11+i),rx=px+dir*4,ry=y+band/2+swing*(band/2-34);
        roller(rx,ry,sx+size*(r.right?.66:.34),sy+size*.66,r,Math.floor(e*160));
        if(k>0&&Math.random()<.5)dots.push({x:rx+dir*10,y:ry+R(-30,30),vx:dir*R(20,170),vy:R(-160,40),s:R(1.5,4.5),col:r.col,l:1});
      }
    });
    dots=dots.filter(function(q){
      q.l-=dt*.9;if(q.l<=0)return false;
      q.vy+=420*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;x.globalAlpha=Math.min(1,q.l*2)*out;
      circle(q.x,q.y,q.s,q.col);circle(q.x-q.s*.3,q.y-q.s*.3,q.s*.3,'#ffffffaa');return true;
    });
    if(e>2.25){
      x.globalAlpha=out;
      box(w/2-78,h/2-band/2-size*.55-28,156,40,20,'#fff');
      x.fillStyle=INK;x.textAlign='center';x.textBaseline='middle';x.font="800 17px 'Bricolage Grotesque',sans-serif";
      x.fillText('fresh paint! ✦',w/2,h/2-band/2-size*.55-7);
      for(var n=0;n<18;n++){var a=(e*2.4+n*.37)%1,sx2=(n*97)%w,sy2=(n*173)%h,sr=Math.sin(a*Math.PI)*9;
        line(sx2-sr,sy2,sx2+sr,sy2,'#fff',2.5);line(sx2,sy2-sr,sx2,sy2+sr,'#fff',2.5)}
    }
    x.globalAlpha=1;
    if(!done&&e>2.45){done=true;apply()}
    if(e<3.8)requestAnimationFrame(frame);else{c.remove();painting=false}
  }
  requestAnimationFrame(frame);
}
document.addEventListener('DOMContentLoaded',function(){
  setBar();
  var ai=/beautyai/.test(location.pathname)||!!document.querySelector('.msg');
  if(ai)root.classList.add('look-ai');
  var box=document.createElement('div');box.className='look-btn';box.setAttribute('role','group');box.setAttribute('aria-label','Website theme');
  [['classic','Classic'],['genz','Gen Z']].forEach(function(t){
    var b=document.createElement('button');b.type='button';b.textContent=t[1];b.dataset.v=t[0];
    b.setAttribute('aria-pressed',t[0]===look);
    b.onclick=function(){if(painting||t[0]===look)return;var go=function(){look=root.dataset.look=t[0];setBar();try{localStorage.setItem(KEY,look)}catch(e){}
      box.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.v===look)})};if(t[0]==='genz')paintShow(go);else go()};
    box.appendChild(b);
  });
  document.body.appendChild(box);
  var strip=document.querySelector('.trust-strip');
  if(strip){var tk=document.createElement('div');tk.className='gz-ticker';tk.setAttribute('aria-hidden','true');
    var line=document.createElement('div');line.textContent='Bridal glam ✦ Soft glow ✦ Party looks ✦ Hair goals ✦ '.repeat(8);
    tk.appendChild(line);strip.after(tk)}
});

})();