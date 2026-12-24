{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const G='#3dff2e',P='#ff1f8f',HV='font-family="Helvetica Neue,Helvetica,Arial,sans-serif"';
const n=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let D=window.DATOS,HERR=[];

/* ---------- idioma ---------- */
const TXT={
 es:{sobre:'Sobre mí',formacion:'Formación',intereses:'Intereses',obras:'Obras',herramientas:'Herramientas',contacto:'Contacto',lanza:'Lanzar todas',limpia:'Ordenar',correo:'Correo',arriba:'Arriba',menu:'Menú',cerrar:'Cerrar',rasca:'Rasca aquí',ver:'Verlo sin rascar',copiar:'Copiar correo',copiado:'Copiado',nocopia:'No se pudo copiar',obra:'Obra',proceso:'Proceso manual e ideación',procesoCorto:'Proceso',antes:'Anterior',luego:'Siguiente',tipo:'Tipo',estudios:'Estudios',centro:'Centro',pais:'País',anio:'Año',titulo:'Portfolio de ',otro:'English',corto:'EN',cambia:'Switch to English'},
 en:{sobre:'About me',formacion:'Education',intereses:'Interests',obras:'Work',herramientas:'Tools',contacto:'Contact',lanza:'Throw them all',limpia:'Tidy up',correo:'Email',arriba:'Back to top',menu:'Menu',cerrar:'Close',rasca:'Scratch here',ver:'Show without scratching',copiar:'Copy email',copiado:'Copied',nocopia:'Could not copy',obra:'Work',proceso:'Manual process and ideation',procesoCorto:'Process',antes:'Previous',luego:'Next',tipo:'Type',estudios:'Studies',centro:'School',pais:'Country',anio:'Year',titulo:'Portfolio: ',otro:'Español',corto:'ES',cambia:'Cambiar a español'}};
let L='';try{L=localStorage.getItem('idioma')}catch{}
// se abre en el idioma del navegador: español si está en español (o catalán, gallego, euskera); si no, inglés
if(!TXT[L])L=/^(es|ca|gl|eu)\b/i.test(navigator.language||'')?'es':'en';
const tx=k=>TXT[L][k];
// texto en el idioma elegido; si falta la versión inglesa, sale la española
const de=(o,k)=>L==='en'&&String(o[k+'_en']??'').trim()?o[k+'_en']:o[k]??'';
let copia='ver',repintaCapa=()=>{};

/* ---------- colores ---------- */
const circ=(x,y,q,f,b)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${b?`stroke="${b}" stroke-width="5"`:''}/>`;
const FONDOS=[
 `<rect width="400" height="300" fill="url(#gG)"/>${[190,155,122,92,64,38].map((q,i)=>`<ellipse cx="${250-i*9}" cy="${150+i*5}" rx="${q*1.15}" ry="${q}" fill="url(#${i%2?'gG':'gP'})"/>`).join('')}`,
 `<rect width="400" height="300" fill="#efc2f4"/>${circ(90,80,95,'#ff1f8f','#fff04a')}${circ(300,230,120,'#4dee74','#7dff00')}${circ(205,150,58,'#fff04a','#2be4ff')}${circ(330,60,30,'#e3142f')}${circ(120,250,26,'#fff','#ff2ad4')}`,
 `<rect width="400" height="300" fill="url(#gS)"/>${[0,1,2,3,4,5].map(i=>circ(40+i*66,150+Math.sin(i*1.3)*70,50,i%2?'#3dff2e':'#ff1f8f','#fff')).join('')}`,
 `<rect width="400" height="300" fill="#1fd0ff"/>${[0,1,2,3].map(j=>[0,1,2,3,4].map(i=>circ(i*100,j*100,12+((i*3+j*5)%6)*7,(i+j)%2?'#fff04a':'#ff1f8f')).join('')).join('')}`,
 `<rect width="400" height="300" fill="#ff1f8f"/><g fill="none" stroke-width="22">${['#fff04a','#3dff2e','#fff','#efc2f4','#1fd0ff'].map((c,i)=>`<path d="M-20 ${60+i*48}Q90 ${-60+i*48} 200 ${60+i*48}T420 ${60+i*48}" stroke="${c}"/>`).join('')}</g>`,
 `<rect width="400" height="300" fill="#120812"/>${Array.from({length:46},(_,i)=>`<rect x="${50+i*3.1}" y="${50+i*1.6}" width="${300-i*6.2}" height="${200-i*3.2}" rx="${i*2.4}" fill="none" stroke="${['#ff1f8f','#3dff2e','#1fd0ff','#ffe81a'][i%4]}" stroke-width="1.8" transform="rotate(${i*4} 200 150)"/>`).join('')}`];
const azar=q=>()=>(q=q*16807%2147483647)/2147483647;
// mancha: círculos fundidos con borde de neón
const mancha=(f,b,cs)=>{const c=(w,e)=>cs.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]+w}" ${e}/>`).join('');return`<g class="mancha">${c(9,`fill="${b}" opacity=".16"`)}${c(5,`fill="${b}" opacity=".35"`)}${c(2.5,`fill="${b}"`)}${c(0,`fill="${f}"`)}</g>`};
const TINTAS=[['#ff1f8f','#d400c8'],['#4dee74','#7dff00'],['#efc2f4','#ff2ad4'],['#fff04a','#2be4ff'],['#e3cdf5','#fff04a'],['#e3142f','#ff2a8a']];
const AERO=[['#fff04a','#ff8a1f','#ff1f8f','#fff'],['#1fd0ff','#b8f4ff','#7a3cff','#4dee74'],['#ff1f8f','#ff9ad0','#fff04a','#ff8a1f'],['#3dff2e','#fff04a','#1fd0ff','#fff'],['#c7a8ff','#ff8cc8','#1fd0ff','#fff04a'],['#ff5a1f','#ff1f8f','#c7a8ff','#4dee74']];
let gid=0;
// degradados de aerógrafo con manchas; k elige la combinación
function color(k){const a=azar(k*977+31),c=AERO[k%6],id='a'+gid++;
  const g=c.map((h,i)=>`<radialGradient id="${id}${i}"><stop stop-color="${h}"/><stop offset=".45" stop-color="${h}" stop-opacity=".8"/><stop offset="1" stop-color="${h}" stop-opacity="0"/></radialGradient>`).join('');
  const el=n(7,i=>`<ellipse cx="${a()*500}" cy="${a()*300}" rx="${130+a()*170}" ry="${70+a()*110}" fill="url(#${id}${(i+1)%4})" transform="rotate(${a()*80-40} 250 150)"/>`);
  const m=n(4,i=>{const x=60+a()*380,y=40+a()*220,r=24+a()*34,t=TINTAS[(k+i*2+(a()*2|0))%6];return mancha(t[0],t[1],[[x,y,r],[x+r*(.7+a()*.5),y+r*(a()-.5)*1.6,r*.55],[x-r*.8,y+r*(a()*1.2),r*.35]])});
  return`<defs>${g}</defs><rect width="500" height="300" fill="${c[0]}"/>${el}${m}${n(12,()=>{const t=TINTAS[a()*6|0];return mancha(t[0],t[1],[[a()*500,a()*300,3+a()*7]])})}`}
