/* ELENCO de Toumblin: un solo dibujo por personaje para toda la serie. */
(function(){
const D=window.DIB,{P,L,G,gr,osc,halo}=D;
const gema=(x,y,r=17,c='#7ae8c8')=>`<circle cx="${x}" cy="${y}" r="${r*3}" fill="${halo(c)}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.3}" fill="#fff"/>`;
const rect=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const cuadros=c=>h=>[-.6,-.3,0,.3,.6].map(k=>rect(k*h-5,-740,10,310,c,'opacity=".45"')).join('')+[-690,-620,-550,-480].map(y=>rect(-h*.72,y,h*1.44,10,c,'opacity=".45"')).join('');
const chaleco=(c,franja)=>h=>P(`M${-h*.7} -750 L-30 -752 L-12 -600 L-14 -440 L${-h*.74} -444Z M${h*.7} -750 L30 -752 L12 -600 L14 -440 L${h*.74} -444Z`,gr(c))+(franja?rect(-h*.7,-560,h*.6,22,franja)+rect(h*.1,-560,h*.6,22,franja):[-1,1].map(k=>rect(k*h*.44-26,-570,52,60,osc(c,.3),'rx="6"')).join(''));
const correa=h=>L(`M${-h*.62} -756 L${h*.6} -450`,'#2a1c14',24);
const vara=()=>L('M150 -1010 L-170 -250','#7a828a',34)+L('M150 -1010 L-170 -250','#dfe8f0',6)+L('M20 -700 L-44 -548','#22262c',46);
const morral=h=>rect(-h*1.22,-720,h*.7,250,gr('#4a4a3a'),'rx="44"')+rect(h*.52,-720,h*.7,250,gr('#4a4a3a'),'rx="44"');
const tiras=h=>L(`M${-h*.5} -756 L${-h*.56} -540 M${h*.5} -756 L${h*.56} -540`,'#3a3a2a',26);
const delantal=c=>h=>P(`M${-h*.46} -660 L${h*.46} -660 L${h*.66} -300 L${-h*.66} -300Z`,gr(c))+L(`M${-h*.42} -660 L-46 -766 M${h*.42} -660 L46 -766`,c,14);
const bolsillo=h=>rect(h*.16,-650,64,70,'#000','opacity=".14" rx="4"');
const mascara=()=>P('M-92 -10 Q0 22 92 -10 L80 96 Q0 136 -80 96Z','#14161a')+P('M-96 -40 Q-100 -152 0 -156 Q100 -152 96 -40 Q50 -70 0 -70 Q-50 -70 -96 -40Z','#14161a');
const sombrero=()=>P('M-150 -72 Q0 -130 150 -72 Q0 -46 -150 -72Z','#7a5a30')+P('M-78 -90 Q-72 -188 0 -190 Q72 -188 78 -90 Q0 -118 -78 -90Z','#8a6a3a')+L('M-78 -96 Q0 -124 78 -96','#2a1c10',12);
const cicatrizCara=()=>L('M-62 -66 L-48 -20 L-40 40 L-34 104','#e0a890',7)+L('M-70 -44 l30 6 M-62 30 l28 2','#b07060',4);
const lentes=()=>`<g fill="#cfe3f0" fill-opacity=".14" stroke="#3a3430" stroke-width="5"><circle cx="-36" cy="-5" r="27"/><circle cx="36" cy="-5" r="27"/></g>`+L('M-9 -7 Q0 -13 9 -7','#3a3430',5);
const bigote=c=>()=>P('M-42 58 Q-18 36 0 46 Q18 36 42 58 Q18 60 0 56 Q-18 60 -42 58Z',c);
const gorraMil=()=>P('M-100 -74 Q-96 -176 0 -178 Q96 -176 100 -74 Q0 -106 -100 -74Z','#3a4228')+P('M-80 -82 Q0 -106 80 -82 Q92 -56 0 -66 Q-92 -56 -80 -82Z','#22261a')+'<circle cx="0" cy="-132" r="12" fill="#d8b850"/>';
const gorraCivil=()=>P('M-102 -66 Q-100 -168 0 -170 Q100 -168 102 -66 Q0 -100 -102 -66Z','#7a2a2a')+P('M-20 -92 Q90 -96 134 -60 Q70 -62 -20 -76Z','#5a1c1c');
const junta=(...f)=>(h,d)=>f.map(x=>x(h,d)).join('');
const F={
 julian:{n:'Julián «Super Kid»',piel:'#b87a4a',pelo:'#17110d',corte:'revuelto',edad:'joven',ancho:80,ment:108,ropa:'#2f4a6a',traje:'capucha',pantalon:'#4a4234',botas:'#4a3222',hombros:128,espalda:vara,encima:correa,d:'18 años. Estudia Derecho y lleva a la espalda una vara de metal gris.'},
 beto:{n:'Beto Ríos',piel:'#a86a42',pelo:'#1a120c',corte:'corto',barba:'corta',ancho:86,ropa:'#7a6a48',pantalon:'#3a3a30',botas:'#2a2018',hombros:142,encima:bolsillo,d:'Once años cortando plátano en la finca La Esperanza.'},
 anselmo:{n:'Viejo Anselmo',piel:'#9a6444',pelo:'#c8c8c4',corte:'calvo',barba:'corta',barbaC:'#d0d0cc',ancho:80,ropa:'#c8c0a8',pantalon:'#4a4438',hombros:128,d:'Treinta años en la finca sin levantar la voz.'},
 limpia:{n:'El de la camisa limpia',piel:'#d8a882',pelo:'#2a221c',corte:'liso',ancho:80,ojos:'#2a3a4a',ropa:'#eef0f2',traje:'',pantalon:'#2a3038',botas:'#0c0c0e',hombros:130,encima:h=>L('M0 -760 V-440','#b8c0c8',6)+[0,1,2,3].map(i=>`<circle cx="12" cy="${-690+i*64}" r="7" fill="#8a949e"/>`).join(''),d:'Camisa limpia, botas limpias y una caja metálica.'},
 armado:{n:'Hombre armado',piel:'#a87050',pelo:'#14100c',corte:'rapado',barba:'corta',ropa:'#3a4432',pantalon:'#2c3228',botas:'#141414',hombros:146,encima:junta(chaleco('#2a3024'),h=>L(`M${-h*.9} -520 L${h*.8} -660`,'#14161a',34)+L(`M${-h*.2} -570 l20 90`,'#14161a',24)),d:'Llegó en el camión sin placa.'},
 nina:{n:'Yuliana',piel:'#b07448',pelo:'#17100c',corte:'trenzas',edad:'nino',fem:1,ropa:'#c8603a',falda:'#3a5a7a',acento:'#e0b040',d:'Siete años. Hija de la cocinera de la finca.'},
 tray:{n:'Tray',piel:'#d8ac88',pelo:'#2a1a14',corte:'recogido',edad:'joven',fem:1,ancho:76,ment:104,ojos:'#4a6a6a',ropa:'#2a3a5a',falda:'#22304a',hombros:108,encima:h=>P('M-44 -778 L0 -706 L44 -778 Q0 -748 -44 -778Z','#eef0ee')+L('M0 -706 L0 -640','#8a2a2a',16),d:'15 años. Interna. Anota en un cuaderno lo que no entiende.'},
 marcela:{n:'Marcela',piel:'#c8946c',pelo:'#17100c',corte:'largo',edad:'joven',fem:1,ropa:'#2a3a5a',falda:'#22304a',hombros:108,d:'La compañera de la cama de al lado.'},
 andres:{n:'Andrés',piel:'#b98054',pelo:'#1c130d',corte:'revuelto',edad:'joven',ancho:80,ropa:'#8a3a32',traje:'abrigo',pantalon:'#2a3a52',hombros:122,d:'18 años. Panadero. Tiene una moto.'},
 casera:{n:'La casera',piel:'#b88060',pelo:'#6a605a',corte:'recogido',fem:1,ancho:86,ropa:'#8a5a7a',falda:'#4a3a4a',hombros:126,encima:delantal('#d8d0b8'),d:'Dueña de la casa del pueblo.'},
 tio:{n:'El tío de Andrés',piel:'#a87450',pelo:'#8a847c',corte:'calvo',barba:'bigote',barbaC:'#6a645c',ancho:92,ropa:'#d8d4c8',pantalon:'#3a3a3a',hombros:150,encima:delantal('#f4f0e4'),d:'Panadero de 52 años, con las manos blancas de harina.'},
 canjur:{n:'Canjur «Can»',piel:'#8a5638',pelo:'#17110d',corte:'rapado',barba:'corta',ancho:90,ment:116,ropa:'#4a5a62',traje:'abrigo',pantalon:'#3a3a34',botas:'#5a4020',hombros:158,d:'40 años. Maestro de obra y de taller. Todos lo quieren.'},
 tecnico:{n:'El técnico',piel:'#c09068',pelo:'#2a1c12',corte:'corto',ropa:'#d87a2a',traje:'overol',pantalon:'#3a4a5a',hombros:128,d:'Ayudante de la obra.'},
 dimitri:{n:'Dimitri',piel:'#e0bc9c',pelo:'#5a4230',corte:'revuelto',palido:1,edad:'joven',ancho:78,ment:108,ojos:'#5a7a8a',ropa:'#a8c0b8',pantalon:'#8aa8a0',botas:'#c8b8a8',hombros:116,d:'23 años. Paciente de Los Álamos. Sabe cosas que nadie le enseñó.'},
 rocio:{n:'Enfermera Rocío',piel:'#c89470',pelo:'#2a1a12',corte:'recogido',fem:1,ropa:'#eef4f4',traje:'bata',ropa2:'#8ac0c0',pantalon:'#dfe8e8',botas:'#eee',hombros:118,d:'Sale de la estación a las siete y diez.'},
 doctora:{n:'La doctora',piel:'#d0a07c',pelo:'#4a2a1a',corte:'liso',fem:1,cara:lentes,ropa:'#eef0f4',ropa2:'#7a4a6a',traje:'bata',pantalon:'#3a3a48',hombros:116,d:'Psiquiatra del hospital.'},
 paciente:{n:'Paciente',piel:'#b07c5c',pelo:'#b8b4ac',corte:'corto',barba:'corta',barbaC:'#c0bcb4',ropa:'#a8c0b8',pantalon:'#8aa8a0',hombros:120,d:'Lleva allí desde antes de que Dimitri naciera.'},
 fabian:{n:'Fabián',piel:'#c89c7c',pelo:'#3a2c22',corte:'liso',palido:1,ropa:'#b8c4cc',pantalon:'#8a98a8',hombros:118,d:'Repite siempre la misma frase.'},
 tendero:{n:'El tendero',piel:'#c08860',pelo:'#2a1c14',corte:'calvo',barba:'bigote',ancho:100,ment:120,ropa:'#d8b040',pantalon:'#3a3a34',hombros:170,d:'Ve televisión en su tienda de esquina.'},
 cicatriz:{n:'El de la cicatriz',piel:'#b27a5a',pelo:'#14100e',corte:'corto',ancho:86,ment:120,ojos:'#1a1210',ropa:'#6a2a2a',pantalon:'#22242a',botas:'#101010',hombros:162,encima:cuadros('#1a1010'),cara:cicatrizCara,d:'Alto. Una cicatriz de la ceja a la mandíbula. Tiene una gema en la mano.'},
 muneca:{n:'El joven de la muñeca',piel:'#c89470',pelo:'#3a2416',corte:'revuelto',edad:'joven',ropa:'#2a6a5a',traje:'capucha',pantalon:'#2a2e3a',hombros:122,encima:h=>gema(h*.93+10,-444,14),d:'Muestra la gema de su muñeca sin disimulo.'},
 silbador:{n:'El de las manos en los bolsillos',piel:'#a86c48',pelo:'#0e0a08',corte:'rapado',ropa:'#3a3a44',traje:'abrigo',pantalon:'#1c1e24',hombros:134,d:'Silba. No se le ve ninguna gema.'},
 vecina:{n:'La vecina',piel:'#c89c7c',pelo:'#5a5048',corte:'largo',fem:1,ropa:'#7a5a8a',hombros:112,d:'Mira desde la ventana del segundo piso.'},
 elvira:{n:'Doña Elvira',piel:'#d0a488',pelo:'#dcdad6',corte:'recogido',fem:1,ancho:80,ropa:'#8a6a8a',traje:'poncho',ropa2:'#a888a0',falda:'#4a3a4a',cara:lentes,hombros:112,d:'84 años. Manos como raíces.'},
 alma:{n:'Alma',piel:'#b87c54',pelo:'#1a100c',corte:'largo',fem:1,ancho:78,ment:106,ropa:'#3a7a78',pantalon:'#2a3450',hombros:114,d:'Cuida ancianos. Cuando toca a alguien siente un calor en la palma.'},
 hija:{n:'La hija de doña Elvira',piel:'#d8ac8c',pelo:'#6a3a22',corte:'liso',fem:1,ropa:'#c8c0b8',traje:'abrigo',pantalon:'#3a3a44',hombros:118,d:'Contrata y despide desde la cocina.'},
 senora:{n:'La señora de la tienda',piel:'#b47c58',pelo:'#8a8078',corte:'recogido',fem:1,ancho:90,ropa:'#b85a48',falda:'#3a3a4a',hombros:130,d:'Le duele la rodilla.'},
 nestor:{n:'Néstor',piel:'#c89470',pelo:'#2a1c14',corte:'liso',ancho:84,ropa:'#3a6a98',pantalon:'#7a7258',hombros:136,encima:junta(cuadros('#e8eef4'),h=>gema(h*.93+10,-444,12)),d:'Camisa de cuadros, pantalón de dril y un maletín que no abre.'},
 fabio:{n:'Fabio',piel:'#a87450',pelo:'#2a2018',corte:'corto',barba:'corta',ancho:90,ropa:'#4a6a4a',pantalon:'#2a2a30',hombros:146,encima:h=>rect(h*.2,-660,70,30,'#eee'),d:'Unos 40 años. Le falta un diente.'},
 doctor:{n:'El doctor',piel:'#d4a684',pelo:'#8a8684',corte:'liso',canas:1,ancho:82,ojos:'#3a4a5a',ropa:'#7a7e84',traje:'',pantalon:'#24262c',hombros:132,cara:lentes,encima:h=>P('M-46 -778 L0 -716 L46 -778 Q0 -750 -46 -778Z','#e8e8e4'),d:'Unos 50 años. Siempre el suéter gris.'},
 marta:{n:'Marta',piel:'#c8986f',pelo:'#2a1a14',corte:'recogido',fem:1,ropa:'#4a3a58',traje:'abrigo',pantalon:'#2a2a34',hombros:116,d:'45 años. Trabaja con el doctor desde hace nueve.'},
 sombrero:{n:'El hombre del sombrero',piel:'#a06a46',pelo:'#8a8078',corte:'corto',ancho:74,ment:118,ropa:'#7a5a34',pantalon:'#3a3428',hombros:120,encima:junta(cuadros('#2a1c10'),h=>`<circle cx="${-h*.93-14}" cy="-444" r="17" fill="#e8c040"/>`),cara:junta(cicatrizCara,sombrero),d:'Unos 50 años, flaco, con una cicatriz vieja y reloj de oro.'},
 chaleco:{n:'El muchacho del chaleco',piel:'#b47c54',pelo:'#14100c',corte:'rapado',edad:'joven',ropa:'#5a5a4a',pantalon:'#3a3a30',hombros:126,encima:chaleco('#22261e'),d:'Veintitantos, chaleco táctico.'},
 cristian:{n:'Cristian',piel:'#c08a62',pelo:'#2a1a10',corte:'revuelto',edad:'joven',ancho:76,ment:100,palido:1,ropa:'#c8c4b0',traje:'capucha',pantalon:'#3a4a6a',hombros:104,d:'16 años. Lleva nueve días encerrado.'},
 encap1:{n:'Encapuchado',piel:'#a87450',pelo:'#111',corte:'rapado',ropa:'#4a5236',pantalon:'#3a4028',botas:'#111',hombros:146,cara:mascara,encima:chaleco('#2a3020'),d:'Camuflado y con la cara tapada.'},
 encap2:{n:'El otro encapuchado',piel:'#c08a62',pelo:'#111',corte:'rapado',ropa:'#565a3c',pantalon:'#42462c',botas:'#111',hombros:132,cara:mascara,encima:correa,d:'El segundo del camino.'},
 rosalba:{n:'Rosalba',piel:'#a86c48',pelo:'#1a100c',corte:'recogido',fem:1,ancho:88,ropa:'#d87a58',falda:'#4a4a5a',hombros:128,encima:delantal('#7a9a6a'),d:'Tía de Yuliana. Trabaja en la galería.'},
 personeria:{n:'La muchacha de la personería',piel:'#b88058',pelo:'#1a120c',corte:'coleta',fem:1,edad:'joven',ropa:'#e8e8e4',pantalon:'#2a3450',hombros:110,encima:chaleco('#2a5a9a'),d:'Unos 25 años, sola en un segundo piso.'},
 enfermera:{n:'La enfermera',piel:'#9a6444',pelo:'#17100c',corte:'recogido',fem:1,ropa:'#7ac0c0',pantalon:'#5aa0a0',botas:'#eee',hombros:118,d:'La de turno en el puesto de salud.'},
 hernan:{n:'Hernán',piel:'#c09070',pelo:'#c8c4bc',corte:'corto',barba:'bigote',barbaC:'#d0ccc4',ropa:'#d8c8a0',pantalon:'#5a4a3a',hombros:132,cara:lentes,d:'60 años. Tiene una emisora en su casa.'},
 sofia:{n:'Sofía',piel:'#d0a07a',pelo:'#3a2016',corte:'largo',edad:'joven',fem:1,ropa:'#8a3a5a',pantalon:'#2a2a38',hombros:110,d:'Colectiva Mano Abierta.'},
 chivo:{n:'Chivo (Mateo)',piel:'#b88258',pelo:'#2a180e',corte:'revuelto',edad:'joven',ancho:78,ropa:'#e0a830',pantalon:'#33333a',hombros:118,encima:h=>`<g transform="translate(${h*.34},-640)"><path d="M-30 30 Q-36 -10 -24 -30 L-8 -16 L8 -16 L24 -30 Q36 -10 30 30 Q0 46 -30 30Z" fill="#2a2a30"/><circle cx="-10" cy="4" r="4" fill="#e0c040"/><circle cx="10" cy="4" r="4" fill="#e0c040"/></g>`,d:'19 años. Camisa con un gato bordado.'},
 oscar:{n:'El señor Óscar',piel:'#c09068',pelo:'#9a948c',corte:'calvo',ancho:90,ropa:'#cfd8e0',pantalon:'#3a3a40',hombros:142,d:'Unos 50 años. Decide qué sale publicado.'},
 valentina:{n:'Valentina Ríos',piel:'#d4a47e',pelo:'#2a160e',corte:'coleta',fem:1,ropa:'#4a2a1e',traje:'abrigo',pantalon:'#2a3a52',hombros:118,espalda:morral,encima:tiras,d:'32 años. Periodista de La Línea.'},
 panadero:{n:'El panadero',piel:'#b88460',pelo:'#2a1c14',corte:'corto',barba:'bigote',ropa:'#f0ece0',pantalon:'#3a3a3a',hombros:142,encima:delantal('#e8d8c0'),d:'Atiende la panadería.'},
 gente:{n:'Gente',piel:'#b88460',pelo:'#2a1c14',corte:'corto',ropa:'#5a6a7a',pantalon:'#2a2e34',hombros:126},
 gente2:{n:'Gente',piel:'#c89470',pelo:'#4a2a18',corte:'largo',fem:1,ropa:'#8a6a4a',falda:'#3a3a4a',hombros:112},
 kevin:{n:'Kevin',piel:'#b8805a',pelo:'#1a120c',corte:'rapado',edad:'joven',ancho:78,ment:104,ropa:'#4a5236',pantalon:'#3a4028',botas:'#111',hombros:126,encima:chaleco('#2a3020'),d:'19 años. Soldado. Lleva catorce meses en el puesto de control.'},
 sargento:{n:'El sargento',piel:'#a87450',pelo:'#2a2420',corte:'corto',barba:'bigote',ancho:92,ropa:'#4a5236',pantalon:'#3a4028',botas:'#111',hombros:150,encima:junta(chaleco('#2a3020'),h=>L(`M${-h*.9} -640 l34 14 l34 -14`,'#d8c070',8)),d:'El sargento del puesto de control.'},
 comandante:{n:'El comandante',piel:'#c09070',pelo:'#8a847c',corte:'corto',canas:1,ancho:90,ment:118,ropa:'#4a5236',pantalon:'#3a4028',botas:'#111',hombros:150,encima:correa,cara:gorraMil,d:'Llega de madrugada a preguntar qué pasó.'},
 teniente:{n:'El teniente',piel:'#c89470',pelo:'#2a1c12',corte:'corto',edad:'joven',ropa:'#4a5236',pantalon:'#3a4028',botas:'#111',hombros:132,encima:correa,d:'Toma nota de todo lo que le dictan.'},
 coronel:{n:'El coronel',piel:'#c89c7c',pelo:'#b8b4ac',corte:'corto',canas:1,ancho:94,ment:118,ropa:'#3a4430',traje:'',pantalon:'#2e3626',botas:'#0c0c0e',hombros:154,encima:h=>[0,1,2].map(i=>rect(h*.2+i*22,-668,16,16,'#e0b850','rx="3"')).join('')+rect(-h*.92,-752,54,18,'#c8a850')+rect(h*.92-54,-752,54,18,'#c8a850'),d:'Lee los informes a las siete de la mañana.'},
 asistente:{n:'El asistente del coronel',piel:'#b47c54',pelo:'#14100c',corte:'liso',edad:'joven',ropa:'#56603e',pantalon:'#3a4028',hombros:124,cara:lentes,d:'Redacta los comunicados.'},
 ayudante:{n:'El asistente del doctor',piel:'#d0a07c',pelo:'#3a2416',corte:'liso',edad:'joven',ropa:'#cfd8e4',pantalon:'#2a2e38',hombros:122,d:'Avisa por teléfono lo que está pasando.'},
 contacto:{n:'El contacto',piel:'#9a6e50',pelo:'#0e0a08',corte:'rapado',barba:'corta',ropa:'#22252c',traje:'abrigo',pantalon:'#16181c',hombros:140,d:'Contesta cuando el doctor llama.'},
 tronly:{n:'Tronly',piel:'#b07c5c',pelo:'#1a1410',corte:'revuelto',ancho:74,ment:106,ropa:'#8a8a78',traje:'overol',ropa2:'#6a6a5a',pantalon:'#5a5a4c',botas:'#2a2a2a',hombros:122,d:'28 años. Trabajaba en un matadero en Suba. Manos manchadas.'},
 mujerinq:{n:'La mujer del inquilinato',piel:'#c08a62',pelo:'#2a180e',corte:'coleta',fem:1,ropa:'#c8708a',pantalon:'#4a4a62',hombros:118,d:'Abre la puerta en el inquilinato de Suba.'},
 tendera:{n:'La señora de la esquina',piel:'#b88460',pelo:'#5a5048',corte:'recogido',fem:1,ancho:92,ropa:'#5a8a7a',falda:'#3a3a4a',hombros:130,encima:delantal('#d8d0b8'),d:'Atiende una tienda cerca del taller.'},
 mujerchaleco:{n:'La mujer del chaleco',piel:'#c89470',pelo:'#17100c',corte:'coleta',fem:1,ropa:'#3a3e48',pantalon:'#22252c',botas:'#101010',hombros:122,encima:chaleco('#0e1014'),d:'Pelo recogido y chaleco negro.'},
 rapado:{n:'El rapado',piel:'#b47c58',pelo:'#111',corte:'rapado',alto:1.09,ancho:94,ment:122,ropa:'#2a2c30',pantalon:'#1c1e24',botas:'#0c0c0e',hombros:166,d:'Muy alto, con la cabeza rapada.'},
 gorra:{n:'El muchacho de la gorra',piel:'#c89c7c',pelo:'#3a2416',corte:'corto',edad:'joven',ancho:76,ropa:'#4a5a6a',traje:'capucha',pantalon:'#2a2e38',hombros:116,cara:gorraCivil,d:'Cierra los ojos y todo se queda callado.'},
 chucho:{n:'Don Chucho',piel:'#a87048',pelo:'#c8c4bc',corte:'calvo',barba:'bigote',barbaC:'#d0ccc4',ancho:94,ropa:'#d8d4c8',pantalon:'#5a5a52',hombros:146,d:'Arrienda piezas y riega el patio por las noches.'},
 abrigo:{n:'La mujer del abrigo gris',piel:'#d8b090',pelo:'#4a3a30',corte:'recogido',fem:1,ancho:78,ment:108,ojos:'#5a6a74',ropa:'#7a7e86',traje:'abrigo',pantalon:'#2a2c34',hombros:118,d:'Trae una carpeta de cartón y no sonríe.'},
 guante:{n:'El del guante',piel:'#c08a62',pelo:'#14100c',corte:'corto',barba:'corta',ropa:'#33363e',traje:'abrigo',pantalon:'#1c1e24',hombros:148,encima:h=>`<circle cx="${-h*.93-14}" cy="-420" r="34" fill="#08080a"/>`,d:'Lleva un guante negro en la mano derecha.'},
 ramiro:{n:'Ramiro',piel:'#b07c5c',pelo:'#2a2420',corte:'corto',barba:'bigote',ancho:90,ropa:'#4a7a9a',pantalon:'#4a4438',hombros:142,encima:bolsillo,d:'Cuida un bicicletero en el barrio Quiroga.'},
 flash:{n:'Flash',piel:'#9a6444',pelo:'#14100c',corte:'revuelto',edad:'joven',ancho:76,ment:104,ropa:'#5a7a5a',traje:'capucha',pantalon:'#3a3e48',botas:'#d8d8d8',hombros:120,d:'Cubre dos kilómetros en menos de un minuto.'},
 laser:{n:'La de la mirada de rayo',piel:'#c89470',pelo:'#5a1e1a',corte:'largo',fem:1,ojos:'#d8584a',ropa:'#6a3a6a',traje:'abrigo',pantalon:'#2a2a38',hombros:116,d:'Canjur la mandó a buscar.'},
 vecino:{n:'El vecino del balcón',piel:'#c89c7c',pelo:'#5a4a3a',corte:'calvo',ropa:'#a86a4a',pantalon:'#3a3a40',hombros:134,d:'Graba con el teléfono.'},
 mesero:{n:'El mesero',piel:'#b88460',pelo:'#1a120c',corte:'liso',ropa:'#f0ece0',pantalon:'#22242a',hombros:128,encima:delantal('#2a2e38'),d:'Atiende la cafetería de la carretera.'},
 oscarm:{n:'Óscar',piel:'#c08860',pelo:'#2a1a10',corte:'corto',edad:'joven',ancho:80,ropa:'#6aa8b0',pantalon:'#4a8a94',botas:'#eee',hombros:122,cara:lentes,d:'26 años. Auxiliar de enfermería en el turno de noche. Escribe en un cuaderno.'},
 buzo:{n:'El muchacho del buzo gris',piel:'#d0a488',pelo:'#2a1c14',corte:'revuelto',edad:'joven',palido:1,ropa:'#8a8e94',traje:'capucha',pantalon:'#3a3e48',hombros:118,d:'Abre la puerta del apartamento 302.'},
 civil:{n:'El hombre de civil',piel:'#a87850',pelo:'#14100c',corte:'corto',barba:'bigote',ancho:88,ropa:'#5a5248',traje:'abrigo',pantalon:'#2a2c30',hombros:146,d:'No pide café.'},
 cansado:{n:'El hombre del vaso de agua',piel:'#c8986f',pelo:'#8a8078',corte:'calvo',barba:'corta',barbaC:'#a8a09a',palido:1,ropa:'#b8b0a0',pantalon:'#4a4a52',hombros:132,d:'Ojos cansados. Espera sentado en un comedor.'},
 soldado:{n:'Soldado',piel:'#b47c54',pelo:'#14100c',corte:'rapado',ropa:'#4a5236',pantalon:'#3a4028',botas:'#111',hombros:132,encima:chaleco('#2a3020')}
};
F.alma.espectro=1;F.muneca.gemaPos=1;
F.julianyeso={...F.julian,encima:junta(correa,h=>L(`M-40 -770 L${h*.62} -560`,'#d8d4c8',20)+P(`M${-h*.42} -596 L${h*.8} -590 L${h*.8} -512 L${-h*.42} -522Z`,gr('#eef0ec'))+L(`M${-h*.16} -594 v70 M${h*.16} -592 v74 M${h*.48} -591 v76`,'#c8ccc8',5))};
/* capítulos 17 a 21 */
const venda=h=>`<ellipse cx="${-h*.93-8}" cy="-424" rx="38" ry="44" fill="#b8ae96"/>`+L(`M${-h*.93-44} -440 l70 22 M${-h*.93-42} -414 l68 20`,'#8a8068',7)+L(`M${-h*.9} -470 L${-h*.84} -600`,'#3a3634',46);
const maleta=h=>rect(h*.72,-330,190,230,gr('#7a4a2c'),'rx="20"')+L(`M${h*.72+55} -330 q40 -70 80 0`,'#3a2418',16)+L(`M${h*.72} -215 h190`,'#c8c8c4',14);
const grietas=h=>[[-40,-60],[20,30],[-10,90]].map(([x,y])=>L(`M${x} ${y} l18 22 l-10 20 l22 24`,'#5a5a5e',5)).join('');
const viste=(k,extra)=>({...F[k],...extra,encima:junta(F[k].encima||(()=>''),extra.encima||(()=>''))});
Object.assign(F,{
 mujergema:{n:'La mujer de la gema',piel:'#b8805a',pelo:'#17100c',corte:'recogido',fem:1,ropa:'#5a3a4a',traje:'poncho',ropa2:'#3a2a3a',falda:'#2a2430',hombros:118,encima:h=>gema(h*.93+10,-444,14),d:'Espera junto a la puerta de la caseta del humedal.'},
 narizrota:{n:'El de la nariz rota',piel:'#b47c58',pelo:'#1a1410',corte:'rapado',barba:'corta',ancho:104,ment:116,ropa:'#4a3a30',traje:'abrigo',pantalon:'#1c1e24',hombros:162,cara:()=>L('M-10 -20 l18 34 l-12 30','#8a5038',9),encima:h=>gema(h*.93+10,-444,13),d:'Cara ancha. Espera sentado, con las palmas hacia arriba.'},
 mujerceja:{n:'La mujer de la cicatriz',piel:'#c89470',pelo:'#2a120c',corte:'recogido',fem:1,ojos:'#3a1a10',ropa:'#2a3a34',pantalon:'#1c1e24',botas:'#101010',hombros:122,cara:()=>L('M22 -46 l34 20','#e8b8a0',9),d:'Pelo recogido y una cicatriz en la ceja.'},
 barrendero:{n:'El barrendero',piel:'#a87048',pelo:'#14100c',corte:'corto',edad:'joven',ancho:76,ropa:'#3a4a5a',pantalon:'#2a3038',hombros:118,encima:junta(chaleco('#d8e030','#e8e8e0'),h=>L(`M${h*.95} -690 L${h*1.3} -40`,'#8a6a44',20)+P(`M${h*1.3-60} -60 h120 l20 60 h-160z`,'#c8a040')),d:'Barre hojas mojadas en la calle 13.'},
 trajegris:{n:'El de traje gris',piel:'#d0a07c',pelo:'#3a342e',corte:'liso',ancho:82,ment:114,ropa:'#7a7e86',traje:'',pantalon:'#5a5e66',botas:'#0c0c0e',hombros:148,alto:1.06,encima:h=>L('M-30 -755 L0 -690 L30 -755','#eef0f2',16)+L('M0 -700 V-560','#2a2a30',14)+gema(-h*.93-10,-444,13),d:'Alto. Traje gris y una gema en el dorso de la mano.'},
 trajegris2:{n:'El otro de traje gris',piel:'#b47c54',pelo:'#14100c',corte:'rapado',ancho:90,ropa:'#63676f',traje:'',pantalon:'#4a4e56',botas:'#0c0c0e',hombros:150,encima:h=>L('M-30 -755 L0 -690 L30 -755','#eef0f2',16)+L('M0 -700 V-560','#6a1a1a',14),d:'No muestra las manos.'},
 esquina:{n:'El de la chaqueta negra',piel:'#b98054',pelo:'#17100c',corte:'corto',barba:'corta',ancho:82,ropa:'#17181c',traje:'abrigo',pantalon:'#2a2c32',hombros:138,d:'Apoyado en un poste, mirando hacia el taller.'},
 ramiroc:{n:'Ramiro Cuervo',piel:'#a87450',pelo:'#3a342e',corte:'corto',barba:'bigote',ancho:94,ropa:'#7a5a3a',traje:'abrigo',pantalon:'#3a3a40',hombros:148,d:'45 años. Conductor de reparto con una camioneta blanca.'},
 vecinosp:{n:'Un vecino de San Pedrito',piel:'#b88460',pelo:'#8a847c',corte:'calvo',barba:'bigote',ancho:92,ropa:'#a8b890',pantalon:'#5a4a3a',hombros:138,cara:sombrero,d:'Pregunta por el conductor frente a la emisora.'},
 vozbodega:{n:'Una voz desde adentro',piel:'#6a6a70',pelo:'#111',corte:'rapado',ropa:'#1c1e24',pantalon:'#111',hombros:140}
});
Object.assign(F,{
 betogris:viste('beto',{piel:'#8c8a84'}),
 betoblanco:viste('beto',{piel:'#e4e4de',cara:grietas}),
 tronlyv:viste('tronly',{encima:venda}),
 flashch:viste('flash',{traje:'',encima:junta(chaleco('#d8e030','#eef0e8'),h=>P(`M${-h*1.25} -460 h90 l-8 130 h-74z`,'#b8925a'))}),
 almamaleta:viste('alma',{traje:'abrigo',ropa:'#4a5a62',encima:maleta}),
 oscarbarro:viste('oscarm',{ropa:'#5a6a5a',pantalon:'#4a3a2a',botas:'#5a3a22',encima:junta(correa,h=>rect(h*.4,-520,120,140,gr('#4a4a3a'),'rx="18"'))})
});
/* capítulos 22 a 24 */
const sangre=()=>L('M12 26 q6 18 0 38','#a81818',7);
const conCara=(k,extra)=>{const b=F[k].cara;return viste(k,{...extra,cara:(...a)=>(b?b(...a):'')+sangre()})};
Object.assign(F,{
 jefearmado:{n:'El jefe del grupo',piel:'#a87050',pelo:'#14100c',corte:'rapado',barba:'corta',ancho:92,ropa:'#2c3038',pantalon:'#1c1e24',botas:'#0c0c0e',hombros:156,encima:junta(chaleco('#101216'),h=>L(`M${-h*.9} -520 L${h*.8} -660`,'#0c0d10',34)),d:'Da las órdenes en el galpón de Paloquemao.'},
 muelle1:{n:'Un hombre armado del muelle',piel:'#c08a62',pelo:'#2a1c12',corte:'corto',ropa:'#3a3e48',pantalon:'#22252c',botas:'#101010',hombros:140,encima:chaleco('#16181c')},
 muelle2:{n:'Su compañero',piel:'#9a6444',pelo:'#0e0a08',corte:'rapado',barba:'corta',ropa:'#44403a',pantalon:'#26241f',botas:'#101010',hombros:146,encima:chaleco('#16181c')},
 portero:{n:'El portero',piel:'#b47c58',pelo:'#8a847c',corte:'calvo',barba:'bigote',barbaC:'#8a847c',ancho:90,ropa:'#2a4a6a',traje:'',pantalon:'#1c2a3a',hombros:138,cara:()=>'',d:'Vigila la entrada del edificio de Cedritos.'}
});
Object.assign(F,{
 lasersangre:conCara('laser',{}),
 traysangre:conCara('tray',{}),
 dimitrin:viste('dimitri',{ropa:'#17181c',traje:'abrigo',pantalon:'#2a2c32',botas:'#101010'})
});
D.fichas=F;
/* nombre del que habla en el guion → ficha */
D.NOMBRES={'JEFE ARMADO':'jefearmado','HOMBRE DEL MUELLE':'muelle1','OTRO HOMBRE DEL MUELLE':'muelle2','PORTERO':'portero','MUJER DE LA GEMA':'mujergema','HOMBRE DE LA NARIZ ROTA':'narizrota','MUJER DE LA CEJA':'mujerceja','TRAJE GRIS ALTO':'trajegris','SEGUNDO TRAJE GRIS':'trajegris2','HOMBRE DE LA ESQUINA':'esquina','RAMIRO':'ramiroc','VECINO DE SAN PEDRITO':'vecinosp','VOZ DE LA BODEGA':'vozbodega','KEVIN':'kevin','SARGENTO':'sargento','COMANDANTE':'comandante','TENIENTE':'teniente','CORONEL':'coronel','ASISTENTE':'asistente','AYUDANTE':'ayudante','CONTACTO':'contacto','MUJER DEL INQUILINATO':'mujerinq','TRONLY':'tronly','TENDERA':'tendera','MUJER DEL CHALECO':'mujerchaleco','RAPADO':'rapado','DON CHUCHO':'chucho','MUJER DEL ABRIGO':'abrigo','HOMBRE DEL GUANTE':'guante','FLASH':'flash','VECINO':'vecino','MESERO':'mesero','ÓSCAR':'oscarm','MUJER LÁSER':'laser','MUCHACHO DEL BUZO':'buzo','HOMBRE DE CIVIL':'civil','CAMISA LIMPIA':'limpia','HOMBRE ARMADO':'armado','ANSELMO':'anselmo','SUPER KID':'julian','TRAY':'tray','ANDRÉS':'andres','CASERA':'casera','CANJUR':'canjur','DOCTORA':'doctora','PACIENTE':'paciente','TENDERO':'tendero','HOMBRE DE LA CICATRIZ':'cicatriz','JOVEN DE LA MUÑECA':'muneca','DOÑA ELVIRA':'elvira','ALMA':'alma','HIJA DE DOÑA ELVIRA':'hija','SEÑORA':'senora','NÉSTOR':'nestor','FABIO':'fabio','DOCTOR':'doctor','HOMBRE DEL SOMBRERO':'sombrero','MUCHACHO DEL CHALECO':'chaleco','ENCAPUCHADO 1':'encap1','ENCAPUCHADO 2':'encap2','CRISTIAN':'cristian','TÉCNICO':'tecnico','ROSALBA':'rosalba','BETO':'beto','MUCHACHA DE LA PERSONERÍA':'personeria','ENFERMERA':'enfermera','HERNÁN':'hernan','SOFÍA':'sofia','DIMITRI':'dimitri','CHIVO':'chivo','VALENTINA':'valentina','PANADERO':'panadero','VOZ':'doctor','MARTA':'marta'};
D.dibujar=(id,e)=>D.persona(F[id]||F.gente,e||{});
D.cab=id=>{const f=F[id]||F.gente;return f.edad==='nino'?-650:-888*(f.alto||1)};
})();
