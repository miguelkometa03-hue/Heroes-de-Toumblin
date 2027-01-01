/* MOTOR — convierte el texto y la dirección en planos, los dibuja, los anima y exporta MP4. */
(function(){
const D=window.DIB,M={};window.MOTOR=M;
const W=1600,H=900,pad=n=>String(n).padStart(2,'0');
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const suave=x=>x<0?0:x>1?1:x*x*(3-2*x);
const limpio=t=>t.replace(/\*+/g,'').replace(/^\s*[—.]\s*/,'').replace(/\s+/g,' ').trim();M.limpio=limpio;

/* ---------- dirección ---------- */
const MENCION={jefearmado:/[Ee]l jefe/,muelle1:/hombres armados/,portero:/portero/,
mujergema:/[Ll]a mujer (estaba|levantó|con el pecho)/,narizrota:/nariz rota|[Ee]l hombre de la nariz/,mujerceja:/cicatriz en la ceja|mujer de la cicatriz|La mujer (lo|gritó|dio)/,barrendero:/barrendero|chaleco reflectivo barría/,trajegris:/más alto|traje gris/,trajegris2:/El otro/,esquina:/El hombre|chaqueta negra/,ramiroc:/Ramiro|conductor/,vecinosp:/vecino/i,
kevin:/\bKevin\b|soldado más joven/,sargento:/[Ss]argento/,comandante:/[Cc]omandante/,teniente:/[Tt]eniente/,coronel:/[Cc]oronel/,asistente:/asistente/i,
tronly:/\bTronly\b/,mujerinq:/La mujer (abrió|la miró|se quedó)|una mujer con un niño/,tendera:/señora de la tienda/,mujerchaleco:/mujer del chaleco|mujer con el pelo|La mujer caminó|La mujer le puso/,rapado:/rapado/i,gorra:/de la gorra|[Ee]l muchacho de la gorra|Y el tercero/,
chucho:/Chucho/,abrigo:/abrigo gris|La mujer (no|sacó|dejó|se acercó|abrió|guardó)/,guante:/del guante/,ramiro:/Ramiro/,flash:/\bFlash\b/,laser:/rayo en los ojos|Diana/,vecino:/vecino/i,mesero:/mesero/i,oscarm:/[ÓO]scar/,buzo:/buzo gris|El muchacho frunció/,civil:/hombres de civil|El hombre deslizó/,cansado:/ojos cansados|hombre del vaso/,
julian:/Super Kid|muchacho de la vara|Juli[aá]n|El de la vara/,beto:/\bBeto\b/,anselmo:/Anselmo|el Viejo/i,limpia:/camisa limpia/i,armado:/fusil|encañon|hombres armados/i,nina:/la niña|Yuliana/i,
tray:/\bTray\b/,marcela:/Marcela/,andres:/Andr[eé]s|El muchacho se llamaba/,casera:/casera|La mujer/,tio:/\bt[ií]o\b/i,canjur:/Canjur|\bCan\b|Un hombre contest/,tecnico:/t[eé]cnico/i,
dimitri:/Dimitri/,rocio:/Roc[ií]o/,doctora:/doctora/i,paciente:/Uno de ellos|le dijo el hombre/i,fabian:/Fabi[aá]n/,tendero:/hombre gordo|tendero/i,cicatriz:/cicatriz|El hombre|camisa de cuadros/,muneca:/de la muñeca|joven de la muñeca|El m[aá]s joven|Otro, m[aá]s joven/i,silbador:/bolsillos|silb|El tercero/i,vecina:/señora colgando|mujer en la ventana/i,
elvira:/Elvira|la vieja/,alma:/\bAlma\b/,hija:/La hija/,senora:/La señora|dos señoras|una señora/i,nestor:/N[eé]stor/,fabio:/Fabio/,doctor:/[Ee]l doctor|El hombre levant|el hombre hizo/,marta:/Marta/,
sombrero:/sombrero/,chaleco:/chaleco(?! azul)/,cristian:/Cristian/,encap1:/El primero|encapuchad|hombres? camuflad/,encap2:/el segundo/i,rosalba:/Rosalba/,personeria:/La muchacha|chaleco azul/,enfermera:/enfermera/i,hernan:/Hern[aá]n/,
sofia:/Sof[ií]a/,chivo:/Chivo|Mateo|camisa de gato/,oscar:/[OÓ]scar|manga corta/,valentina:/Valentina|chaqueta de cuero/,panadero:/panader/i,gente:/un hombre se qued|Miraba a la gente/i};
const OBJ=[['vara',/\bvara\b/i],['gemaMuneca',/gema.{0,30}muñeca|muñeca.{0,40}(gema|punto duro)/i],['gemaPecho',/esternón/i],['llamada',/marcó (el|un) número|altavoz/i],['celular',/\bcelular\b|\bteléfono\b/i],['llave',/\bllave\b/i],['cuaderno',/cuaderno|libreta|[Ee]scribió/],['papel',/\bpapel\b|\bhoja\b/i],['mapa',/\bmapa\b/i],['billete',/billete/i],['monedas',/\bplata\b|\bpesos\b|mil al mes/i],['pan',/\bpan\b/],['tinto',/\btinto\b/i],['tv',/televisi[oó]n|televisor|noticiero/i],['radio',/\bradio\b/],['brazogris',/antebrazo|piel gris/i],['maletin',/malet[ií]n/i],['credencial',/credencial/i],['aparato',/\baparato\b/i],['tarjeta',/tarjeta blanca/i],['gato',/\bgato\b(?! bordado)/],['caja',/caja metálica|abrió la caja/i]];
const ROTULO=/^(Dij[oe]|Pregunt[oó]|Respondi[oó]|Contest[oó]|Le dijo|Grit[oó]|Susurr[oó]|Repiti[oó]|Decía|Insisti[oó]|Explic[oó])/;
const EMO=/llor|lágrim|miró|mir[aá]ndol|se qued[oó] (callad|quiet)|pensó|sintió|temblab|sonri[oó]|se rio|frunció|cara/i;

function escribio(t){const m=t.match(/[Ee]scribi[oó]:\s*(.+)$/);return m?m[1]:' '}
/* duración de lectura: nunca menos de lo que tarda una voz tranquila */
M.lectura=t=>{const n=limpio(t).length;return Math.round((Math.max(2.2,n/13.5+.6)+(n>62?1.2:0))*10)/10};

M.dirigir=function(n,datos,audios){
  const g=window.GUION[n],L=[],titulo=datos.titulo.replace(/^\d+\s*·\s*/,'');
  L.push({i:-1,tipo:'titulo',n,titulo,esc:{lugar:g.e[0][1],hora:g.e[0][2],musica:g.e[0][4],ini:0},dur:4,texto:'',quien:'NARRADOR',decir:`Capítulo ${n}. ${titulo}.`});
  let ei=-1,esc,lados={},turno=0,antes=null,ultimoHabla=null,otro=null;
  datos.planos.forEach((p,i)=>{
    while(ei+1<g.e.length&&g.e[ei+1][0]<=i){ei++;const e=g.e[ei];esc={k:ei,ini:e[0],lugar:e[1],hora:e[2],elenco:e[3],musica:e[4],...(e[5]||{})};lados={};turno=0;antes=null;otro=null;ultimoHabla=null}
    const t=limpio(p.texto),narr=p.quien==='NARRADOR',hab=narr?null:D.NOMBRES[p.quien],tq=(g.t||{})[i]||{},primero=i===esc.ini,el=esc.elenco;
    let plano,quien=[],obj=null,x='',foco=null;
    const lado=id=>{if(!(id in lados)){const k=el.indexOf(id);lados[id]=k<0?Object.keys(lados).length:k}return lados[id]};
    const orden=a=>[...a].sort((u,v)=>lado(u)-lado(v));
    if(esc.tel&&(primero||hab||antes&&antes.plano==='tel'||Object.keys(esc.tel).some(k=>t.includes(D.fichas[k].n.split(' ')[0])))){
      plano='tel';quien=Object.keys(esc.tel);foco=hab&&esc.tel[hab]?hab:(antes&&antes.foco)||quien[0];
    }else if(hab){
      foco=hab;if(ultimoHabla&&ultimoHabla!==hab)otro=ultimoHabla;
      const par=otro&&otro!==hab?otro:el.find(q=>q!==hab&&q!=='gente'&&q!=='gente2');
      if(antes&&antes.foco===hab&&antes.hablado){plano=antes.plano;quien=antes.quien}
      else{const corto=t.length<34,fuerte=/[¡!]/.test(t);
        plano=!par?(turno%2?'pp':'mc'):fuerte?'pp':['m','mc','ots','mc','pp','ots'][turno%6];
        if(plano==='pp'&&!corto&&t.length>120)plano='mc';
        quien=plano==='m'?orden([hab,par].filter(Boolean)):[hab];if(plano==='ots'){if(par)quien=[hab,par];else{plano='mc'}}
        turno++}
      ultimoHabla=hab;
    }else if(antes&&!tq.p&&!primero&&ROTULO.test(t)&&t.length<60){
      ({plano,quien,obj,x,foco}=antes);
    }else{
      const men=Object.keys(MENCION).filter(k=>(el.includes(k))&&MENCION[k].test(t)).sort((a,b)=>t.search(MENCION[a])-t.search(MENCION[b]));
      const o=OBJ.find(([,r])=>r.test(t));
      if(primero){plano=el.length>2?'g':'gpg';quien=el.slice(0,4)}
      else if(o&&!(antes&&(antes.plano==='det'||antes.objPrevio===o[0]))&&turno%5!==4){plano='det';obj=o[0];x=obj==='cuaderno'?escribio(t):''}
      else if(men.length){const q=men.slice(0,3);if(q.length===1){plano=EMO.test(t)?'pp':(antes&&antes.plano==='mc'?'m':'mc');if(antes&&antes.plano==='pp'&&antes.quien[0]===q[0])plano='m';quien=q}else{plano='m';quien=orden(q)}}
      else{plano=antes&&antes.plano==='g'?'m':'g';quien=el.slice(0,plano==='m'?2:4);if(!quien.length)plano='gpg'}
      turno++;
    }
    if(tq.p){plano=tq.p;obj=tq.o||null;x=tq.x||'';quien=tq.q?tq.q:plano==='det'?[]:hab?[hab]:quien.length?quien:el.slice(0,plano==='pp'||plano==='ppp'?1:3);if(!tq.q&&(plano==='pp'||plano==='ppp'))quien=quien.slice(0,1)}
    else if(tq.q)quien=tq.q;
    if(plano!=='tel'&&plano!=='det'&&plano!=='ots')quien=orden(quien);
    const a=audios&&audios[i];
    let dur=a?a.d+.5:M.lectura(t); if(primero)dur+=.9; if(plano==='det')dur+=.4; if(tq.fx==='grito'||tq.fx==='disparo')dur+=.8;
    const f={i,n,tipo:'plano',texto:t,quien:p.quien,habla:hab,foco:foco||hab,plano,q:quien,obj,x,fx:tq.fx||esc.fx||null,inv:esc.inv||[],esc,dur,detras:tq.detras,espectro:tq.espectro,primero,ref:p.ref,audio:a?a.f:null,decir:t,semilla:n*97+esc.k*13+1};
    L.push(f);
    antes={plano,quien,obj,x,foco:foco||hab,hablado:!!hab,objPrevio:obj||(antes&&antes.objPrevio)};
  });
  L.push({i:-2,tipo:'fin',n,texto:'',quien:'NARRADOR',decir:n<10?'Continuará.':'Continuará…',dur:3.5,esc:L[L.length-1].esc});
  let t0=0;for(const f of L){f.t0=t0;t0+=f.dur}L.total=t0;return L;
};

/* ---------- dibujo de capas ---------- */
const svg=(s,w,h,vb)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb||'0 0 1600 900'}" width="${w}" height="${h}"><defs>${D.defs()}</defs>${s}</svg>`;
async function imagen(s){const u=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}));try{const im=new Image();im.src=u;await im.decode();return im}finally{URL.revokeObjectURL(u)}}
async function raster(s,w,h,blur){const im=await imagen(s),c=lienzo(w,h),x=c.getContext('2d');
  if(!blur){x.drawImage(im,0,0,w,h);return c}
  const k=Math.max(2,Math.round(blur/1.6)),m=lienzo(w/k|0,h/k|0),y=m.getContext('2d');y.drawImage(im,0,0,m.width,m.height);x.imageSmoothingQuality='high';x.drawImage(m,0,0,w,h);
  if('filter'in x){x.filter=`blur(${Math.max(1,blur/3)}px)`;x.drawImage(c,-8,-5,w+16,h+10);x.filter='none'}return c}