const lienzo=(h,vb,e='aria-hidden="true"')=>`<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" ${e}>${h}</svg>`;

/* ---------- el nombre: cada letra se estira a su caja ---------- */
const TINTE={r:[P,G],g:[G,P]},FONDO={ancho:{m:[['r',[330,300,120],[430,240,60],[255,380,44]],['g',[30,20,140],[120,110,72],[180,40,34]],['g',[560,470,84],[630,410,50],[490,430,34]],['r',[790,150,110],[880,90,64],[720,200,42]],['g',[850,470,74],[930,430,40]],['r',[1130,330,92],[1080,420,50]],['g',[1060,40,70],[1140,80,40]],['r',[110,470,64],[170,500,36]],['g',[430,60,46]],['g',[300,320,40]],['r',[600,440,28]],['g',[800,150,40]],['r',[1010,520,46]]]},alto:{m:[['g',[20,20,110],[90,90,56]],['r',[330,120,92],[400,60,46]],['g',[540,250,70],[570,330,40]],['r',[70,330,80],[130,400,46]],['g',[240,330,58]],['g',[80,600,84],[150,650,46]],['r',[360,540,90],[430,600,50]],['r',[560,560,64]],['g',[380,680,54]],['g',[330,130,34]]]}};
let letras=[],plano='',ancho=0;
function montaCartel(){const sv=$('#cartel'),k=innerWidth<640?'alto':'ancho';plano=k;const W=k==='alto'?600:1200,H=k==='alto'?Math.round(Math.max(700,Math.min(1120,600*(innerHeight-118)/innerWidth))):600;ancho=innerWidth;sv.setAttribute('viewBox',`0 0 ${W} ${H}`);sv.setAttribute('aria-label',(D.nombre+' '+D.apellido).trim());
  const ap=[...(D.apellido||'')],mitad=Math.ceil(ap.length/2-.5)||0;
  const filas=(k==='alto'&&ap.length>6?[[...D.nombre],ap.slice(0,mitad),ap.slice(mitad)]:[[...D.nombre],ap]).map(f=>f.filter(c=>c.trim())).filter(f=>f.length);
  const med=document.createElement('canvas').getContext('2d');med.font='700 200px "Helvetica Neue",Helvetica,Arial,sans-serif';
  const a=azar(19),q=azar(7),cajas=[],alto=(H-24)/Math.max(1,filas.length);
  filas.forEach((f,r)=>{const g=f.map((c,i)=>{const m=med.measureText(c),w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;return{c,w,h,a:m.actualBoundingBoxLeft,u:m.actualBoundingBoxAscent,p:Math.max(w,50)*(.8+a()*.7)}}),s=g.reduce((t,l)=>t+l.p,0);let x=16;const an=W-32;
    g.forEach((l,i)=>{const w=l.p/s*an,h=Math.min(alto*1.04,alto*(l.h>125?.86:.62)*(.86+a()*.3)),libre=alto-h,y=12+r*alto+libre*(i===0&&r===0?0:.5+.5*Math.sin(i*1.7+r*2+1));cajas.push({...l,b:[x+3,y,w-6,h]});x+=w})});
  sv.innerHTML=FONDO[k].m.map(m=>mancha(...TINTE[m[0]],m.slice(1).map(p=>k==='alto'?[p[0],p[1]*H/720,p[2]*1.12]:p))).join('')+n(k==='alto'?18:40,()=>mancha(...TINTE[q()<.5?'r':'g'],[[q()*W,q()*H,5+q()*11]]))+cajas.map(l=>`<text ${HV} font-weight="700" font-size="200">${esc(l.c)}</text>`).join('');
  letras=[...sv.querySelectorAll('text')].map((el,i)=>({...cajas[i],el,f:0,o:0,v:0}));letras.forEach(estira)}
