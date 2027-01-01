/* PÁGINA — capítulos, mapa, personajes, reproducción con voz del navegador y descarga. */
(function(){
const D=window.DIB,M=window.MOTOR,$=s=>document.querySelector(s),pad=n=>String(n).padStart(2,'0');
const lee=(k,d)=>{try{const v=localStorage.getItem('toumblin.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},guarda=(k,v)=>{try{localStorage.setItem('toumblin.'+k,JSON.stringify(v))}catch(e){}};
const CAPS=Object.keys(window.GUION).map(Number),DATOS={},AUDIOS={};
async function datos(n){if(!DATOS[n]){const r=await fetch(`capitulos/cap-${pad(n)}.json`);if(!r.ok)throw Error('No pude abrir el capítulo '+n);DATOS[n]=await r.json();
    /* voces grabadas (opcional): audio/cap-NN/indice.json = {"viñeta":{"f":"archivo.mp3","d":segundos}} */
    try{const a=await fetch(`audio/cap-${pad(n)}/indice.json`);if(a.ok){const j=await a.json();for(const k in j)j[k].f=`audio/cap-${pad(n)}/${j[k].f}`;AUDIOS[n]=j}}catch(e){}}
  return DATOS[n]}
const hora=s=>`${Math.floor(s/60)}:${pad(Math.floor(s%60))}`;
const miniaturas={};
function miniatura(lugar,h){const k=lugar+h;if(!miniaturas[k]){D.reiniciar();const e=D.escena(lugar,lugar.length*31+7,h);miniaturas[k]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="320" height="180"><defs>${D.defs()}</defs>${e.fondo}${e.medio}${e.frente}</svg>`)}return miniaturas[k]}

/* ---------- inicio ---------- */
async function inicio(){const c=$('#lista');if(c.childElementCount)return;
  for(const n of CAPS){const a=document.createElement('a');a.href='#cap-'+n;a.className='tarjeta';const e=window.GUION[n].e[0];
    a.innerHTML=`<img alt="" loading="lazy" src="${miniatura(e[1],e[2])}"><span><b>Capítulo ${n}</b><strong></strong><small></small></span>`;c.append(a);
    datos(n).then(d=>{a.querySelector('strong').textContent=d.titulo.replace(/^\d+\s*·\s*/,'');const L=M.dirigir(n,d,AUDIOS[n]);a.querySelector('small').textContent=`${Math.round(L.total/60)} min aprox.`}).catch(()=>a.querySelector('small').textContent='No se pudo cargar')}}

/* ---------- mapa ---------- */
const SITIOS=[
 ['finca','Finca La Esperanza (Córdoba)',235,205,['galpon','canal']],
 ['pedrito','San Pedrito',290,255,['plaza','galeria','personeria','salud','emisora','terminal']],
 ['vereda','La vereda',318,345,['vereda','aula','pena','camino']],
 ['internado','El internado y el pueblo',438,330,['dormitorio','patio','porton','cuarto']],
 ['lavega','La Vega · Hospital Los Álamos',322,436,['pasillo','sala','patiohosp','morgue','cafeteria','barranco','curva']],
 ['bogota','Bogotá',366,462,['parque','tienda','callejon','casaporton','living','patiosillas','garaje','consultores','obra','colectiva','apto','balcon','comida','panaderia','calle','callecasa','trasero','cuartoalto','papeleria','patiogato','avenida','escalera','taller','cuartomapa','inquilinato','redaccion','bodega','oficina','pieza','humedal','porton13','patiotaller','desvio','deposito','depositoin','autopista','rellano','terminalbta','salidaterm','paloquemao','paloquemaoin','sotano']],
 ['reten','Km 34 · camino a Puerto Nuevo',224,274,['reten','carpa','comando']]];
const NOMBRE={paloquemao:'La bodega de Paloquemao',paloquemaoin:'El galpón de Paloquemao',sotano:'El sótano del taller',porton13:'El portón del taller',patiotaller:'El patio del taller',desvio:'El desvío del sur',deposito:'El depósito de la 40 sur',depositoin:'Dentro del depósito',autopista:'La bodega de la autopista sur',rellano:'El cuarto piso de Prado Veraniego',terminalbta:'La terminal de Bogotá',salidaterm:'La salida de la terminal',barranco:'El barranco',curva:'La curva de la vía a San Pedrito',reten:'El puesto de control',carpa:'La carpa',comando:'El comando',taller:'El taller de la calle 13',cuartomapa:'El cuarto del mapa',inquilinato:'El inquilinato de Suba',redaccion:'La redacción de La Línea',bodega:'La bodega de Fontibón',pieza:'La pieza de Prado Veraniego',humedal:'El humedal',morgue:'La morgue',cafeteria:'La cafetería de la carretera',galpon:'El galpón',canal:'El canal seco',plaza:'La plaza',galeria:'La galería',personeria:'La personería',salud:'El puesto de salud',emisora:'La emisora',terminal:'La terminal',vereda:'La vereda',aula:'La escuela',pena:'La peña',camino:'El camino',dormitorio:'El dormitorio',patio:'El patio del internado',porton:'El portón',cuarto:'Cuartos prestados',pasillo:'Los pasillos',sala:'La sala común',patiohosp:'El patio del hospital',parque:'El parque',tienda:'La tienda',callejon:'El callejón',casaporton:'La casa del portón',living:'El apartamento de doña Elvira',patiosillas:'El patio de Alma',garaje:'El garaje de la 40',consultores:'Consultores Asociados',oficina:'La oficina del doctor',obra:'La obra',colectiva:'Colectiva Mano Abierta (Kennedy)',apto:'El apartamento de Cedritos',balcon:'El balcón',comida:'El centro comercial',panaderia:'La panadería',calle:'Calles de barrio',callecasa:'La casa de Kennedy',trasero:'El callejón de atrás',cuartoalto:'El cuarto del segundo piso',papeleria:'La papelería',patiogato:'El muro del gato',avenida:'La avenida',escalera:'La escalera'};
const usos=(campo,v)=>CAPS.filter(n=>window.GUION[n].e.some(e=>campo==='lugar'?e[1]===v:e[3].includes(v)));
const enlaces=a=>a.map(n=>`<a href="#cap-${n}">${n}</a>`).join('');
function mapa(){const c=$('#mapaC');if(!c.childElementCount){
    c.innerHTML=`<svg id="mm" viewBox="0 0 700 860" role="img" aria-label="Mapa de Colombia con los sitios de la historia">
    <rect width="700" height="860" fill="#0d1826"/><path d="M318 40 L372 62 L352 96 L300 120 L268 168 L232 176 L214 226 L178 250 L196 300 L156 350 L182 410 L168 470 L200 520 L150 590 L106 618 L150 660 L232 668 L300 716 L380 724 L430 800 L468 820 L482 700 L520 640 L512 560 L596 556 L640 508 L604 440 L648 372 L560 366 L494 330 L440 300 L424 248 L456 176 L440 130 L478 92 L432 74 L376 106 L372 62Z" fill="#2c4a38" stroke="#8ab890" stroke-width="3"/>
    <path d="M250 640 Q300 500 300 420 Q300 320 330 130" fill="none" stroke="#5a9ac8" stroke-width="4" opacity=".6"/>
    ${SITIOS.map(([id,n,x,y],i)=>`<g class="pin" data-s="${id}" tabindex="0"><circle cx="${x}" cy="${y}" r="34" fill="transparent"/><circle cx="${x}" cy="${y}" r="17" fill="#e0a548" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="20" font-weight="700" fill="#1a1206">${i+1}</text></g>`).join('')}
    <text x="350" y="850" text-anchor="middle" font-size="18" fill="#8a9ab0">Ubicaciones aproximadas</text></svg><div id="sitios"></div>`;
    const s=$('#sitios');SITIOS.forEach(([id,n,x,y,ls],i)=>{const d=document.createElement('section');d.id='s-'+id;d.innerHTML=`<h2>${i+1}. ${n}</h2><div class="rejilla">${ls.map(l=>{const u=usos('lugar',l);if(!u.length)return'';const e=window.GUION[u[0]].e.find(e=>e[1]===l);return`<figure><img alt="" loading="lazy" src="${miniatura(l,e[2])}"><figcaption>${NOMBRE[l]||l}<span class="caps">${enlaces(u)}</span></figcaption></figure>`}).join('')}</div>`;s.append(d)});
    c.querySelectorAll('.pin').forEach(p=>p.onclick=()=>$('#s-'+p.dataset.s).scrollIntoView({behavior:'smooth'}))}}

/* ---------- personajes ---------- */
async function personajes(){const c=$('#persC');if(c.childElementCount)return;
  const ids=Object.keys(D.fichas).filter(k=>!k.startsWith('gente')&&usos('quien',k).length).sort((a,b)=>usos('quien',b).length-usos('quien',a).length);
  for(const id of ids){const f=D.fichas[id],d=document.createElement('div');d.className='pj';d.innerHTML=`<canvas width="200" height="200"></canvas><div><b>${f.n}</b><p>${f.d||''}</p><span class="caps">${enlaces(usos('quien',id))}</span></div>`;c.append(d);
    const im=await M.retrato(id),x=d.querySelector('canvas').getContext('2d');x.drawImage(im,0,0,200,200)}}

/* ---------- reproductor ---------- */
const lz=$('#lz'),cx=lz.getContext('2d',{alpha:false});
let n=0,L=null,i=0,t=0,juega=false,antesTs=0,dicho={fin:true,en:0,car:null},ficha=0,voces=[],grab=null,wake=null,pintado='';
const listo=new Map(),pidiendo=new Map();
function pide(k){if(!L||k<0||k>=L.length)return;if(!listo.has(k)&&!pidiendo.has(k)){const de=L;pidiendo.set(k,M.preparar(L[k]).then(o=>{if(de===L){listo.set(k,o);pidiendo.delete(k);pintado=''}}).catch(e=>{console.error(e);if(de===L){listo.set(k,{f:{...L[k],tipo:'fin'},bg:{a:lz}});pidiendo.delete(k)}}))}
  for(const q of listo.keys())if(q<i-2||q>i+3)listo.delete(q)}
const opc={voz:lee('voz',true),musica:lee('musica',true),sub:lee('sub',true),vel:lee('vel',1),vol:lee('vol',.22),nombre:lee('nombre','')};
function cargaVoces(){if(!window.speechSynthesis)return;voces=speechSynthesis.getVoices().filter(v=>/^es/i.test(v.lang));const s=$('#vozSel');
  s.innerHTML='<option value="">Automática</option>'+voces.map(v=>`<option value="${v.name}">${v.name} (${v.lang})</option>`).join('');s.value=opc.nombre;
  $('#sinVoz').hidden=!!voces.length}
if(window.speechSynthesis){speechSynthesis.onvoiceschanged=cargaVoces;cargaVoces()}else{$('#sinVoz').hidden=false}
const MUJER=['tray','marcela','casera','rocio','doctora','vecina','elvira','alma','hija','senora','marta','rosalba','personeria','enfermera','sofia','valentina','nina','gente2'];
const esF=v=>/female|mujer|paulina|m[oó]nica|sabina|helena|laura|luc[ií]a|elvira|dalia|salom[eé]|camila|paloma|ximena|marisol|esperanza/i.test(v.name);
function perfil(f){const h=f.habla;if(!h)return{p:1,r:.98};const vieja=['anselmo','doctor','hernan','elvira','paciente','oscar','tio','sombrero'].includes(h);
  if(h==='nina')return{p:1.7,r:1,f:1};if(MUJER.includes(h))return{p:vieja?.95:h==='tray'?1.3:1.18,r:vieja?.86:1,f:1};
  const extra=[...h].reduce((a,c)=>a+c.charCodeAt(0),0)%5*.05;return{p:(vieja?.6:.72)+extra,r:vieja?.88:1,f:0}}
function elige(f){const pf=perfil(f);let v=voces.find(v=>v.name===opc.nombre);
  if(f.habla){const g=voces.filter(x=>pf.f?esF(x):!esF(x)&&/male|hombre|jorge|diego|carlos|ra[uú]l|pablo|gonzalo|alonso|andr[eé]s/i.test(x.name));if(g.length)v=g[f.habla.length%g.length]}
  if(!v)v=voces.find(x=>/es[-_](CO|US|MX|419)/i.test(x.lang))||voces[0];return{v,...pf}}
function calla(){ficha++;if(window.speechSynthesis)speechSynthesis.cancel();if(grab){grab.pause();grab=null}}
function habla(){calla();const f=L[i],yo=ficha;dicho={fin:true,en:0,car:null};if(!opc.voz||!juega)return;
  const fin=()=>{if(yo===ficha&&!dicho.fin){dicho.fin=true;dicho.en=t}};
  if(f.audio){dicho.fin=false;grab=new Audio(f.audio);grab.playbackRate=opc.vel;grab.onended=fin;grab.onerror=fin;grab.play().catch(fin);return}
  if(!window.speechSynthesis||!f.decir)return;dicho.fin=false;
  setTimeout(()=>{if(yo!==ficha)return;const{v,p,r}=elige(f),u=new SpeechSynthesisUtterance(f.decir.replace(/—/g,', '));if(v){u.voice=v;u.lang=v.lang}else u.lang='es-ES';u.pitch=p;u.rate=r*opc.vel;
    u.onend=fin;u.onerror=fin;u.onboundary=e=>{if(yo===ficha&&e.charIndex)dicho.car=e.charIndex};window.__u=u;speechSynthesis.speak(u)},60)}
function irA(k,sigue){if(!L)return;i=Math.max(0,Math.min(L.length-1,k));t=0;pintado='';pide(i);pide(i+1);pide(i-1);$('#pos').value=i;guarda('pos.'+n,i);habla();marcaEscena()}
function pone(v){juega=v;$('#play').textContent=v?'❚❚':'▶';$('#play').setAttribute('aria-label',v?'Pausar':'Reproducir');
  if(v){if(i===L.length-1&&t>=L[i].dur-.1)irA(0);else{t=Math.min(t,.2);habla()}navigator.wakeLock?.request('screen').then(w=>wake=w).catch(()=>{})}else{calla();dicho.fin=true;wake?.release().catch(()=>{});wake=null}musica(0)}
const pistas={};
function musica(dt){const k=L&&juega&&opc.musica?L[i].esc.musica:null;
  if(k&&!pistas[k]){const a=new Audio(window.MUSICA[k]);a.loop=true;a.volume=0;pistas[k]=a}
  for(const[q,a]of Object.entries(pistas)){const meta=q===k?opc.vol*(dicho.fin?1:.5):0;if(q===k&&a.paused)a.play().catch(()=>{});
    a.volume=Math.max(0,Math.min(1,a.volume+(meta-a.volume)*Math.min(1,dt*2.5)));if(q!==k&&(a.volume<.01||!juega))a.pause()}}
function bucle(ts){requestAnimationFrame(bucle);const dt=Math.min(.1,(ts-antesTs)/1000||0);antesTs=ts;if(!L||$('#cap').hidden)return;
  const o=listo.get(i);if(!o){$('#carga').hidden=false;pide(i);return}$('#carga').hidden=true;
  const f=L[i];
  if(juega){t+=dt;musica(dt);
    const hablada=opc.voz&&(f.audio||voces.length||window.speechSynthesis);
    if(!dicho.fin&&t>f.dur*2.4/opc.vel+5){dicho.fin=true;dicho.en=t}
    const min=f.tipo!=='plano'?f.dur:f.plano==='det'?2.4:1.6;
    const toca=hablada&&dicho.en?t>=Math.max(min,dicho.en+(f.primero?.5:.3)):hablada&&!dicho.fin?false:t>=f.dur/opc.vel;
    if(toca){if(i<L.length-1){if(listo.get(i+1)){irA(i+1);return}pide(i+1)}else{pone(false);t=f.dur}}}
  else musica(dt);
  const clave=`${i}|${t.toFixed(2)}|${opc.sub}`;if(clave===pintado)return;pintado=clave;
  const voz=!juega?0:opc.voz&&!dicho.fin?999:dicho.en?dicho.en:f.dur-.7;
  M.pintar(cx,o,listo.get(i-1),juega?t:Math.max(t,.9),lz.width,lz.height,{voz,pag:(f.dur-.7)/opc.vel,car:opc.voz&&!dicho.fin?dicho.car:dicho.en?1e9:null,sinSub:!opc.sub});
  const r=[i,i-1,i-2].map(k=>L[k]&&L[k].ref).find(Boolean),a=$('#ref');a.hidden=!r;if(r&&a.dataset.n!=r){a.dataset.n=r;a.href='#cap-'+r;a.textContent=`↩ Ver episodio ${r}`}
  $('#tm').textContent=`${hora(f.t0+Math.min(t,f.dur))} / ${hora(L.total)}`}
requestAnimationFrame(bucle);

function escenas(){const c=$('#escs');c.innerHTML='';let ant=null,num=0;L.forEach((f,k)=>{if(f.tipo!=='plano'||f.esc===ant)return;ant=f.esc;num++;const b=document.createElement('button');b.className='esc';b.dataset.k=k;
  const nom=f.esc.r||NOMBRE[f.esc.lugar]||f.esc.lugar;b.innerHTML=`<img alt="" loading="lazy" src="${miniatura(f.esc.lugar,f.esc.hora)}"><span><b>${num}. ${nom}</b><small>${hora(f.t0)} · ${f.texto.slice(0,58)}…</small></span>`;b.onclick=()=>{irA(k);$('#esc').scrollIntoView({block:'start'})};c.append(b)})}
function marcaEscena(){let ult=null;document.querySelectorAll('#escs .esc').forEach(b=>{b.classList.remove('on');if(+b.dataset.k<=i)ult=b});ult?.classList.add('on')}
function partes(){const s=$('#parte');let desde=0;const P=[];for(let k=1;k<=L.length;k++){const fin=k===L.length,largo=(fin?L.total:L[k].t0)-L[desde].t0;if(fin||largo>240&&L[k].primero&&L.total-L[k].t0>90||largo>360){P.push([desde,k-1]);desde=k}}
  s.innerHTML=`<option value="0,${L.length-1}">Capítulo completo (${hora(L.total)})</option>`+(P.length>1?P.map(([a,b],k)=>`<option value="${a},${b}">Parte ${k+1} de ${P.length} (${hora(L[b].t0+L[b].dur-L[a].t0)})</option>`).join(''):'');
  if(P.length>1)s.selectedIndex=1}
async function abre(num){if(num===n&&L)return;pone_off();n=num;L=null;listo.clear();pidiendo.clear();$('#carga').hidden=false;$('#carga').textContent='Cargando…';$('#sel').value=num;$('#res').textContent='';
  try{const d=await datos(num);if(n!==num)return;L=M.dirigir(num,d,AUDIOS[num]);$('#pos').max=L.length-1;const p=lee('pos.'+num,0);escenas();partes();irA(p<L.length-2?p:0);$('#carga').textContent='Dibujando…'}
  catch(e){$('#carga').textContent=e.message+' · Si abriste el archivo desde el teléfono, ábrelo desde la dirección web.'}}
function pone_off(){if(L&&juega)pone(false);else calla()}
CAPS.forEach(k=>{const o=document.createElement('option');o.value=k;o.textContent='Capítulo '+k;$('#sel').append(o);datos(k).then(d=>o.textContent=d.titulo).catch(()=>{})});
$('#sel').onchange=e=>location.hash='cap-'+e.target.value;
$('#play').onclick=()=>L&&pone(!juega);
lz.onclick=()=>L&&pone(!juega);
$('#ant').onclick=()=>irA(t>2?i:i-1);$('#sig').onclick=()=>irA(i+1);
$('#pos').oninput=e=>irA(+e.target.value);
$('#fs').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else{await $('#esc').requestFullscreen();await screen.orientation.lock('landscape')}}catch(e){}};
for(const[id,k]of[['oVoz','voz'],['oMus','musica'],['oSub','sub']]){const c=$('#'+id);c.checked=opc[k];c.onchange=()=>{opc[k]=c.checked;guarda(k,c.checked);pintado='';if(k==='voz'&&juega){t=.1;habla()}}}
$('#vel').value=opc.vel;$('#vel').onchange=e=>{opc.vel=+e.target.value;guarda('vel',opc.vel);if(juega){t=.1;habla()}};
$('#vol').value=opc.vol;$('#vol').oninput=e=>{opc.vol=+e.target.value;guarda('vol',opc.vol)};
$('#vozSel').onchange=e=>{opc.nombre=e.target.value;guarda('nombre',opc.nombre);if(juega){t=.1;habla()}};
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button,.pan').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('#p-'+b.dataset.t).classList.add('on')});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&juega&&!exportando)pone(false)});

/* ---------- descarga ---------- */
let exportando=false,para=false;
$('#bajar').onclick=async()=>{if(!L)return;if(exportando){para=true;return}pone_off();exportando=true;para=false;const b=$('#bajar'),pr=$('#prog'),r=$('#res');b.textContent='Cancelar';pr.hidden=false;pr.value=0;r.textContent='Preparando…';
  const[desde,hasta]=$('#parte').value.split(',').map(Number),sel=$('#parte').selectedIndex;
  try{const s=await M.exportar(L,{desde,hasta,alto:+$('#cal').value,musica:$('#xMus').checked,sinSub:!$('#xSub').checked,volumen:L.some(f=>f.audio)?opc.vol*1.3:.6},(p,seg)=>{pr.value=p;r.textContent=`Creando video: ${Math.round(p*100)} %`+(p>.02?` · faltan ${hora(seg/p-seg)}`:'')},()=>para);
    const url=URL.createObjectURL(s.blob),nom=`toumblin-cap-${pad(n)}${sel?'-parte-'+sel:''}.mp4`;const a=document.createElement('a');a.href=url;a.download=nom;a.textContent=`Guardar ${nom} (${(s.blob.size/1e6).toFixed(0)} MB)`;a.className='b pri';r.textContent='';r.append(a);a.click()}
  catch(e){r.textContent=e.message==='cancelado'?'Descarga cancelada.':'No se pudo crear el video: '+e.message;console.error(e)}
  exportando=false;b.textContent='Descargar MP4';pr.hidden=true};

/* ---------- navegación ---------- */
function ruta(){const h=location.hash.slice(1),m=h.match(/^cap-(\d+)$/),v=m&&CAPS.includes(+m[1])?'cap':h==='mapa'?'mapa':h==='personajes'?'pers':'inicio';
  for(const id of['inicio','mapa','pers','cap'])$('#'+id).hidden=id!==v;
  if(v!=='cap')pone_off();if(exportando&&v!=='cap')para=true;scrollTo(0,0);
  if(v==='cap')abre(+m[1]);else if(v==='mapa')mapa();else if(v==='pers')personajes();else inicio()}
addEventListener('hashchange',ruta);ruta();
window.__estado=()=>({n,i,t,juega,total:L&&L.length});window.__L=()=>L;
})();