const FONDOS=new Map();
/* zoom y desenfoque del decorado según el plano */
const ENCUADRE={gpg:[1,0],g:[1.04,0],m:[1.22,2],mc:[1.45,5],pp:[1.75,9],ppp:[2.1,13],ots:[1.45,6],det:[1.5,14],tel:[1.3,3]};
function fondo(lugar,hora,plano,lado){const k=[lugar,hora,plano,lado].join('|');if(!FONDOS.has(k)){FONDOS.set(k,(async()=>{
    const [z,bl]=ENCUADRE[plano]||[1,0];D.reiniciar();const e=D.escena(lugar,lugar.length*31+7,hora);
    const w=1600/z,h=900/z,x=(1600-w)*(.5+lado*.3),y=(900-h)*.62,vb=`${x} ${y} ${w} ${h}`;
    const a=await raster(svg(e.fondo+e.medio,1760,990,vb),1760,990,bl);
    const fr=e.frente&&z<1.1?await raster(svg(e.frente,1760,990,vb),1760,990,0):null;return{a,fr}})());
    if(FONDOS.size>18)FONDOS.delete(FONDOS.keys().next().value)}
  return FONDOS.get(k)}
const TINTE={noche:'rgba(14,30,84,.34)',atardecer:'rgba(150,62,20,.17)',amanecer:'rgba(120,80,120,.14)'};
function tenir(c,hora){const t=TINTE[hora];if(t){const x=c.getContext('2d');x.globalCompositeOperation='source-atop';x.fillStyle=t;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='source-over'}return c}
const ESC={gpg:.34,g:.56,m:.92,mc:1.25,pp:1.95,ppp:3,ots:1.3}, CAB={gpg:0,g:0,m:335,mc:355,pp:392,ppp:425,ots:345};
const POS={1:[800],2:[500,1100],3:[340,800,1260],4:[260,620,980,1340]};
function colocar(f){const q=f.q.filter(id=>D.fichas[id]),n=q.length;if(!n)return[];
  if(f.plano==='ots'){const s=(f.semilla+f.i)%2?1:-1;return[{id:q[0],x:800+s*230,s:1.25,y:355-D.cab(q[0])*1.25}]}
  let s=ESC[f.plano]||.9;if(n>2)s=Math.min(s,f.plano==='g'?.54:.76);else if(n>1&&s>1)s=f.plano==='mc'?1.05:1.3;
  const xs=n===1?[f.plano==='m'||f.plano==='g'?[640,800,960][(f.esc.k+f.q[0].length)%3]:800]:POS[Math.min(4,n)];
  return q.slice(0,4).map((id,k)=>{let x=xs[k],sc=s,y;
    if(f.plano==='gpg')y=790+(k%2)*16;else if(f.plano==='g')y=850+(k%2)*22;
    else y=CAB[f.plano]-(n>1?-888:D.cab(id))*sc;
    if(f.detras&&id==='cicatriz'){x=1010;sc=s*1.06;y=CAB[f.plano]+888*sc-90}if(f.detras&&id==='dimitri')x=690;
    return{id,x,s:sc,y}})}