function estira(l){const [x,y,w,h]=l.b,W=w*(1+l.f*.42),H=h*(1-l.f*.4);l.el.setAttribute('transform',`translate(${x+(w-W)/2} ${y+(h-H)/2}) scale(${W/l.w} ${H/l.h}) translate(${l.a} ${l.u})`)}
let craf=0;const mueve=()=>{let q=false;for(const l of letras){l.v=(l.v+(l.o-l.f)*.12)*.72;l.f+=l.v;if(Math.abs(l.v)>.0005||Math.abs(l.o-l.f)>.002)q=true;estira(l)}craf=q?requestAnimationFrame(mueve):0};
const toca=e=>{if(quieto)return;const s=$('#cartel'),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());letras.forEach((l,i)=>{const [x,y,w,h]=l.b;l.o=Math.max(0,1-Math.hypot(p.x-x-w/2,p.y-y-h/2)/240)*(i%2?-1:1)});if(!craf)mueve()};
$('#cartel').addEventListener('pointermove',toca);$('#cartel').addEventListener('pointerdown',toca);
for(const t of['pointerleave','pointercancel'])$('#cartel').addEventListener(t,()=>{letras.forEach(l=>l.o=0);if(!craf)mueve()});
addEventListener('resize',()=>{if((innerWidth<640?'alto':'ancho')!==plano||plano==='alto'&&innerWidth!==ancho)montaCartel()});
// en el móvil las letras también se deforman al deslizar la página
let ys=scrollY,quita;addEventListener('scroll',()=>{const d=scrollY-ys;ys=scrollY;if(quieto||matchMedia('(hover:hover)').matches||scrollY>innerHeight)return;letras.forEach((l,i)=>l.o=Math.max(-.55,Math.min(.55,d/34))*(i%2?-1:1)*(i%3?1:.6));if(!craf)mueve();clearTimeout(quita);quita=setTimeout(()=>{letras.forEach(l=>l.o=0);if(!craf)mueve()},90)},{passive:true});

/* ---------- herramientas: fichas que rebotan por todas partes y dejan rastro ---------- */
const es=$('#escr'),ex=es.getContext('2d');
let F=[],eW=0,eH=0,eD=1,T=100,eraf=0,mano=null,visto=false,puntero=null;
const MARCA={indesign:'#ff3366',photoshop:'#31a8ff',aftereffects:'#9999ff',illustrator:'#ff9a00',touchdesigner:'#0d0d0d',affinity:'#b6f23c',premierepro:'#9999ff',lightroom:'#31a8ff',figma:'#a259ff',blender:'#ea7600',canva:'#00c4cc',autocad:'#e51050',excel:'#107c41',word:'#2b579a'};
const tinta=h=>h.color||MARCA[h.t.toLowerCase().replace(/[^a-z]/g,'')]||'#fff';
const clara=c=>{const v=parseInt(c.length===4?c.slice(1).replace(/./g,'$&$&'):c.slice(1),16);return(v>>16)*.3+(v>>8&255)*.59+(v&255)*.11>105};
function cargaLogos(){es.setAttribute('aria-label',HERR.map(h=>h.t).join(', '));HERR.forEach(h=>{if(h.img){h.i=new Image();h.i.onload=()=>{sellos();pintaE()};h.i.src=h.img}});eW=0;mideE()}
function sellos(){F.forEach((f,k)=>{f.h=null;const h=HERR[k],c=f.s=document.createElement('canvas');c.width=c.height=T*eD;const x=c.getContext('2d');x.scale(eD,eD);
  if(h.i?.complete&&h.i.naturalWidth){const lar=h.i.naturalWidth/h.i.naturalHeight,ancha=lar>1.25||lar<.8,M=ancha?T*.84:T;if(ancha){x.fillStyle='#fff';x.fillRect(0,0,T,T);x.strokeStyle='#000';x.lineWidth=1;x.strokeRect(.5,.5,T-1,T-1)}const q=Math.min(M/h.i.naturalWidth,M/h.i.naturalHeight),w=h.i.naturalWidth*q,v=h.i.naturalHeight*q;x.drawImage(h.i,(T-w)/2,(T-v)/2,w,v);return}
  const fondo=tinta(h);x.fillStyle=fondo;x.fillRect(0,0,T,T);x.strokeStyle=clara(fondo)?'#000':'#fff';x.lineWidth=1;x.strokeRect(.5,.5,T-1,T-1);
  const p=h.t.split(' ');let z=T*.24;x.font=`700 ${z}px "Helvetica Neue",Helvetica,Arial`;const m=Math.max(...p.map(q=>x.measureText(q).width));z*=Math.min(1,T*.86/m);x.font=`700 ${z}px "Helvetica Neue",Helvetica,Arial`;x.fillStyle=clara(fondo)?'#000':'#fff';x.textAlign='center';x.textBaseline='middle';p.forEach((q,i)=>x.fillText(q,T/2,T/2+(i-(p.length-1)/2)*z*1.05))})}
