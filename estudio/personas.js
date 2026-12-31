/* PERSONAS — dibujo base (cabeza y cuerpo), tomado de La Unión de los Destinos. */
(function(){
const D={}; window.DIB=D;
/* ---------- utilidades ---------- */
let defs=new Map();
D.reiniciar=()=>{defs=new Map()}; D.defs=()=>[...defs.values()].join('');
const hex=c=>{c=c.replace('#','');if(c.length===3)c=[...c].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const mez=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const osc=(c,t)=>mez(c,'#05060c',t), cla=(c,t)=>mez(c,'#fff4e0',t);
const gr=(c,k=1)=>{const id='g'+c.replace('#','')+Math.round(k*10);if(!defs.has(id))defs.set(id,`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2=".55"><stop offset="0" stop-color="${osc(c,.42*k)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${cla(c,.3*k)}"/></linearGradient>`);return`url(#${id})`};
const vr=(a,b,id0)=>{const id='v'+a.replace('#','')+b.replace('#','');if(!defs.has(id))defs.set(id,`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`);return`url(#${id})`};
const halo=(c)=>{const id='h'+c.replace('#','');if(!defs.has(id))defs.set(id,`<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset=".35" stop-color="${c}" stop-opacity=".4"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`);return`url(#${id})`};
Object.assign(D,{mez,osc,cla,gr,vr,halo});
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const L=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const G=(t,s)=>`<g transform="${t}">${s}</g>`;
Object.assign(D,{P,L,G});

/* ---------- cabeza humana (centro 0,0 · alto ≈ 240) ---------- */
function cabeza(o,e){
  const pi=o.piel, so=osc(pi,.3), lz=cla(pi,.35), pe=o.pelo, ed=o.edad||'adulto';
  const w=ed==='nino'?88:o.ancho||84, ment=ed==='nino'?96:o.ment||114;
  const cara=`M${-w} -38 Q${-w-4} 26 ${-w*.72} 68 Q${-w*.4} ${ment} 0 ${ment+4} Q${w*.4} ${ment} ${w*.72} 68 Q${w+4} 26 ${w} -38 Q${w*.9} -118 0 -122 Q${-w*.9} -118 ${-w} -38Z`;
  let s='';
  /* pelo de atrás */
  if(o.corte==='largo') s+=P(`M${-w-14} -50 Q${-w-40} 90 ${-w-18} 190 Q-60 214 0 206 Q60 214 ${w+18} 190 Q${w+40} 90 ${w+14} -50 Q60 -150 0 -146 Q-60 -150 ${-w-14} -50Z`,gr(osc(pe,.25)));
  if(o.corte==='coleta') s+=P(`M${w-20} -96 Q${w+80} -90 ${w+62} 40 Q${w+58} 110 ${w+26} 132 Q${w+44} 50 ${w+20} -10 Q${w+6} -60 ${w-30} -70Z`,gr(pe))+L(`M${w-14} -84 l16 26`,'#3fd0b0',10);
  if(o.corte==='trenzas') for(const k of[-1,1]) s+=G(`translate(${k*(w+4)},20)`,[0,1,2,3,4].map(i=>`<ellipse cx="${k*(i%2?3:-1)}" cy="${i*34}" rx="${17-i*1.5}" ry="21" fill="${gr(pe)}"/>`).join('')+`<circle cy="172" r="9" fill="${o.acento||'#c98a1e'}"/>`);
  if(o.corte==='recogido') s+=`<circle cx="0" cy="-138" r="36" fill="${gr(pe)}"/>`;
  /* cuello y orejas */
  s+=P(`M-40 70 L-46 176 Q0 200 46 176 L40 70Z`,gr(osc(pi,.22)));
  for(const k of[-1,1]) s+=`<ellipse cx="${k*(w+4)}" cy="2" rx="13" ry="25" fill="${gr(osc(pi,.08))}"/>`+L(`M${k*(w+5)} -10 q${k*7} 12 ${-k*2} 22`,so,3,'opacity=".6"');
  s+=P(cara,gr(pi));
  s+=P(`M${-w} -38 Q${-w-4} 26 ${-w*.72} 68 Q${-w*.4} ${ment} 0 ${ment+4} Q${-w*.3} 84 ${-w*.52} 20 Q${-w*.66} -40 ${-w*.5} -100 Q${-w*.92} -90 ${-w} -38Z`,osc(pi,.55),'opacity=".22"');
  s+=`<ellipse cx="${w*.46}" cy="38" rx="21" ry="13" fill="#e0705a" opacity="${o.palido?.08:.2}"/><ellipse cx="${-w*.46}" cy="38" rx="21" ry="13" fill="#e0705a" opacity="${o.palido?.06:.14}"/>`;
  if(o.palido) s+=`<g fill="#5a4a7a" opacity=".22"><ellipse cx="-36" cy="16" rx="22" ry="9"/><ellipse cx="36" cy="16" rx="22" ry="9"/></g>`;
  /* ojos */
  const ex=ed==='nino'?39:35, rx=ed==='nino'?21:17.5, ry=(ed==='nino'?17:12)*(o.ojoAb||1);
  const iris=o.ojos||'#3a2414';
  for(const k of[-1,1]){
    if(e.ojos==='cerrados'||o.ciego) s+=L(`M${k*ex-rx} -4 q${rx} 9 ${rx*2} 0`,osc(pi,.65),5);
    else s+=`<ellipse cx="${k*ex}" cy="-6" rx="${rx}" ry="${ry}" fill="#f6f2ea"/><circle cx="${k*ex+(e.mira||0)*6}" cy="-5" r="${ry*.82}" fill="${iris}"/>${o.pupila==='cuadrada'?`<rect x="${k*ex+(e.mira||0)*6-ry*.36}" y="${-5-ry*.36}" width="${ry*.72}" height="${ry*.72}" fill="#08080a"/>`:`<circle cx="${k*ex+(e.mira||0)*6}" cy="-5" r="${ry*.42}" fill="#08080a"/>`}<circle cx="${k*ex+(e.mira||0)*6+4}" cy="-9.5" r="${ry*.26}" fill="#fff"/>`+
      P(`M${k*ex-rx-1} -6 q${rx+1} ${-ry*1.55} ${rx*2+2} 0 q${-rx-1} ${-ry*1.05} ${-rx*2-2} 0Z`,osc(pi,.8))+
      (e.brillo?`<circle cx="${k*ex}" cy="-5" r="34" fill="${halo(iris)}" opacity=".6"/>`:'');
    const c=e.animo==='tenso'?9:e.animo==='triste'?-8:0;
    s+=L(`M${k*(ex-19)} ${-30+c} Q${k*ex} ${-40-(c?0:2)} ${k*(ex+21)} ${-28-c*.4}`,o.cejas||osc(pe,.1),ed==='nino'||o.fem?5:7.5);
  }
  /* nariz */
  s+=L(`M7 2 Q15 28 9 36 Q2 41 -7 36`,so,4,'opacity=".75"')+P(`M4 0 Q13 22 9 34 L3 34Z`,lz,'opacity=".35"');
  /* barba antes de la boca */
  if(o.barba==='corta') s+=P(`M${-w+1} 14 Q${-w*.9} 66 ${-w*.68} 78 Q${-w*.4} ${ment+7} 0 ${ment+9} Q${w*.4} ${ment+7} ${w*.68} 78 Q${w*.9} 66 ${w-1} 14 Q${w*.7} 52 34 48 Q0 40 -34 48 Q${-w*.7} 52 ${-w+1} 14Z`,o.barbaC||pe,'opacity=".62"');
  if(o.barba==='larga') s+=P(`M${-w+4} 20 Q${-w} 120 -34 178 Q0 206 34 178 Q${w} 120 ${w-4} 20 Q58 54 30 46 Q0 40 -30 46 Q-58 54 ${-w+4} 20Z`,gr(o.barbaC||pe));
  if(o.barba==='bigote') s+=P('M-38 58 Q-18 40 0 48 Q18 40 38 58 Q18 58 0 56 Q-18 58 -38 58Z',o.barbaC||pe);
  /* boca */
  const lb=o.fem?'#a8483f':osc(mez(pi,'#a04a3a',.45),.15);
  if(e.boca==='abierta') s+=P('M-22 62 Q0 54 22 62 Q18 88 0 89 Q-18 88 -22 62Z','#3a1214')+P('M-16 62 Q0 57 16 62 L14 67 Q0 65 -14 67Z','#f2ece0')+P('M-11 82 Q0 76 11 82 Q0 90 -11 82Z','#b8584e');
  else if(e.boca==='media') s+=P('M-19 64 Q0 58 19 64 Q12 75 0 76 Q-12 75 -19 64Z','#3a1214')+P('M-13 64 Q0 60 13 64 L11 67 L-11 67Z','#f2ece0');
  else s+=L(e.animo==='triste'?'M-20 72 Q0 62 20 72':e.animo==='tenso'?'M-20 68 L20 67':'M-22 65 Q0 75 23 63',lb,5.5);
  if(o.cicatriz) s+=L('M18 88 l13 15',cla(pi,.4),4.5);
  if(o.cicOjo) s+=L('M-54 -46 L-30 34',mez(pi,'#8a3a2a',.6),4.5);
  /* pelo de adelante */
  const H={
    revuelto:`M${-w-9} -20 Q${-w-22} -80 ${-w+10} -112 L${-w+2} -138 L-46 -132 L-34 -160 L-8 -140 L14 -164 L28 -138 L58 -148 L58 -122 Q${w+22} -90 ${w+9} -18 Q${w} -52 ${w-16} -64 L48 -46 L40 -74 L14 -50 L6 -78 L-24 -48 L-30 -76 L-56 -46 Q${-w+4} -60 ${-w-9} -20Z`,
    corto:`M${-w-6} -20 Q${-w-14} -130 0 -148 Q${w+14} -130 ${w+6} -20 Q${w-2} -62 ${w-22} -78 Q0 -96 ${-w+22} -78 Q${-w+2} -62 ${-w-6} -20Z`,
    liso:`M${-w-10} 6 Q${-w-20} -138 0 -150 Q${w+20} -138 ${w+10} 6 Q${w-2} -50 40 -84 Q-10 -60 -52 -66 Q${-w+8} -50 ${-w-10} 6Z`,
    cientifico:`M${-w-12} 24 L${-w-46} 6 L${-w-24} -20 L${-w-58} -52 L${-w-20} -66 L${-w-34} -110 L-58 -110 L-54 -152 L-20 -130 L0 -166 L20 -132 L56 -152 L56 -112 L${w+34} -112 L${w+20} -66 L${w+58} -50 L${w+24} -20 L${w+46} 8 L${w+12} 24 Q${w} -40 ${w-22} -66 Q0 -92 ${-w+22} -66 Q${-w} -40 ${-w-12} 24Z`,
    calvo:`M${-w-8} 16 Q${-w-20} -40 ${-w+4} -70 Q${-w+2} -30 ${-w+4} 6Z M${w+8} 16 Q${w+20} -40 ${w-4} -70 Q${w-2} -30 ${w-4} 6Z`,
    rapado:`M${-w-2} -34 Q${-w-4} -128 0 -132 Q${w+4} -128 ${w+2} -34 Q${w-8} -76 0 -84 Q${-w+8} -76 ${-w-2} -34Z`};
  const c=o.corte||'corto', d=H[c]||H.liso;
  s+=P(d,gr(pe));
  if(!['calvo','rapado'].includes(c)) s+=L(`M${w*.2} -138 Q${w*.8} -124 ${w*.92} -76`,cla(pe,.5),6,'opacity=".45"');
  if(o.canas) s+=L(`M${-w-2} -30 L${-w+8} -70 M${w+1} -28 L${w-8} -70`,'#c8c8c8',7,'opacity=".7"');
  /* accesorios */
  if(o.lentes==='oscuros') s+=`<g fill="#0a0c10" stroke="#5a626a" stroke-width="3"><rect x="-64" y="-26" width="54" height="36" rx="13"/><rect x="10" y="-26" width="54" height="36" rx="13"/></g>`+L('M-10 -12 L10 -12','#5a626a',5)+L('M-54 -18 l14 -4 M20 -18 l14 -4','#9fb8c8',4,'opacity=".7"');
  if(o.lentes==='claros') s+=`<g fill="#cfe3f0" fill-opacity=".16" stroke="#8a8f96" stroke-width="4"><circle cx="-36" cy="-5" r="27"/><circle cx="36" cy="-5" r="27"/></g>`+L('M-9 -7 Q0 -13 9 -7','#8a8f96',4);
  if(o.sombrero==='visera') s+=P(`M${-w-10} -70 Q0 -104 ${w+10} -70 L${w+46} -38 Q0 -72 ${-w-46} -38Z`,'#2f9a5e','opacity=".88"')+P(`M${-w-8} -74 Q0 -108 ${w+8} -74 L${w+6} -90 Q0 -126 ${-w-6} -90Z`,'#1f6a40');
  if(o.sombrero==='ala') s+=P(`M${-w-70} -66 Q0 -118 ${w+70} -66 Q0 -50 ${-w-70} -66Z`,gr('#8a6a3a'))+P(`M${-w+4} -78 Q${-w+10} -170 0 -172 Q${w-10} -170 ${w-4} -78 Q0 -104 ${-w+4} -78Z`,gr('#9a7a44'))+L(`M${-w+4} -84 Q0 -112 ${w-4} -84`,'#4a3018',10);
  if(o.sombrero==='gorra') s+=P(`M${-w-6} -54 Q${-w-6} -146 0 -148 Q${w+6} -146 ${w+6} -54 Q0 -86 ${-w-6} -54Z`,gr('#c98a1e'))+P(`M10 -76 Q${w+30} -84 ${w+66} -44 Q${w+10} -56 0 -58Z`,osc('#c98a1e',.3));
  if(o.sombrero==='minero') s+=P(`M${-w-14} -52 Q${-w-8} -156 0 -158 Q${w+8} -156 ${w+14} -52 Q0 -82 ${-w-14} -52Z`,gr('#b8a03a'))+`<circle cy="-112" r="42" fill="${halo('#ffe9a3')}"/><circle cy="-112" r="16" fill="#fff6d0"/>`;
  if(o.sombrero==='yelmo') s+=P(`M${-w-14} -20 Q${-w-18} -158 0 -162 Q${w+18} -158 ${w+14} -20 L${w-12} -34 Q${w-16} -78 0 -84 Q${-w+16} -78 ${-w+12} -34Z`,gr('#5a646e'))+L('M0 -160 L0 -88','#8a96a0',8);
  if(o.implante) s+=`<circle cx="${w-4}" cy="-34" r="26" fill="${halo(o.implante)}"/><circle cx="${w-4}" cy="-34" r="6" fill="#eafff5"/>`;
  s+=L(`M${w-2} -30 Q${w+3} 26 ${w*.72} 66`,'#ffe8c4',5,'opacity=".35"');
  return s;
}
D.persona=function(o,e={}){
  const nino=o.edad==='nino', r=o.ropa, r2=o.ropa2||osc(r,.25), h=o.hombros||(nino?104:o.fem?116:138), pa=o.pantalon||'#232b36', pi=o.piel;
  let s=`<ellipse cx="0" cy="4" rx="${h*1.25}" ry="22" fill="#000" opacity=".38"/>`;
  /* piernas */
  if(o.falda) s+=P(`M${-h*.62} -470 L${-h*.95} -20 Q0 14 ${h*.95} -20 L${h*.62} -470Z`,gr(o.falda));
  else for(const k of[-1,1]) s+=P(`M${k*4} -470 L${k*h*.66} -470 L${k*h*.6} -40 L${k*14} -40Z`,gr(pa))+P(`M${k*10} -46 L${k*h*.62} -46 Q${k*h*.98} -14 ${k*h*.9} 0 L${k*8} 0Z`,gr(o.botas||'#1c1a1a'));
  /* brazo trasero */
  const brazo=(k,pose)=>{const x=k*h*.93;let d,m;
    if(pose==='senala'){d=`M${x-k*34} -735 Q${x+k*24} -740 ${x+k*60} -690 L${x+k*190} -640 L${x+k*182} -596 L${x+k*30} -626 Q${x-k*20} -650 ${x-k*34} -735Z`;m=[x+k*204,-612];}
    else if(pose==='sostiene'){d=`M${x-k*34} -735 Q${x+k*30} -735 ${x+k*28} -640 L${x+k*20} -540 L${x-k*78} -556 L${x-k*74} -600 L${x-k*34} -606Z`;m=[x-k*92,-582];}
    else if(pose==='alza'){d=`M${x-k*36} -720 L${x+k*14} -748 Q${x+k*96} -800 ${x+k*104} -936 L${x+k*60} -936 Q${x+k*40} -830 ${x-k*30} -660Z`;m=[x+k*84,-960];}
    else {d=`M${x-k*36} -735 Q${x+k*30} -738 ${x+k*34} -640 L${x+k*36} -440 L${x-k*8} -440 L${x-k*26} -640Z`;m=[x+k*14,-420];}
    return P(d,gr(o.mangas||r))+`<circle cx="${m[0]}" cy="${m[1]}" r="27" fill="${gr(pi)}"/>`+L(`M${m[0]} ${m[1]+4} l${k*4} 26 M${m[0]-10} ${m[1]+4} l-2 24 M${m[0]+10} ${m[1]+4} l3 22`,osc(pi,.12),10)};
  if(o.espalda) s+=o.espalda(h,D);
  s+=brazo(-1,e.pose==='alza'?'alza':'n');
  /* torso */
  const T=`M-46 -778 Q${-h} -766 ${-h} -700 L${-h*.74} -560 L${-h*.72} -430 Q0 -404 ${h*.72} -430 L${h*.74} -560 L${h} -700 Q${h} -766 46 -778 Q0 -748 -46 -778Z`;
  s+=P(T,gr(r));
  if(o.traje==='capucha') s+=P(`M-72 -782 Q-96 -730 0 -690 Q96 -730 72 -782 Q40 -742 0 -740 Q-40 -742 -72 -782Z`,gr(osc(r,.2)))+L('M-22 -706 l-4 74 M22 -706 l4 74','#c8d4e0',5)+P(`M${-h*.46} -520 L${h*.46} -520 L${h*.56} -444 L${-h*.56} -444Z`,osc(r,.28));
  if(o.traje==='bata') s+=P(`M${-h*.76} -440 L${-h*.9} -190 L-12 -180 L-4 -700Z M${h*.76} -440 L${h*.9} -190 L12 -180 L4 -700Z`,gr(r))+P('M-46 -778 L0 -640 L46 -778 Q0 -750 -46 -778Z',r2)+L(`M0 -640 L0 -190`,osc(r,.35),4)+P(`M${h*.24} -640 h48 v54 h-48z`,osc(r,.1));
  if(o.traje==='abrigo') s+=P(`M${-h*.74} -450 L${-h*.98} -150 L-14 -140 L-6 -700Z M${h*.74} -450 L${h*.98} -150 L14 -140 L6 -700Z`,gr(r))+P('M-52 -782 L-86 -700 L-10 -560 L0 -640 L10 -560 L86 -700 L52 -782 L0 -690Z',osc(r,.32))+[0,1,2].map(i=>`<circle cx="22" cy="${-540+i*56}" r="6" fill="#c8a860"/>`).join('');
  if(o.traje==='armadura') s+=P(`M${-h*.8} -700 Q0 -640 ${h*.8} -700 L${h*.62} -520 Q0 -470 ${-h*.62} -520Z`,gr('#6a7680'))+[-1,1].map(k=>P(`M${k*h*.62} -776 Q${k*h*1.34} -770 ${k*h*1.26} -660 Q${k*h*.96} -690 ${k*h*.6} -690Z`,gr('#7a8690'))).join('')+L(`M0 -668 L0 -500 M${-h*.6} -590 Q0 -550 ${h*.6} -590`,'#3a444e',6);
  if(o.traje==='overol') s+=P(`M${-h*.52} -660 L${h*.52} -660 L${h*.7} -430 L${-h*.7} -430Z`,gr(r2))+L(`M${-h*.46} -660 L${-h*.5} -764 M${h*.46} -660 L${h*.5} -764`,r2,20)+`<circle cx="${h*.2}" cy="-600" r="26" fill="${halo('#5ac8ff')}"/><circle cx="${h*.2}" cy="-600" r="12" fill="#9fe0ff"/>`;
  if(o.traje==='traje') s+=P('M-40 -778 L0 -590 L40 -778 Q0 -750 -40 -778Z','#eceae2')+P('M-46 -780 L-74 -700 L-2 -560 L-8 -600Z M46 -780 L74 -700 L2 -560 L8 -600Z',osc(r,.3))+P('M-24 -742 L0 -728 L24 -742 L24 -714 L0 -726 L-24 -714Z','#0c0c0e');
  if(o.traje==='toga') s+=P(`M${-h*.8} -770 L${h*.7} -430 L${h*.95} -40 L${h*.2} -20 L${-h*.9} -700Z`,gr(r2))+L(`M${-h*.7} -740 L${h*.66} -300`,cla(r2,.4),6);
  if(o.traje==='bufanda') s+=P('M-78 -784 Q0 -726 78 -784 L84 -738 Q0 -676 -84 -738Z',gr(o.acento||'#c98a1e'))+P('M30 -716 L74 -722 L66 -560 L26 -566Z',gr(osc(o.acento||'#c98a1e',.12)));
  if(o.traje==='espacial') s+=`<ellipse cx="0" cy="-770" rx="84" ry="26" fill="#8a96a4"/>`+P(`M${-h*.5} -680 h${h} v90 h${-h}z`,osc(r,.35))+`<rect x="${-h*.38}" y="-666" width="${h*.42}" height="26" rx="5" fill="#4fe0c0"/><circle cx="${h*.28}" cy="-636" r="11" fill="#ff8a4a"/>`;
  if(o.traje==='poncho') s+=P(`M-60 -790 Q${-h*1.25} -720 ${-h*1.2} -520 L0 -440 L${h*1.2} -520 Q${h*1.25} -720 60 -790 Q0 -744 -60 -790Z`,gr(r2))+L(`M${-h*1.18} -566 L0 -484 L${h*1.18} -566`,cla(r2,.45),10);
  s+=brazo(1,e.pose==='alza'?'n':e.pose||'n');
  if(o.brazoMec) s+=L(`M${h*.98} -640 L${h*1.1} -450`,'#8a9aa6',46)+L(`M${h*.98} -640 L${h*1.1} -450`,'#ff9a3a',6)+`<circle cx="${h*1.12}" cy="-430" r="34" fill="${gr('#6a7680')}"/>`;
  if(o.abaco) s+=`<rect x="-46" y="-650" width="92" height="66" rx="6" fill="none" stroke="#7a5a34" stroke-width="8"/>`+[0,1,2].map(i=>[0,1,2,3].map(j=>`<circle cx="${-28+j*18+(i%2)*4}" cy="${-634+i*18}" r="7" fill="#efe4c8"/>`).join('')).join('');
  if(o.encima) s+=o.encima(h,D);
  const sc=nino?1.12:.92; s+=G(`translate(0,${nino?-900:-888}) scale(${sc}) rotate(${e.inclina||0})`,cabeza(o,e));
  if(o.cara) s+=G(`translate(0,${nino?-900:-888}) scale(${sc}) rotate(${e.inclina||0})`,o.cara(D));
  if(e.pose==='sostiene'&&e.objeto) s+=G(`translate(${h*.93-106},-640) scale(.62)`,e.objeto);
  return nino?G('scale(.72)',s):o.alto?G(`scale(${o.alto})`,s):s;
};
})();