async function persona(p,e,hora,viste){D.reiniciar();const s=`<g transform="translate(${p.x},${p.y.toFixed(0)}) scale(${p.s})">${D.dibujar(viste&&viste[p.id]||p.id,e)}</g>`;return tenir(await raster(svg(s,1600,900),1280,720,0),hora)}
async function retrato(id){D.reiniciar();return imagen(svg(`<g transform="translate(200,1155) scale(1.12)">${D.dibujar(id,{})}</g>`,400,400,'0 0 400 400'))}M.retrato=retrato;

M.preparar=async function(f){
  const o={f};
  if(f.tipo!=='plano'){o.bg=await fondo(f.esc.lugar,f.esc.hora,'m',0);return o}
  const e=f.esc;
  if(f.plano==='tel'){o.tel=[];let k=0;for(const id of f.q){const lugar=e.tel[id],bg=await fondo(lugar,e.hora,'tel',0);const p={id,x:k?1200:400,s:1.15,y:370-D.cab(id)*1.15};
      const activo=f.habla===id;o.tel.push({id,bg,fr:[await persona(p,{boca:'cerrada',mira:k?-1:1},e.hora,e.viste),activo?await persona(p,{boca:'media',mira:k?-1:1},e.hora,e.viste):null,activo?await persona(p,{boca:'abierta',mira:k?-1:1},e.hora,e.viste):null,await persona(p,{boca:'cerrada',ojos:'cerrados'},e.hora,e.viste)]});k++}return o}
  const pos=colocar(f),lado=f.plano==='det'?0:pos.length===1?(pos[0].x<800?-.6:pos[0].x>800?.6:((f.i%3)-1)*.7):0;
  o.bg=await fondo(e.lugar,e.hora,f.plano,lado);
  if(f.plano==='det'){D.reiniciar();const g=D.objetos[f.obj],s=g?g(f.x):'';o.obj=await raster(svg(`<g transform="translate(800,390) scale(1.12)">${s}</g>`,1600,900),1280,720,0);return o}
  o.gente=[];const habla=f.habla||null;
  for(const [k,p] of pos.entries()){
    const par=pos.length>1||f.plano==='ots',mira=f.plano==='ots'?(p.x>800?-1:1):par?(p.x<800?1:p.x>800?-1:0):0;
    const animo=f.fx==='rojo'||f.fx==='disparo'||f.fx==='grito'?'tenso':e.musica==='triste'?'triste':null;
    const base={mira,animo,brillo:f.fx==='gema'&&f.espectro===undefined&&p.id==='alma'};
    const abre=f.fx==='grito'&&p.id==='anselmo';
    const c=await persona(p,{...base,boca:abre?'abierta':'cerrada'},e.hora,e.viste);
    const habla1=p.id===habla&&!abre;
    o.gente.push({id:p.id,p,c:[c,habla1?await persona(p,{...base,boca:'media'},e.hora,e.viste):c,habla1?await persona(p,{...base,boca:'abierta'},e.hora,e.viste):c,abre?c:await persona(p,{...base,boca:'cerrada',ojos:'cerrados'},e.hora,e.viste)]});
  }
  if(f.plano==='ots'){const otro=D.fichas[f.q[1]];if(otro){const s=pos[0]&&pos[0].x>800?360:1240;D.reiniciar();
      const pelo=D.osc(otro.pelo,.45),ropa=D.osc(otro.ropa,.55),largo=otro.fem&&otro.corte!=='recogido';
      o.hombro=await raster(svg(`<g transform="translate(${s},0)"><path d="M-430 920 Q-410 640 -150 590 L150 590 Q410 640 430 920Z" fill="${ropa}"/><rect x="-78" y="470" width="156" height="150" fill="${D.osc(otro.piel,.6)}"/><ellipse cx="0" cy="390" rx="170" ry="205" fill="${pelo}"/>${largo?`<path d="M-180 380 Q-220 640 -140 700 L140 700 Q220 640 180 380Z" fill="${pelo}"/>`:`<ellipse cx="-166" cy="430" rx="30" ry="52" fill="${D.osc(otro.piel,.55)}"/><ellipse cx="166" cy="430" rx="30" ry="52" fill="${D.osc(otro.piel,.55)}"/>`}</g>`,1600,900),640,360,4)}}
  return o;
};