const casa=()=>{const n=HERR.length,col=Math.min(n||1,eW<700?4:n<9?n:Math.ceil(n/2)),hu=(eW-32-T*col)/Math.max(1,col-1);return HERR.map((_,i)=>({x:16+(i%col)*(T+hu),y:10+Math.floor(i/col)*(T+16)}))};
function mideE(){const w=es.clientWidth,h=es.clientHeight;if(!w||w===eW&&h===eH)return;eW=w;eH=h;eD=Math.min(devicePixelRatio||1,2);es.width=w*eD;es.height=h*eD;
  const n=HERR.length,col=Math.min(n||1,w<700?4:n<9?n:Math.ceil(n/2));T=Math.min(150,(w-32-(col-1)*14)/col);F=casa().map(p=>({...p,vx:0,vy:0,cola:[],e:0,meta:null}));mano=null;sellos();if(visto&&!quieto)lanza();pintaE()}
// huella: la ficha con un filo blanco, para que se distinga cada copia
function huella(f){if(f.h)return f.h;const m=2*eD,c=f.h=document.createElement('canvas'),b=document.createElement('canvas');c.width=c.height=f.s.width+m*2;b.width=b.height=f.s.width;
  const y=b.getContext('2d');y.drawImage(f.s,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#fff';y.fillRect(0,0,b.width,b.height);
  const x=c.getContext('2d');for(let i=0;i<16;i++)x.drawImage(b,m+Math.cos(i*Math.PI/8)*m,m+Math.sin(i*Math.PI/8)*m);x.drawImage(f.s,m,m);return c}
const PASO=()=>T*.15,LARGO=26;
// cola: las últimas copias que ha dejado cada ficha
function cola(f){const p=PASO();f.u??=[f.x,f.y];for(let l;(l=Math.hypot(f.x-f.u[0],f.y-f.u[1]))>=p;){f.cola.push([f.u[0],f.u[1]]);f.u=[f.u[0]+(f.x-f.u[0])*p/l,f.u[1]+(f.y-f.u[1])*p/l]}while(f.cola.length>LARGO)f.cola.shift()}
function pintaE(){ex.clearRect(0,0,es.width,es.height);const d=(c,x,y,m)=>ex.drawImage(c,Math.round((x-m)*eD),Math.round((y-m)*eD));
  for(const f of F)if(f.cola.length){const h=huella(f);for(const [x,y] of f.cola)d(h,x,y,2)}for(const f of F)if(f.s)f.cola.length?d(huella(f),f.x,f.y,2):d(f.s,f.x,f.y,0)}
function pasoE(){let vivo=!!mano;const BX=eW-T,BY=eH-T;
  F.forEach((f,k)=>{
    if(f.e>0){f.e--;vivo=true;return}
    if(mano?.k===k){f.vx=(mano.x-f.x)*.45;f.vy=(mano.y-f.y)*.45;f.x+=f.vx;f.y+=f.vy}
    else if(f.meta){f.x+=(f.meta.x-f.x)*.16;f.y+=(f.meta.y-f.y)*.16;f.vx=f.vy=0;if(Math.hypot(f.meta.x-f.x,f.meta.y-f.y)<.4){f.x=f.meta.x;f.y=f.meta.y;f.quieta=true}else vivo=true}
    else if(!f.quieta){if(f.libre>0)f.libre--;f.vy+=.5;f.vx*=.998;
      if(puntero&&!mano){const dx=f.x+T/2-puntero.x,dy=f.y+T/2-puntero.y,l=Math.hypot(dx,dy)||1;if(l<T*.8){f.vx+=dx/l*1.8;f.vy+=dy/l*1.8}}
      f.x+=f.vx;f.y+=f.vy;
      if(f.y>BY){f.y=BY;f.vy=f.vy<1.6?0:-f.vy*.8;f.vx*=.985}
      if(f.y<0&&f.vy<0){f.y=0;f.vy*=-.8}}
    if(!f.meta){if(f.x<0){f.x=0;f.vx=Math.abs(f.vx)*.92}if(f.x>BX){f.x=BX;f.vx=-Math.abs(f.vx)*.92}}
    cola(f)});
  // choques entre fichas
  for(let r=0;r<3;r++)for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){const a=F[i],b=F[j];if(a.meta||b.meta||a.e>0||b.e>0||a.libre>0||b.libre>0)continue;const dx=b.x-a.x,dy=b.y-a.y,ox=T-Math.abs(dx),oy=T-Math.abs(dy);if(ox<=0||oy<=0)continue;
    const h=ox<oy,s=Math.sign(h?dx:dy)||1,v=h?'vx':'vy',c=h?'x':'y',o=Math.min(ox,oy),ma=mano?.k===i?0:mano?.k===j?1:.5;a[c]-=s*o*ma;b[c]+=s*o*(1-ma);
    a.x=Math.max(0,Math.min(BX,a.x));b.x=Math.max(0,Math.min(BX,b.x));a.y=Math.min(BY,a.y);b.y=Math.min(BY,b.y);
    const q=(b[v]-a[v])*s;if(q<0){const g=q<-1.2?.9:.5,m=(b[v]-a[v])*g;a[v]+=m;b[v]-=m;if(q<-1.2&&(a.quieta||b.quieta))F.forEach(f=>{f.quieta=false;f.q=0})}}
  // al pararse, la cola se recoge
  F.forEach((f,k)=>{if(f.e>0||mano?.k===k)return;const m=Math.abs(f.vx)+Math.abs(f.vy)+Math.hypot(f.x-(f.ax??f.x),f.y-(f.ay??f.y));f.ax=f.x;f.ay=f.y;f.q=m<1.7?(f.q||0)+1:0;if(!f.meta)f.quieta=f.q>45;if(!f.quieta)vivo=true;if((f.q>12||f.meta)&&f.cola.length){f.cola.shift();vivo=true}if(!f.cola.length&&f.quieta)f.u=[f.x,f.y]});
  pintaE();return vivo}
const tickE=()=>{eraf=pasoE()?requestAnimationFrame(tickE):0};
const despierta=()=>{F.forEach(f=>{f.quieta=false;f.q=0});if(!eraf&&!quieto)eraf=requestAnimationFrame(tickE)};
const az=(a,b)=>a+Math.random()*(b-a);
function lanza(){if(quieto)return;const fu=Math.sqrt(eH*.5*2*.5);F.forEach((f,k)=>{const s=k%2?-1:1;f.meta=null;f.vx=(f.x+T/2<eW*.3?1:f.x+T/2>eW*.7?-1:s)*az(eW/130+2,eW/62+5);f.vy=-az(fu*.3,fu*1.05);f.e=(k*5)%F.length*7;f.libre=110});despierta()}
function ordena(){const c=casa();F.forEach((f,k)=>{f.e=0;if(quieto){f.x=c[k].x;f.y=c[k].y}else f.meta=c[k]});if(quieto)pintaE();else despierta()}
$('#lanza').onclick=lanza;$('#limpia').onclick=ordena;
const roE=new ResizeObserver(mideE);roE.observe(es);
const ioE=new IntersectionObserver(e=>{if(e[0].isIntersecting&&!visto&&eW){visto=true;setTimeout(lanza,350)}},{threshold:.35});ioE.observe(es);
const cual=(x,y)=>{for(let k=F.length-1;k>=0;k--){const f=F[k];if(x>f.x&&x<f.x+T&&y>f.y&&y<f.y+T)return k}return-1};
// con el dedo: si tocas una ficha la arrastras, si tocas el fondo la página se desliza
es.addEventListener('touchstart',e=>{const b=es.getBoundingClientRect(),t=e.touches[0];if(cual(t.clientX-b.left,t.clientY-b.top)>=0)e.preventDefault()},{passive:false});
es.onpointerdown=e=>{const x=e.offsetX,y=e.offsetY,k=cual(x,y);if(k<0)return;es.setPointerCapture(e.pointerId);const f=F[k];f.meta=null;f.e=0;f.libre=0;mano={k,ox:x-f.x,oy:y-f.y,x:f.x,y:f.y,ix:x,iy:y,t:performance.now()};despierta()};
es.onpointermove=e=>{const x=e.offsetX,y=e.offsetY;if(mano){mano.x=x-mano.ox;mano.y=Math.min(eH-T,y-mano.oy);if(quieto){const f=F[mano.k];f.x=mano.x;f.y=mano.y;pintaE()}return}
  if(e.pointerType==='mouse'){puntero={x,y};if(F.some(f=>!f.meta&&Math.hypot(f.x+T/2-x,f.y+T/2-y)<T*.8))despierta()}};
es.onpointerleave=()=>puntero=null;
// un toque la hace saltar; si la arrastras y sueltas, sale con esa fuerza
es.onpointerup=es.onpointercancel=e=>{if(!mano)return;const f=F[mano.k],toque=Math.hypot(e.offsetX-mano.ix,e.offsetY-mano.iy)<6&&performance.now()-mano.t<350;mano=null;puntero=null;
  if(toque){f.vx=az(5,13)*(e.offsetX-f.x>T/2?-1:1);f.vy=-az(13,19)}else{const l=Math.hypot(f.vx,f.vy),q=l>30?30/l:1;f.vx*=q;f.vy*=q}despierta()};
// al deslizar la página pegan un bote
let yp=scrollY;addEventListener('scroll',()=>{const d=scrollY-yp;yp=scrollY;if(quieto||!visto||mano||Math.abs(d)<14)return;const b=es.getBoundingClientRect();if(b.top>innerHeight||b.bottom<0)return;let q=false;F.forEach(f=>{if(!f.meta&&f.quieta){f.vy=-Math.min(11,Math.abs(d)*.16+3);f.vx=az(-5,5);q=true}});if(q)despierta()},{passive:true});