/* ---------- dibujar un instante ---------- */
const azar=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
function particulas(x,tipo,t,w,h){if(!tipo)return;const u=w/1280,N=tipo==='luces'?22:34;x.save();
  for(let i=0;i<N;i++){const A=azar(i,1),B=azar(i,2),v=.4+B;let px,py;
    if(tipo==='lluvia'){for(let k=0;k<6;k++){const a=azar(i*6+k,5),b=azar(i*6+k,9),X=(a*1.2-.05)*w,Y=((b+t*1.6)%1.1-.05)*h;x.strokeStyle='rgba(210,228,240,.38)';x.lineWidth=1.6*u;x.beginPath();x.moveTo(X,Y);x.lineTo(X-9*u,Y+34*u);x.stroke()}continue}
    if(tipo==='niebla'){if(i>7)break;px=((A+t*.012*v)%1.4-.2)*w;py=h*(.55+B*.4);const g=x.createRadialGradient(px,py,0,px,py,w*.22);g.addColorStop(0,'rgba(220,230,235,.13)');g.addColorStop(1,'rgba(220,230,235,0)');x.fillStyle=g;x.fillRect(px-w*.22,py-w*.22,w*.44,w*.44);continue}
    if(tipo==='luces'){px=(A+Math.sin(t*.35+i*2)*.04)*w;py=(.4+B*.55+Math.cos(t*.3+i)*.03)*h;x.fillStyle=`rgba(230,255,170,${.35+.35*Math.sin(t*1.7+i*3)})`}
    else{px=((A+t*.006*v)%1)*w;py=(B+Math.sin(t*.3+i)*.02)*h;x.fillStyle=`rgba(255,240,215,${.08+.16*A})`}
    x.beginPath();x.arc(px,py,(1.2+A*2.2)*u,0,7);x.fill()}
  x.restore()}
const AIRE=f=>{const l=f.esc.lugar,h=f.esc.hora;if(['barranco','curva'].includes(l)||l==='retenvega')return'lluvia';if(['patio','galpon'].includes(l)&&h!=='dia')return'niebla';if(h==='noche'&&['camino','patiogato','trasero'].includes(l))return'luces';return['nido'].includes(l)?'luces':'polvo'};
function vineta(x,w,h){const g=x.createRadialGradient(w/2,h*.46,h*.42,w/2,h*.5,w*.66);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=g;x.fillRect(0,0,w,h)}
function capa(x,img,w,h,z,dx,dy){x.drawImage(img,(w-w*z)/2+dx*w,(h-h*z)/2+dy*h,w*z,h*z)}
const boca=(t,dur,i)=>{if(t<.15||t>dur)return 0;const v=Math.sin(t*17+i)+Math.sin(t*9.3+i*2)*.8;return v>.7?2:v>-.4?1:0};
function escena(x,o,t,w,h,est){
  const f=o.f,p=Math.min(1,t/Math.max(1,f.dur)),v=(f.i+40)%4;
  const pausa=f.fx==='pausa';
  let sx=0,sy=0;const sac=f.fx==='sacude'?1:f.fx==='grito'?1.3:f.fx==='disparo'?(t<.7?1.5:0):0;
  if(sac){const a=sac*Math.max(0,1-t/2.2)*w*.009;sx=Math.sin(t*61)*a;sy=Math.cos(t*47)*a}
  x.save();x.translate(sx,sy);
  const z=pausa?1.04:v===1?1.085-.055*p:1.03+.055*p, dx=pausa?0:v===2?(p-.5)*.03:v===3?(.5-p)*.03:0;
  if(o.tel){o.tel.forEach((m,k)=>{x.save();x.beginPath();if(!k){x.moveTo(0,0);x.lineTo(w*.53,0);x.lineTo(w*.47,h);x.lineTo(0,h)}else{x.moveTo(w*.53,0);x.lineTo(w,0);x.lineTo(w,h);x.lineTo(w*.47,h)}x.clip();
      x.drawImage(m.bg.a,(k?w*.25:-w*.25)-w*.02,-h*.01,w*1.04,h*1.04);const act=f.habla===m.id,cerr=((t+k*1.7)%4.1)<.13,fr=m.fr[cerr&&!act?3:act?boca(t,est.voz,k):0]||m.fr[0];capa(x,fr,w,h,1.02+.02*p,0,0);
      if(f.habla&&!act){x.fillStyle='rgba(3,6,14,.48)';x.fillRect(0,0,w,h)}x.restore()});
    x.strokeStyle='#e8ecf4';x.lineWidth=w*.004;x.beginPath();x.moveTo(w*.53,0);x.lineTo(w*.47,h);x.stroke()}
  else{
    capa(x,o.bg.a,w,h,z,dx,0);
    if(f.plano==='det'){x.fillStyle='rgba(4,7,14,.5)';x.fillRect(0,0,w,h);const e=1+.07*p,en=suave(t/.5);x.globalAlpha=en;capa(x,o.obj,w,h,e,0,(1-en)*.03+Math.sin(t*.9)*.004);x.globalAlpha=1}
    for(const g of o.gente||[]){const cerr=((t+g.id.length*.7)%4.3)<.13,hab=g.id===f.habla&&f.fx!=='grito';const fr=g.c[hab?boca(t,est.voz,1):cerr?3:0];
      const inv=f.inv.includes(g.id),esp=f.espectro&&g.id==='alma',zz=1+(z-1)*1.3,resp=pausa?0:Math.sin(t*1.9+g.p.x)*.0022;
      if(inv||esp){x.save();x.globalAlpha=esp?.55:.2+.05*Math.sin(t*3);capa(x,fr,w,h,zz,dx*1.5+Math.sin(t*2.3)*.004,resp);x.globalAlpha=.16;x.globalCompositeOperation='lighter';capa(x,fr,w,h,zz*1.012,dx*1.5-Math.sin(t*3.1)*.008,resp);x.restore()}
      else capa(x,fr,w,h,zz,dx*1.5,resp)}
    if(o.hombro)capa(x,o.hombro,w,h,1+(z-1)*2,dx*2.5,0);
    if(o.bg.fr&&f.plano!=='det')capa(x,o.bg.fr,w,h,1+(z-1)*2.2,dx*2.4,0);
  }
  if(f.fx==='gema'){const a=.16+.12*Math.sin(t*4.2),cx=w*.5,cy=f.plano==='det'?h*.45:h*.6,g=x.createRadialGradient(cx,cy,0,cx,cy,w*.3);g.addColorStop(0,`rgba(150,255,220,${a})`);g.addColorStop(1,'rgba(120,255,210,0)');x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over'}
  if(f.fx==='grito'){x.strokeStyle='#fff';for(let i=0;i<5;i++){const r=((t*.75+i/5)%1);x.globalAlpha=(1-r)*.45;x.lineWidth=w*.012*(1-r)+2;x.beginPath();x.arc(w*.5,h*.42,r*w*.7,0,7);x.stroke()}x.globalAlpha=1}
  x.restore();
  if(pausa){x.globalCompositeOperation='saturation';x.fillStyle='rgba(128,128,128,.82)';x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over';x.fillStyle='rgba(90,140,230,.17)';x.fillRect(0,0,w,h);
    /* cosas detenidas en el aire */ x.fillStyle='#d8e8ff';for(let i=0;i<26;i++){x.globalAlpha=.55;x.beginPath();x.arc(azar(i,5)*w,azar(i,6)*h*.8,(1.5+azar(i,7)*2.5)*w/1280,0,7);x.fill()}
    x.globalAlpha=.9;x.fillStyle='#8a9a50';x.beginPath();x.ellipse(w*.2,h*.3,w*.014,w*.006,-.6,0,7);x.fill();x.globalAlpha=1}
  else particulas(x,AIRE(f),f.t0+t,w,h);
  if(f.fx==='sueno'){x.fillStyle='rgba(96,60,170,.22)';x.fillRect(0,0,w,h);const g=x.createRadialGradient(w/2,h/2,h*.2,w/2,h/2,w*.6);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,0,50,.6)');x.fillStyle=g;x.fillRect(0,0,w,h)}
  if(f.fx==='rojo'){x.fillStyle=`rgba(160,16,10,${.11+.07*Math.sin(t*5)})`;x.fillRect(0,0,w,h)}
  vineta(x,w,h);
  if(f.fx==='disparo'&&t<.45){x.fillStyle=`rgba(255,244,215,${.92*(1-t/.45)})`;x.fillRect(0,0,w,h)}
}
function partir(x,t,mx){const L=[];let c='';for(const p of t.split(' ')){const q=c?c+' '+p:p;if(x.measureText(q).width>mx&&c){L.push(c);c=p}else c=q}if(c)L.push(c);return L}
function paginas(t){const fr=t.replace(/([.!?…;]["»”)—]*)\s+/g,'$1\n').split('\n'),out=[];let c='';const mete=s=>{if((c+' '+s).trim().length<=112)c=(c+' '+s).trim();else{if(c)out.push(c);c=s.trim()}};for(let s of fr){s=s.trim();while(s.length>112){let k=s.lastIndexOf(', ',106);if(k<40)k=s.lastIndexOf(' ',106);if(k<1)break;mete(s.slice(0,k+1));s=s.slice(k+1).trim()}mete(s)}if(c)out.push(c);return out}
function aviso(x,f,w,h){if(!f.ref)return;const z=h*.036,s=`↩ Ver episodio ${f.ref}`;x.save();x.font=`700 ${z}px system-ui,Roboto,sans-serif`;const a=x.measureText(s).width+z*1.4,X=w-a-z*.8,Y=z*.8;x.fillStyle='rgba(5,8,14,.82)';x.fillRect(X,Y,a,z*1.9);x.fillStyle='#ffd98a';x.fillRect(X,Y,z*.18,z*1.9);x.textAlign='center';x.textBaseline='middle';x.fillText(s,X+a/2,Y+z*.98);x.restore()}
function subtitulo(x,f,t,w,h,voz,car){aviso(x,f,w,h);if(!f.texto)return;const P=f._pag||(f._pag=paginas(f.texto)),T=P.reduce((a,b)=>a+b.length,0);let p=P[P.length-1],ac=0;
  if(car!=null){for(const q of P){ac+=q.length+1;if(car<ac){p=q;break}}}else for(const q of P){ac+=q.length/T*voz;if(t<ac){p=q;break}}
  const z=h*.047;x.textAlign='center';x.font=`600 ${z}px system-ui,Roboto,sans-serif`;const L=partir(x,p,w*.88),y=h*.945-(L.length-1)*z*1.26;
  const g=x.createLinearGradient(0,y-z*3.2,0,h);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.55,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,.82)');x.fillStyle=g;x.fillRect(0,y-z*3.2,w,h);
  if(f.habla){const nom=D.fichas[f.habla]?D.fichas[f.habla].n:f.quien;x.font=`700 ${z*.66}px system-ui,Roboto,sans-serif`;x.fillStyle='#ffd98a';x.fillText(f.quien==='VOZ'?'La voz del teléfono':nom,w/2,y-z*1.16);x.font=`600 ${z}px system-ui,Roboto,sans-serif`}
  x.lineWidth=z*.15;x.lineJoin='round';x.strokeStyle='rgba(0,0,0,.8)';x.fillStyle=f.habla?'#fff':'#f2eee4';L.forEach((l,i)=>{x.strokeText(l,w/2,y+i*z*1.26);x.fillText(l,w/2,y+i*z*1.26)})}
function rotulo(x,f,t,w,h){const r=f.primero&&f.esc.r;if(!r)return;const a=suave((t-.25)/.5)*suave((Math.min(f.dur,4.5)-t)/.5);if(a<=0)return;const z=h*.042;x.save();x.globalAlpha=a;x.textAlign='left';x.font=`600 ${z}px Georgia,serif`;const an=x.measureText(r).width,px=w*.035-(1-a)*w*.02;
  x.fillStyle='rgba(8,11,18,.78)';x.fillRect(px,h*.06,an+z*1.5,z*2);x.fillStyle='#e0a548';x.fillRect(px,h*.06,z*.2,z*2);x.fillStyle='#f6efe0';x.fillText(r,px+z*.85,h*.06+z*1.34);x.restore()}
function cartel(x,o,t,w,h){const f=o.f;capa(x,o.bg.a,w,h,1.05+.06*Math.min(1,t/f.dur),0,0);x.fillStyle=f.tipo==='fin'?'rgba(3,5,10,.82)':'rgba(3,5,10,.68)';x.fillRect(0,0,w,h);particulas(x,'luces',t,w,h);
  const a=suave(t/.9)*suave((f.dur-t)/.5);x.globalAlpha=a;x.textAlign='center';
  if(f.tipo==='titulo'){x.fillStyle='#e0a548';x.font=`600 ${h*.042}px Georgia,serif`;x.fillText('LOS HÉROES DE TOUMBLIN',w/2,h*.33);x.fillStyle='#9ba8b9';x.font=`${h*.04}px system-ui,sans-serif`;x.fillText('Capítulo '+f.n,w/2,h*.44);x.fillStyle='#f6efe0';x.font=`600 ${h*.1}px Georgia,serif`;x.fillText(f.titulo,w/2,h*.57);x.fillStyle='#e0a548';x.fillRect(w/2-w*.07*suave(t/1.4),h*.63,w*.14*suave(t/1.4),h*.006)}
  else{x.fillStyle='#f6efe0';x.font=`italic 600 ${h*.085}px Georgia,serif`;x.fillText('Continuará…',w/2,h*.52)}x.globalAlpha=1}
function cuadro(x,o,t,w,h,est){if(o.f.tipo==='plano')escena(x,o,t,w,h,est);else cartel(x,o,t,w,h)}
let aux=null;
/* est: {voz: segundos de habla, car: letra que va leyendo la voz, sinSub} */
M.pintar=function(x,o,ant,t,w,h,est){const f=o.f;est={...est,voz:est.voz??Math.max(1,f.dur-.7)};
  cuadro(x,o,t,w,h,est);
  const cambia=ant&&ant.f.esc!==f.esc,X=cambia?.7:f.tipo!=='plano'?.6:0;
  if(ant&&X&&t<X){if(!aux||aux.width!==w)aux=lienzo(w,h);const q=aux.getContext('2d');cuadro(q,ant,ant.f.dur-.01,w,h,{voz:0});x.globalAlpha=1-suave(t/X);x.drawImage(aux,0,0);x.globalAlpha=1}
  if(f.tipo==='plano'){rotulo(x,f,t,w,h);if(!est.sinSub)subtitulo(x,f,t,w,h,est.pag??est.voz,est.car)}
};

/* ---------- exportar MP4 ---------- */
M.exportar=async function(L,op,avisa,cancelado){
  if(!window.VideoEncoder)throw Error('Este navegador no puede crear videos. Abre la página en Chrome actualizado.');
  const h=op.alto||480,w=h===720?1280:854,fps=20,SR=48000,ini0=L[op.desde].t0,TT=L[op.hasta].t0+L[op.hasta].dur-ini0;
  let vc=null,mx='avc';const br=h===720?1.8e6:9e5;
  for(const[c,m]of[['avc1.4d0028','avc'],['avc1.42e028','avc'],['avc1.42001f','avc'],['vp09.00.31.08','vp9']]){if(vc)break;const q={codec:c,width:w,height:h,bitrate:br,framerate:fps,...(m==='avc'?{avc:{format:'avc'}}:{})};try{if((await VideoEncoder.isConfigSupported(q)).supported){vc=q;mx=m}}catch(e){}}
  if(!vc)throw Error('El celular no tiene un codificador de video compatible.');
  let acf=null,am='aac';const quiere=op.musica||L.some(f=>f.audio);
  if(quiere&&window.AudioEncoder)for(const[c,m]of[['mp4a.40.2','aac'],['opus','opus']]){const q={codec:c,sampleRate:SR,numberOfChannels:2,bitrate:96000};try{if(!acf&&(await AudioEncoder.isConfigSupported(q)).supported){acf=q;am=m}}catch(e){}}
  const mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:mx,width:w,height:h,frameRate:fps},...(acf?{audio:{codec:am,numberOfChannels:2,sampleRate:SR}}:{}),fastStart:'in-memory',firstTimestampBehavior:'offset'});
  let err=null;const ve=new VideoEncoder({output:(c,m)=>mux.addVideoChunk(c,m),error:e=>err=e});ve.configure(vc);
  const c=lienzo(w,h),x=c.getContext('2d',{alpha:false}),N=Math.ceil(TT*fps);
  let ae=null,ac=null;const pistas={};
  const pcm=async u=>{const r=await fetch(u);if(!r.ok)throw Error('No se pudo cargar '+u);return ac.decodeAudioData(await r.arrayBuffer())};
  if(acf){ae=new AudioEncoder({output:(c,m)=>mux.addAudioChunk(c,m),error:e=>err=e});ae.configure(acf);ac=new OfflineAudioContext(2,SR,SR);
    if(op.musica)for(const f of L.slice(op.desde,op.hasta+1)){const k=f.esc.musica;if(k&&!(k in pistas))try{pistas[k]=await pcm(window.MUSICA[k])}catch(e){pistas[k]=null}}}
  const buscar=T=>{let a=op.desde,b=op.hasta;while(a<b){const m=(a+b+1)>>1;if(L[m].t0-ini0<=T)a=m;else b=m-1}return a};
  let sg=0,vk=-1,voz=null,mk=null,gm=0,duck=1;
  async function audioHasta(T){while(ae&&sg<T&&sg<TT){const nS=Math.min(4800,Math.round((TT-sg)*SR));if(nS<=0)break;const out=new Float32Array(nS*2),k=buscar(sg+1e-4),f=L[k];
      if(k!==vk){vk=k;voz=null;if(f.audio)try{voz=await pcm(f.audio)}catch(e){}}
      const pide=f.esc.musica,obj=voz?.4:1,s0=Math.round(sg*SR),d0=Math.round((sg-(f.t0-ini0)-.12)*SR);
      for(let i=0;i<nS;i++){duck+=(obj-duck)*8e-5;if(pide!==mk){gm-=1/(SR*.9);if(gm<=0){mk=pide;gm=0}}else gm=Math.min(1,gm+1/(SR*.9));
        const T1=(s0+i)/SR,fa=Math.min(1,T1,(TT-T1)/2);let l=0,r=0;const m=pistas[mk];
        if(m){const q=(s0+i)%m.length,A=m.getChannelData(0)[q],B=m.numberOfChannels>1?m.getChannelData(1)[q]:A,v=(op.volumen??.3)*duck*gm*Math.max(0,fa);l=A*v;r=B*v}
        if(voz){const q=d0+i;if(q>=0&&q<voz.length){const V=voz.getChannelData(0)[q];l+=V;r+=V}}
        out[i]=Math.max(-1,Math.min(1,l));out[nS+i]=Math.max(-1,Math.min(1,r))}
      const ad=new AudioData({format:'f32-planar',sampleRate:SR,numberOfFrames:nS,numberOfChannels:2,timestamp:Math.round(sg*1e6),data:out});ae.encode(ad);ad.close();sg+=nS/SR;while(ae.encodeQueueSize>30)await new Promise(r=>setTimeout(r,4))}}
  let lock=null;try{lock=await navigator.wakeLock.request('screen')}catch(e){}
  const pre=new Map(),ten=async k=>{if(!pre.has(k))pre.set(k,await M.preparar(L[k]));for(const q of pre.keys())if(q<k-2)pre.delete(q);return pre.get(k)};
  const ini=performance.now();
  try{for(let i=0;i<N;i++){if(cancelado())throw Error('cancelado');if(err)throw err;const T=i/fps,k=buscar(T),o=await ten(k),ant=k>op.desde?pre.get(k-1)||await ten(k-1):null,t=T-(L[k].t0-ini0);
      M.pintar(x,o,ant,t,w,h,{voz:L[k].audio?L[k].dur-.5:null,sinSub:op.sinSub});
      const vf=new VideoFrame(c,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});ve.encode(vf,{keyFrame:i%(fps*4)===0});vf.close();
      while(ve.encodeQueueSize>6)await new Promise(r=>setTimeout(r,3));if(i%fps===0){await audioHasta(T+2);avisa(i/N,(performance.now()-ini)/1000);await new Promise(r=>setTimeout(r,0))}}
    await audioHasta(TT);await ve.flush();if(ae)await ae.flush();mux.finalize();if(err)throw err;return{blob:new Blob([mux.target.buffer],{type:'video/mp4'}),video:vc.codec,audio:acf?acf.codec:null}
  }finally{try{ve.close()}catch(e){}try{ae&&ae.close()}catch(e){}try{lock&&lock.release()}catch(e){}}
};
})();