/* ---------- menú del móvil ---------- */
const menu=v=>{document.documentElement.classList.toggle('menu',v);$('#abre').textContent=tx(v?'cerrar':'menu');$('#abre').setAttribute('aria-expanded',v)};
$('#abre').onclick=()=>menu(!document.documentElement.classList.contains('menu'));
$('#menu').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});$('#marca').addEventListener('click',()=>menu(false));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});addEventListener('resize',()=>{if(innerWidth>760)menu(false)});

/* ---------- obras: filas que se deslizan en sentidos contrarios, y debajo el proceso ---------- */
const visor=$('#visor');let vista=0,lista='obras',filas=[],fraf=0,ultimo=0;
const nombre=(i,l=lista)=>de(D[l][i],'t')||`${tx(l==='obras'?'obra':'procesoCorto')} ${i+1}`;
const pieza=(i,copia,l)=>{const o=D[l][i],a=o.ancho&&o.alto?` style="aspect-ratio:${o.ancho}/${o.alto}"`:'';return`<button class="pieza" data-o="${i}" data-l="${l}"${a}${copia?' aria-hidden="true" tabindex="-1"':''}>${o.video?`<video src="${esc(o.video)}" poster="${esc(o.mini||o.img)}" muted loop playsinline preload="metadata"></video>`:o.img?`<img src="${esc(o.mini||o.img)}" alt="" draggable="false">`:lienzo(FONDOS[i%6],'0 0 400 300')}</button>`};
function nombraObras(){$$('.pieza:not([aria-hidden])').forEach(b=>b.setAttribute('aria-label',nombre(+b.dataset.o,b.dataset.l)))}
function monta(l,caja,dos){const idx=(D[l]||[]).map((_,i)=>i),g=!idx.length?[]:!dos||idx.length<4?[idx]:[idx.filter(i=>i%2===0),idx.filter(i=>i%2)];
  caja.innerHTML=g.map(f=>{const uno=c=>`<div class="tanda">${f.map(i=>pieza(i,c,l)).join('')}</div>`;return`<div class="carril"><div class="pista">${uno(false)}${quieto?'':uno(true).repeat(f.length<4?5:3)}</div></div>`}).join('')}
function montaFilas(){monta('obras',$('#lista'),true);monta('proceso',$('#lproceso'),false);$('#proceso').hidden=!D.proceso?.length;
  filas=$$('.carril').map((el,k)=>({el,pista:el.firstChild,x:0,v:0,dir:k?-1:1,ancho:0,pausa:false,mano:null}));filas.forEach(prepara);nombraObras();if(!fraf&&!quieto)fraf=requestAnimationFrame(rueda)}
let seVen=false;
function videos(){$$('.pieza video').forEach(v=>{v.muted=true;if(seVen&&!visor.open&&!quieto)v.play().catch(()=>{});else v.pause()})}
const pon=f=>{if(f.ancho){f.x=((f.x%f.ancho)+f.ancho)%f.ancho;f.pista.style.transform=`translate3d(${-f.x}px,0,0)`}};
function rueda(t){const dt=Math.min(50,t-ultimo)/16.7;ultimo=t;fraf=seVen&&!visor.open?requestAnimationFrame(rueda):0;
  for(const f of filas){f.ancho=f.pista.firstChild.offsetWidth;if(f.mano?.mueve)continue;const base=f.pausa||f.mano?0:f.dir*(innerWidth<=760?.75:1.05);f.v+=(base-f.v)*(1-Math.pow(.94,dt));f.x+=f.v*dt;pon(f)}}
const arranca=()=>{if(!fraf&&seVen&&!quieto&&!visor.open){ultimo=performance.now();fraf=requestAnimationFrame(rueda)}};
function prepara(f){const el=f.el;if(quieto)return;
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')f.pausa=true});el.addEventListener('pointerleave',()=>f.pausa=false);
  el.addEventListener('pointerdown',e=>{if(e.button)return;f.mano={x0:e.clientX,y0:e.clientY,x:e.clientX,t:e.timeStamp,v:0,mueve:false};f.salta=false});
  el.addEventListener('pointermove',e=>{const m=f.mano;if(!m)return;if(!m.mueve){if(Math.abs(e.clientX-m.x0)<7)return;m.mueve=true;f.salta=true;m.x=e.clientX;m.t=e.timeStamp;el.setPointerCapture(e.pointerId);el.classList.add('coge')}
    const d=m.x-e.clientX,dt=Math.max(1,e.timeStamp-m.t);m.v=m.v*.6+d/dt*16.7*.4;m.x=e.clientX;m.t=e.timeStamp;f.x+=d;pon(f)});
  const fin=e=>{const m=f.mano;if(!m)return;f.mano=null;el.classList.remove('coge');if(m.mueve&&e.timeStamp-m.t<90)f.v=Math.max(-45,Math.min(45,m.v))};
  for(const t of['pointerup','pointercancel'])el.addEventListener(t,fin);
  el.addEventListener('dragstart',e=>e.preventDefault());
  el.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();f.x+=e.deltaX;pon(f)}},{passive:false});
  // con el teclado, la obra enfocada se trae a la vista
  el.addEventListener('focusin',e=>{const b=e.target.closest('.pieza');if(!b||!b.matches(':focus-visible'))return;f.pausa=true;el.scrollLeft=0;f.x=b.offsetLeft-16;f.v=0;pon(f)});el.addEventListener('focusout',()=>f.pausa=false);
  el.addEventListener('scroll',()=>el.scrollLeft=0)}
for(const caja of[$('#lista'),$('#lproceso')])caja.addEventListener('click',e=>{const b=e.target.closest('.pieza');if(!b)return;const f=filas.find(f=>f.el.contains(b));if(f?.salta&&e.detail){f.salta=false;return}muestra(+b.dataset.o,b.dataset.l)});
const enVista=new Set(),ioF=new IntersectionObserver(e=>{for(const x of e)x.isIntersecting?enVista.add(x.target):enVista.delete(x.target);seVen=enVista.size>0;videos();arranca()},{rootMargin:'120px'});ioF.observe($('#lista'));ioF.observe($('#lproceso'));
// visor: la obra entera, con su título y su descripción
function muestra(i,l=lista){lista=l;const n=D[l].length;vista=(i+n)%n;const o=D[l][vista],m=$('#marco');m.innerHTML=o.video?`<video src="${esc(o.video)}" poster="${esc(o.img)}" controls autoplay muted loop playsinline></video>`:o.img?`<img src="${esc(o.img)}" alt="${esc(nombre(vista))}">`:lienzo(FONDOS[vista%6],'0 0 400 300');
  $('#vt').textContent=de(o,'t');$('#vd').textContent=de(o,'d');$('#pie').hidden=!de(o,'t')&&!de(o,'d');$('#vn').textContent=`${vista+1} / ${n}`;$('#vx').textContent=tx('cerrar');$('#va').textContent=tx('antes');$('#vs').textContent=tx('luego');visor.setAttribute('aria-label',nombre(vista));
  if(!visor.open){visor.showModal();document.documentElement.classList.add('viendo');videos()}}
$('#vx').onclick=()=>visor.close();$('#va').onclick=()=>muestra(vista-1);$('#vs').onclick=()=>muestra(vista+1);
visor.addEventListener('close',()=>{$('#marco').textContent='';document.documentElement.classList.remove('viendo');videos();arranca()});
visor.addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowRight')muestra(vista+1);if(e.key==='ArrowLeft')muestra(vista-1)});
{let q=null;const m=$('#marco');m.addEventListener('click',e=>{if(e.target===m)visor.close()});m.addEventListener('touchstart',e=>{q=e.touches.length===1&&e.target.tagName!=='VIDEO'?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});m.addEventListener('touchend',e=>{if(!q)return;const d=e.changedTouches[0].clientX-q[0],v=e.changedTouches[0].clientY-q[1];if(Math.abs(d)>50&&Math.abs(d)>Math.abs(v)*1.4)muestra(vista+(d<0?1:-1));q=null})}

/* ---------- textos y secciones ---------- */
function pinta(soloTexto){
  const pan=$$('#inter button').findIndex(p=>p.getAttribute('aria-expanded')==='true');
  document.documentElement.lang=L;$$('[data-i]').forEach(e=>e.textContent=tx(e.dataset.i));
  const movil=innerWidth<=760;$('#idioma').textContent=tx(movil?'corto':'otro');$('#idioma').setAttribute('aria-label',tx('cambia'));$('#idioma').lang=L==='es'?'en':'es';
  $('#abre').textContent=tx(document.documentElement.classList.contains('menu')?'cerrar':'menu');$('#copia').textContent=tx(copia);$('#formacion').setAttribute('aria-label',tx('formacion'));
  const todo=(D.nombre+' '+D.apellido).trim();document.title=tx('titulo')+D.nombre;$('#marca').textContent=todo;$('#copy').textContent=`© ${new Date().getFullYear()} ${todo}`;
  $$('[data-t]').forEach(e=>{const i=e.dataset.t,en=D.textos_en?.[i];e.textContent=(L==='en'&&en?.trim()?en:D.textos[i])||''});
  $('#mail').textContent=D.correo;$('#mail').href='mailto:'+D.correo;
  const u=String(D.instagram||'').trim().replace(/^@/,'');$('#insta').closest('.dato').style.display=u?'':'none';$('#insta').textContent='@'+u;if(u&&u!=='tu_usuario')$('#insta').href='https://www.instagram.com/'+encodeURIComponent(u)+'/';else $('#insta').removeAttribute('href');
  $('#formacion').innerHTML=D.estudios.map((s,i)=>`<div class="ficha"><div>${i+1}</div>${['tipo','estudios','centro','pais','anio'].map(k=>`<div${k==='estudios'||k==='centro'?' class="d"':''}><small>${tx(k)}</small>${esc(de(s,k))}</div>`).join('')}</div>`).join('');
  $('#inter').innerHTML=D.intereses.map((o,i)=>`<button aria-expanded="${i===(pan<0?0:pan)}">${lienzo(color(i),'0 0 500 300')}<span>${esc(de(o,'t'))}${de(o,'d')?`<small>${esc(de(o,'d'))}</small>`:''}</span></button>`).join('');
  if(soloTexto){nombraObras();if(visor.open)muestra(vista);repintaCapa();return}
  HERR=D.programas.map(p=>({...p}));montaCartel();cargaLogos();montaFilas()}
$('#idioma').onclick=()=>{L=L==='es'?'en':'es';try{localStorage.setItem('idioma',L)}catch{}pinta(true)};
matchMedia('(max-width:760px)').addEventListener('change',()=>pinta(true));
const abre=b=>$$('#inter button').forEach(p=>p.setAttribute('aria-expanded',p===b));
$('#inter').addEventListener('click',e=>{const b=e.target.closest('button');if(b)abre(b)});
$('#inter').addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b&&e.pointerType==='mouse'&&b.getAttribute('aria-expanded')==='false')abre(b)});

/* ---------- correo: se rasca con una moneda ---------- */
{const caja=$('#tarj'),mon=$('#moneda'),bt=$('#copia'),cv=document.createElement('canvas'),x=cv.getContext('2d');cv.setAttribute('aria-hidden','true');caja.append(cv);
let W=0,H=0,ant=null,listo=false;const visto=new Set(),NX=40,NY=6;
const capa=()=>{W=cv.clientWidth;H=cv.clientHeight;if(!W||listo)return;const d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);visto.clear();
  const g=x.createLinearGradient(0,0,W,0);[[0,'#ff1f8f'],[.3,'#ff8cc8'],[.55,'#3dff2e'],[.8,'#a6ff9e'],[1,'#ff1f8f']].forEach(c=>g.addColorStop(...c));x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='#000';x.font=`700 ${H*.62}px "Helvetica Neue",Helvetica,Arial,sans-serif`;x.textBaseline='middle';x.fillText(tx('rasca'),H*.2,H*.54,W-H*.4)};
repintaCapa=capa;const ve=()=>{if(listo)return;listo=true;cv.remove();mon.classList.remove('on');$('#mail').removeAttribute('tabindex');copia='copiar';bt.textContent=tx(copia)};
const raya=(a,b)=>{const r=Math.max(20,H*.24),dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,nx=-dy/l*.8+.35,ny=dx/l*.8+.35;x.save();x.globalCompositeOperation='destination-out';x.lineCap='square';
  for(let k=0;k<9;k++){const o=(k/8-.5)*2*r*(.88+Math.random()*.2);x.lineWidth=r*(.2+Math.random()*.14);x.beginPath();x.moveTo(a.x+nx*o,a.y+ny*o);x.lineTo(b.x+nx*o+.01,b.y+ny*o);x.stroke()}x.restore();
  const L=Math.ceil(l/(r*.6));for(let k=0;k<=L;k++){const px=a.x+dx*k/L,py=a.y+dy*k/L;for(let i=0;i<NX*NY;i++)if(((i%NX+.5)*W/NX-px)**2+((Math.floor(i/NX)+.5)*H/NY-py)**2<r*r)visto.add(i)}
  if(visto.size>NX*NY*.6)ve()};
const lleva=e=>{mon.style.transform=`translate(${e.clientX}px,${e.clientY}px) rotate(${(e.clientX-e.clientY)*.12}deg)`;mon.classList.add('on')},pt=e=>({x:e.offsetX,y:e.offsetY});
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);ant=pt(e);lleva(e);raya(ant,ant)};
cv.onpointermove=e=>{if(e.pointerType==='mouse'||ant)lleva(e);if(ant){const p=pt(e);raya(ant,p);ant=p}};
cv.onpointerup=cv.onpointercancel=e=>{ant=null;if(e.pointerType!=='mouse')mon.classList.remove('on')};cv.onpointerleave=()=>mon.classList.remove('on');
const ro=new ResizeObserver(capa);ro.observe(cv);
bt.onclick=async()=>{if(!listo)return ve();try{await navigator.clipboard.writeText(D.correo);copia='copiado'}catch{copia='nocopia'}bt.textContent=tx(copia)}}
$('#sobre-mi').addEventListener('pointermove',e=>{if(!quieto)$$('.sol').forEach(s=>s.style.transform=`translate(${(e.clientX/innerWidth-.5)*s.dataset.f}px,${(e.clientY/innerHeight-.5)*s.dataset.f}px)`)});
// vista previa en vivo desde editar.html, solo en tu ordenador
if(parent!==window&&location.protocol==='file:')addEventListener('message',e=>{if(e.source===parent&&e.data?.datos){D=e.data.datos;if(TXT[e.data.idioma])L=e.data.idioma;const y=scrollY;pinta();const v=/^(obras|proceso)-(\d+)$/.exec(e.data.ver||'');if(v&&D[v[1]]?.[v[2]-1])muestra(v[2]-1,v[1]);else if(visor.open)visor.close();scrollTo({top:y,behavior:'instant'});repintaCapa()}});
pinta();
}
