const KOPYA=async t=>{try{await navigator.clipboard.writeText(t)}catch{const e=document.createElement('textarea');e.value=t;document.body.append(e);e.select();const o=document.execCommand('copy');e.remove();if(!o)throw 0}};
/* Seçenekler: [ad, açıklama, gram] */
const D={
upper:{duz:['Düz üst gövde','Boydan boya ray',610],kaygan:['Düz yanlı','İleri iticisiz',570],a2:['Taşıma kollu','Retro, sabit gez',760],billet:['CNC yekpare','Köşeli, hafifletilmiş',560]},
lower:{std:['Standart alt gövde','Klasik hatlar',430],ambi:['Çift yönlü kumandalı','İki yanda mandal',450],billet:['CNC yekpare','Kanallı şarjör yuvası',470]},
prof:{ince:['İnce','Kalem profil',-140],std:['Standart','Government tipi',0],agir:['Ağır','Kalın duvarlı',330],konik:['Kesintisiz konik','Dibi kalın, ucu ince',-60],basamak:['Hafif basamaklı','Gaz bloğundan sonra ince',-130],oluk:['Oluklu ağır','Kanallı yüzey',180]},
muz:{yok:['Diş koruyucu','Sade uç',20],kafes:['Kuş kafesi','Klasik alev gizleyen',60],catal:['Üç çatallı','Açık uçlu',85],dort:['Dört çatallı','Burgulu, açık uçlu',88],delikli:['Kapalı uçlu, delikli','Üstten delikli',108],komp:['Kompansatör','Yan yarıklı',90],fren:['Kompansatör fren','Yan odacıklı',110],lineer:['Doğrusal kovan','Öne yönlendirir',130],susk:['Kısa susturucu','Kompakt gövde',330],sus:['Uzun susturucu','Tam boy gövde',470]},
kilif:{yok:['Kılıfsız','',0],sargi:['Bağcıklı sargı','İnce ısı kumaşı',50],kemer:['Kayışlı kumaş','Kalın dolgulu',150],polimer:['Sert polimer','Havalandırmalı kabuk',270]},
hg:{mlok:['İnce M-LOK','Uzun oval yuvalar',16],key:['KeyMod','Anahtar delikli',16],yaris:['İskelet yarış','Büyük boşaltmalar',11],quad:['Dört raylı','Klasik operatör',26],karbon:['Karbon fiber','Örgü dokulu',12],klasik:['Yuvarlak nervürlü','A2 tipi, arpacıklı',14],uclu:['Üçgen','A1 tipi, arpacıklı',15],poli:['İnce polimer','Oturtmalı, arpacıklı',27]},
optic:{yok:['Optik yok','',0],mini:['Mini kırmızı nokta','Açık yansıtıcı',45],tup:['Tüp kırmızı nokta','Mikro, kapalı',110],holo:['Holografik','Geniş pencere',320],prizma:['4× prizmatik','Sabit büyütme',430],lpvo:['1–6× değişken','LPVO',480],lpvo2:['1–10× değişken','LPVO, uzun',590],durbun:['5–25× dürbün','Uzun menzil',950],holo2:['Uzun holografik','Boyuna çift pil',326],acik:['Geniş açık yansıtıcı','Çerçeveli pencere',140],tup2:['Uzun tüp kırmızı nokta','Tam boy',330],prizmak:['1.5× mini prizmatik','Kısa gövde',145],termal:['Termal','Kalın gövde',820]},
mount:{alcak:['Alçak tek parça','Dolu gövde, kısa',45],taban:['Alçak taban','Optik boyunca oturur',70],ahalka:['Alçak halkalar','İki ince ayak',60],kons:['Öne uzatmalı','Konsol, tek parça',170],qd:['Hızlı sökülür','Mandallı tek parça',210],halka:['Ayrı halkalar','İki bağımsız ayak',130],isk:['İskelet yükseltici','Boşaltmalı, hafif',110]},
buis:{yok:['Yok','',0],inik:['Katlanır, inik','Yedekte bekler',90],kalk:['Katlanır, kalkık','Kullanıma hazır',90],ofs:['45° açılı','Yana yatık',95]},
stock:{m4:['Teleskopik klasik','6 konumlu',270],ince:['Modern ince','Eğimli yanaklık',330],a2:['Sabit tam boy','Tüfek tipi',420],hedef:['Ayarlı hedef','Yanaklık ve taban',880],isk:['İskelet','En hafif',160],pdw:['PDW tel dipçik','Kısa, sürgülü',390],genis:['Geniş yanaklık','Yan saklama tüplü',300],kompakt:['Kompakt','Kısa, hafif',215],tup:['Çıplak tüp','Köpük kılıflı',90],karkas:['Karkas hassas','Sabit, ayarlı yanaklık',620],agir:['Ağır sabit','Dolu gövde, düz taban',900]},
grip:{a2:['Klasik','Parmak çıkıntılı',85],ergo:['Ergonomik','Dolgun, sırtlı',95],dik:['Dik açılı','Kısa çekiş mesafesi',80],isk:['İskelet alüminyum','Boşaltmalı',60],kauc:['Kauçuk, parmak yuvalı','Kunduz kuyruklu',100],hedef:['Hedef kabzası','Avuç destekli',140]},
fg:{yok:['Yok','',0],dik:['Dikey tutamak','Tam boy',90],kisa:['Kısa dikey','Küt',60],acili:['Açılı tutamak','Eğimli rampa',70],stop:['El durdurucu','Minimal',25],oluk:['Parmak yuvalı dikey','Ray montajlı',85],pod:['Ayaklı tutamak','Ayaklar açık',217],bipod:['İki ayak','Açık konumda',390]},
mag:{m10:['10’luk','Kısa, düz',90],m20:['20’lik alüminyum','Düz, kaburgalı',90],m20p:['20’lik polimer','Düz, yatay tırtıllı',110],m30:['30’luk polimer','Kavisli, yatay tırtıllı',140],cam:['30’luk şeffaf','Çelik ağızlı, yarı saydam',127],gi:['30’luk alüminyum','Kavisli, kaburgalı',115],m40:['40’lık polimer','Uzun kavis',185],m60:['60’lık dört sıralı','Dar boyun, kalın gövde',181],tam:['60’lık tambur','Önden yuvarlak',581]},
kapak:{yok:['Kapak yok','',0],flip:['Flip-up','Yaylı polimer',45],seff:['Şeffaf flip-up','İçinden görülür',45],lastik:['Lastik flip-up','Lastik gövde, alttan tırnak',60],metal:['Metal flip-up','Alüminyum, dişli tip',85],gecme:['Geçme kapak','Esnek, elle çekilir',40],bikini:['Bikini','İki kapak, lastik bant',35],petek:['Petek önleyici','Objektif ucunda, parlama keser',55]},
acc:{yok:['Yok','',0],fener:['Fener','Yan montaj',150],lazer:['Lazer kutusu','Üst ray',220],ikisi:['Fener ve lazer','',370]}};
const AB={yok:0,fener:1,lazer:2,ikisi:3};
const LOW={alcak:1,taban:1,ahalka:1},MH=s=>LOW[s.mount]&&+s.mh>1.6?'1.42':s.mh;
const HT={'1.42':['1.42″','tam hizalı',36],'1.57':['1.57″','alt üçte bir',40],'1.93':['1.93″','yüksek',49],'2.26':['2.26″','çok yüksek',57]};
const PT={upper:'Üst gövde',lower:'Alt gövde',barrel:'Namlu',hg:'El kundağı',stock:'Dipçik',tube:'Dipçik tüpü',grip:'Kabza',mag:'Şarjör',optic:'Optik',kapak:'Dürbün kapağı',mount:'Mount',fg:'Aksesuar',kilif:'Kılıf'};
const CL={sus:186,susk:126},isCan=s=>s.muz in CL,canF=s=>{const p=pro(s,'muz');return p&&p.mm?Math.max(.78,Math.min(1.28,p.mm/CL[s.muz])):1},canL=s=>isCan(s)?(CL[s.muz]-22)*canF(s):0;
const kLen=s=>{const p=pro(s,'kilif');return Math.round(p&&p.fix?Math.min(p.mm,canL(s)+8):canL(s))};
const ml=s=>s.barrel*IN-14,hl=s=>s.hgl*IN+(classic(s)?14:0),classic=s=>s.hg=='klasik'||s.hg=='uclu'||s.hg=='poli',railY=s=>s.upper=='a2'?61:33;
const fgx=s=>{const e=hl(s);return Math.max(80,Math.min(e-58,70+(e-120)*s.fx))};
const pro=(s,k)=>{const p=PROD[s.pid?.[k]];return p&&p.k==k&&p.t==s[k]?p:null};
const PIV={muz:[0,0,0],stock:[-238,0,0],grip:[-155,-53,0],fg:[0,0,0],optic:[0,0,0],acc:[0,0,0]},AX={x:0,y:1};
function fitP(s,k,q){const p=pro(s,k);if(!p||!p.mm||!Eng||!q)return;const n=Eng.size(q)[p.ax],f=Math.max(.78,Math.min(1.28,p.mm/n)),c=[1,1,1];c[AX[p.ax]]=f;q.scl=c;q.off=q.off.map((v,i)=>v+PIV[k][i]*(1-c[i]))}
const hgBot=(s,x)=>{const e=hl(s),t=Math.max(0,Math.min(1,(x-23)/(e-23)));return{quad:33,karbon:23,klasik:32.4-6.4*t,uclu:32-6*t,poli:30.5-3.5*t}[s.hg]??22.5};
/* kendi tabanlı optikte (EOTECH tipi) alçak mount kısıtı yok */
const mhO=s=>oi(s).own?s.mh:MH(s);
const oi=s=>{const p=pro(s,'optic');return p&&PI[p.id]||OI[s.optic]};
/* katalog ürünü seçiliyse genel gövdenin yerine ürünün kendi modeli */
function own(s,o){const e=hl(s);for(const k of['stock','grip','fg','optic','muz','hg','mount','acc','mag']){const p=pro(s,k),F=p&&PX[p.id];if(!F)continue;if(F.off&&F.nt){const i=o.findIndex(q=>q.key=='tube');if(i>=0)o.splice(i,1)}if(k=='mount'&&oi(s).own)continue;const q=o.find(q=>q.c==k&&q.key!='tube'&&(k!='acc'||q.key=='fener'));if(!q)continue;q.key='p'+p.id+(k=='hg'?e:k=='mount'?(s.pid.optic||'')+s.optic+HT[MH(s)][2]:'');q.fn=k=='hg'?b=>F(b,e):k=='mount'?b=>F(b,oi(s),HT[MH(s)][2]):b=>F(b);if(k=='acc')q.acc=1;if(F.off)q.off=[...F.off]}}
const capF=s=>{if(s.optic=='yok')return null;const p=pro(s,'optic');return p&&PX[p.id]?CF[p.id]||null:CF[s.optic]||null};
function parts(s){const o=parts0(s);own(s,o);for(const k of['stock','grip','fg','optic','muz'])fitP(s,k,o.find(q=>q.c==k&&q.key!='tube'));fitP(s,'acc',o.find(q=>q.key=='fener'||q.acc));const c=capF(s);if(s.kapak!='yok'&&c){const q=o.find(q=>q.c=='optic'),op=s.kst!='kapali';o.push({c:'kapak',pk:'kapak',paint:s.paint.kapak,key:['kp',s.kapak,op,...c].join(),fn:b=>CP[s.kapak](b,c,op),off:[...q.off],scl:q.scl})}return o}
function parts0(s){const m=ml(s),e=hl(s),cl=classic(s),o=[],add=(c,p,key,fn,off=[0,0,0])=>o.push({c,pk:p,paint:s.paint[p],key,fn,off});
 const gx=cl?e+6:s.barrel<10?130:s.barrel<12?178:s.barrel<16?200:s.barrel<18?245:320,ry=railY(s);
 add('upper','upper','u'+s.upper,U[s.upper]);add('lower','lower','l'+s.lower,LW[s.lower]);
 add('barrel','barrel',['b',m,gx,s.prof,cl].join(),b=>barrel(b,m,gx,s.prof,cl));add('muz','barrel','z'+s.muz,MZ[s.muz],[m,0,0]);if(s.kilif!='yok'&&isCan(s)){const L=kLen(s);add('kilif','kilif','k'+s.kilif+L,b=>KF[s.kilif](b,L),[m+3*canF(s)+(canL(s)-L)/2,0,0])}
 add('hg','hg','h'+s.hg+e,b=>HG[s.hg](b,e));
 const fx0={a2:1,karkas:1,agir:1}[s.stock];if(!fx0&&s.stock!='pdw')add('stock','tube','tube',tube);
 add('stock','stock','s'+s.stock,SK[s.stock],[fx0?0:s.stock=='pdw'?18:s.stock=='tup'||s.stock=='hedef'?30:40-s.sp*16,0,0]);if(s.stock=='pdw')add('stock','stock','pdws',pdwSlide,[18-s.sp*14,0,0]);
 add('grip','grip','g'+s.grip,GP[s.grip]);add('mag','mag','m'+s.mag,MG[s.mag]);
 if(s.fg!='yok')add('fg','fg','f'+s.fg,FG[s.fg],[fgx(s),-hgBot(s,fgx(s))+.3,0]);
 if(s.optic!='yok'){const H=HT[mhO(s)][2],x=-105+s.ox;add('optic','optic','o'+s.optic,OP[s.optic],[x,ry+H,0]);add('mount','mount',['n',s.mount,s.optic,pro(s,'optic')?.id,H].join(),b=>oi(s).own?PMT.own(b,oi(s),H):mount(b,s.mount,oi(s),H),[x+(oi(s).dx||0),ry+H,0])}
 if(s.buis!='yok'){if(s.upper!='a2')add('buis','fg','br'+s.buis,b=>BU[s.buis](b,0),[-176,33,0]);if(!cl)add('buis','fg','bf'+s.buis,b=>BU[s.buis](b,1),[e-22,33,0])}
 const a=AB[s.acc];if(a&1)add('acc','fg','fener',AC.fener,cl?[e+18,2,25.5]:[e-52,3,{quad:43.5,karbon:34}[s.hg]||32]);if(a&2&&!cl)add('acc','fg','lazer',AC.lazer,[e-(s.buis=='yok'?44:84),33,0]);
 return o}
const DEF={barrel:14.5,prof:'std',muz:'kafes',kilif:'yok',hg:'mlok',hgl:13,upper:'duz',lower:'std',optic:'holo',kapak:'yok',kst:'acik',mount:'alcak',mh:'1.42',ox:20,buis:'inik',stock:'ince',sp:3,grip:'ergo',fg:'kisa',fx:.6,mag:'m30',acc:'yok',scale:.7,wear:.12,eng:'KB-15',bg:0,env:'studio',name:'',pid:{},paint:{}};
const pnt=(a,o={})=>Object.fromEntries(Object.keys(PT).map(k=>[k,o[k]||a]));DEF.paint=pnt('siyah',{hg:'fde',stock:'fde',grip:'fde',mag:'fde'});
const PRE=[['Elle boyanmış','Yaprak izli sprey, 14.5″',{barrel:14.5,prof:'konik',hgl:13,optic:'prizma',mount:'qd',muz:'sus',kilif:'sargi',stock:'genis',grip:'ergo',fg:'kisa',paint:pnt('hyaprak',{barrel:'siyah',mount:'siyah',fg:'od',grip:'od'})}],
['Susturuculu karabina','Hanson namlu, RC2, Magpul kılıf',{barrel:11.5,prof:'konik',hg:'mlok',hgl:10.5,upper:'duz',lower:'billet',muz:'sus',kilif:'polimer',optic:'holo',stock:'kompakt',sp:2,grip:'ergo',fg:'stop',acc:'fener',pid:{prof:'bah115',upper:'bcmu',lower:'m4e1l',muz:'rc2',kilif:'mpsc',optic:'exps3',stock:'bcm0',grip:'mpgr',mag:'pm30',acc:'m600'},paint:pnt('siyah',{kilif:'fde',hg:'fde',mag:'fde'})}],
['Magpul kurulumu','MOE SL dipçik ve kundak, PMAG',{barrel:16,hg:'poli',hgl:9,optic:'tup',mount:'isk',mh:'1.93',stock:'ince',grip:'dik',fg:'kisa',buis:'kalk',mag:'m30',pid:{hg:'mslm',optic:'t2',mount:'leap193',stock:'mpsl',grip:'mpk2',fg:'mpmvg',buis:'mb3',mag:'pm30'}}],
['DLG kurulumu','TBS Shock, Grip-Pod, EXPS3',{barrel:14.5,hg:'quad',hgl:12.25,optic:'holo',stock:'genis',grip:'kauc',fg:'pod',mag:'m30',acc:'fener',pid:{hg:'ris2',optic:'exps3',stock:'d056',grip:'d123',fg:'d066',mag:'pm30',acc:'m600'},paint:pnt('siyah')}],
['ACOG karabina','MK16, B5 Bravo, TA31',{barrel:14.5,hg:'mlok',hgl:13.5,optic:'prizma',mount:'qd',stock:'genis',grip:'a2',fg:'acili',mag:'m30',pid:{hg:'mk16',optic:'ta31',stock:'b5br',fg:'mpafg',mag:'pm30',buis:'mbp'},paint:pnt('siyah',{hg:'fde',upper:'fde',optic:'siyah'})}],
['Modern karabina','14.5″ namlu, holografik',{}],
['A2 piyade tüfeği','20″, taşıma kollu',{barrel:20,hg:'klasik',hgl:12,upper:'a2',optic:'yok',buis:'yok',stock:'a2',grip:'a2',fg:'yok',mag:'gi',paint:pnt('siyah',{mag:'gri'})}],
['Yakın mesafe','10.5″, dört raylı',{barrel:10.5,hg:'quad',hgl:9,optic:'tup',mount:'qd',mh:'1.93',stock:'m4',sp:2,fg:'dik',acc:'ikisi',muz:'susk',grip:'dik',paint:pnt('siyah',{hg:'fde',upper:'fde'})}],
['Keskin nişancı','18″, dürbün ve iki ayak',{barrel:18,prof:'agir',hg:'mlok',hgl:15,optic:'durbun',mount:'kons',ox:30,buis:'ofs',stock:'hedef',grip:'hedef',fg:'bipod',fx:1,mag:'m20',muz:'sus',paint:pnt('arazi',{optic:'siyah',mount:'siyah',fg:'siyah'})}],
['Yarış','16″, iskelet kundak',{barrel:16,prof:'oluk',hg:'yaris',hgl:15,upper:'billet',lower:'billet',optic:'lpvo',mount:'kons',buis:'ofs',stock:'isk',grip:'isk',fg:'stop',mag:'m40',muz:'fren',paint:pnt('siyah',{barrel:'celik',hg:'kirmizi',lower:'kirmizi',upper:'gri'})}],
['Kompakt PDW','7.5″, tel dipçik',{barrel:7.5,hgl:6.5,optic:'mini',mount:'isk',mh:'1.93',buis:'yok',stock:'pdw',sp:1,grip:'dik',fg:'stop',mag:'m20',muz:'lineer',paint:pnt('gri',{barrel:'siyah',optic:'siyah',mag:'siyah'})}],
['Orman devriyesi','16″, prizmatik',{barrel:16,hg:'karbon',hgl:13,optic:'prizma',mount:'qd',stock:'m4',fg:'acili',acc:'fener',paint:pnt('orman',{optic:'siyah',mount:'siyah',mag:'od',grip:'od'})}],
['Kış','14.5″, kar deseni',{optic:'lpvo',mount:'qd',mh:'1.93',muz:'sus',fg:'dik',paint:pnt('kar',{optic:'gri',mount:'gri'})}]];
const canCap=s=>!!capF(s);
const cl=x=>JSON.parse(JSON.stringify(x)),mk=o=>({...cl(DEF),...cl(o)});
let S=mk({}),tab='set',tgt='all',un=[],re=[],saves=[];
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
const ok=(k,v)=>k=='paint'?v&&Object.keys(PT).every(q=>SOL[v[q]]||CAM[v[q]]):k=='mh'?!!HT[v]:D[k]?Object.hasOwn(D[k],v):typeof v==typeof DEF[k];
const load=o=>{const s=mk({});if(o&&o.paint)o={...o,paint:{...pnt('siyah'),...(o.paint.stock&&!o.paint.tube?{tube:o.paint.stock}:{}),...o.paint}};if(o)for(const k in DEF)if(ok(k,o[k]))s[k]=cl(o[k]);if(!HT[s.mh])s.mh='1.57';s.pid=Object.fromEntries(Object.entries(s.pid||{}).filter(([k,v])=>PROD[v]&&PROD[v].k==k&&PROD[v].t==s[k]));return s};
/* ---------- Kategoriler ---------- */
const TABS=[['set','Hazır setler'],['barrel','Namlu'],['muz','Namlu ucu ve kılıf'],['hg','El kundağı'],['optic','Optik'],['mount','Mount'],['stock','Dipçik'],['grip','Kabza'],['fg','Ön tutamak'],['mag','Şarjör'],['upper','Gövde'],['acc','Aksesuar'],['paint','Kamuflaj']];

const C2T={kapak:'optic',kilif:'muz',lower:'upper',buis:'acc'};
const BGS=[['Stüdyo','#7b7e81','#1f2022',1],['Beyaz','#ffffff','#d2d2d0'],['Açık gri','#dddcd8','#8f8e8a'],['Kum','#c3b393','#6a5a41'],['Haki','#7d8068','#26281f',1]];
const V3=THREE.Vector3,B3=(x0,y0,x1,y1,z=22)=>new THREE.Box3(new V3(x0,-y1,-z),new V3(x1,-y0,z));
let cur=[];
const full=()=>[Eng.bounds(cur),.5,.14];
const focus=()=>{const m=ml(S),e=hl(S),ry=-railY(S),h=HT[S.mh][2];return{barrel:[B3(Math.min(e-50,m-120),-40,m+(S.muz=='sus'?175:S.muz=='susk'?120:70),40),.62,.16],muz:[B3(m-70,-34,m+(isCan(S)?190:80),34,28),.6,.14],hg:[B3(-10,-45,e+30,50),.5,.16],optic:capF(S)?[B3(-130-capF(S)[2]+S.ox,ry-h-(S.kapak!='yok'&&S.kst!='kapali'?capF(S)[1]*3+12:45),-80+capF(S)[0]+S.ox,-30),.62,.2]:[B3(-245+S.ox,ry-h-45,45+S.ox,10),.62,.2],mount:[B3(-190+S.ox,ry-h-28,0+S.ox,5),.55,.12],stock:[B3(-480,-40,-190,115),-.5,.16],grip:[B3(-245,10,-90,150),.35,.02],fg:[B3(20,-40,e+10,S.fg=='bipod'?155:120),.55,-.06],mag:[B3(-130,20,40,S.mag=='tam'?220:S.mag=='m40'?265:215),.5,.05],upper:[B3(-225,-45,10,95),.3,.12]}[tab]||full()};
let an=0;
function go(f){if(!Eng)return;const t=Eng.fit(f[0],f[1],f[2],Eng.aspect()),v=Eng.view;cancelAnimationFrame(an);v.az=((v.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;const a={...v};let da=t.az-a.az;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;t.az=a.az+da;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches||!go.on){go.on=1;Object.assign(v,t);return Eng.inval()}const t0=performance.now(),st=n=>{const k=Math.min(1,(n-t0)/480),q=1-(1-k)**3;for(const p in t)v[p]=a[p]+(t[p]-a[p])*q;Eng.inval(k<1);if(k<1)an=requestAnimationFrame(st)};an=requestAnimationFrame(st)}
/* gravür */
const ec=document.createElement('canvas');ec.width=512;ec.height=128;let dec=null;
function engrave(){const x=ec.getContext('2d');x.clearRect(0,0,512,128);x.fillStyle='#b9babb';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#8f9091';x.font='700 58px "Saira Condensed",sans-serif';x.fillText(S.eng,256,38,490);x.font='600 25px "Saira Condensed",sans-serif';x.fillText('SERİ NO  A-001274',256,86,490);x.fillText('GÖSTERİM MODELİ',256,114,490);
 if(!dec){const t=new THREE.CanvasTexture(ec);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;dec=new THREE.Mesh(new THREE.PlaneGeometry(42,10.5),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.5,metalness:.3,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));dec.userData.c='lower'}
 dec.material.map.needsUpdate=true;dec.position.set(-42,S.lower=='billet'?-43:-54,15.62);Eng.main.add(dec)}
function draw(){const bg=BGS[S.bg]||BGS[0],dk=bg[3],r=document.documentElement.style;r.setProperty('--stage',dk?bg[2]:bg[1]);r.setProperty('--son',dk?'#fff':'#17181a');cur=parts(S);
 if(Eng){Eng.env(S.env);sheet(S.env in HDRI?S.env:'studio');Eng.scale(S.scale);Eng.wear(S.wear);Eng.setBg([bg[1],bg[2]]);for(const k of new Set(Object.values(S.paint)))if(CAM[k])useCamo(k);Eng.fill(cur);engrave();const b=Eng.bounds(cur);$('sL').textContent=Math.round((b.max.x-b.min.x)/10)+' cm'}
 const W=k=>k=='kilif'&&!isCan(S)?0:pg(pro(S,k))??(k=='hg'?D.hg[S.hg][2]*S.hgl:k=='mount'?D.mount[S.mount][2]*(S.optic!='yok'&&!oi(S).own):D[k][S[k]][2]);let w=pg(pro(S,'prof'))??S.barrel*48+D.prof[S.prof][2]*S.barrel/16;for(const k of['kilif','hg','mount','upper','lower','muz','optic','kapak','buis','stock','grip','fg','mag','acc'])w+=W(k);w+=330;
 $('sW').textContent=(w/1000).toFixed(2).replace('.',',')+' kg';$('undo').disabled=!un.length;$('redo').disabled=!re.length}
let tt;const toast=m=>{$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),2600)};
const HL=[6.5,7,9,10.5,12,13,15,17];
function fix(){S.mh=S.optic=='yok'?MH(S):mhO(S);const h0=S.hgl;fix0();S.pid=S.pid||{};const P=pro(S,'hg');if(P&&S.hgl!=P.hgl)delete S.pid.hg;const BP=pro(S,'prof');if(BP&&S.barrel!=BP.bl)delete S.pid.prof;const M=pro(S,'mount');if(M&&(S.mh!=M.mh||S.optic=='yok'||!!OI[S.optic].t!=!!M.f))delete S.pid.mount;for(const k in S.pid)if(!pro(S,k))delete S.pid[k]}
function fix0(){if(S.kapak!='yok'&&!canCap(S)){S.kapak='yok';if(S.pid)delete S.pid.kapak}if(!isCan(S)&&S.kilif!='yok'){S.kilif='yok'}const K=pro(S,'kilif');if(K&&K.fix&&K.mm>canL(S)+10){S.kilif='yok';toast('Kılıf bu susturucudan uzun, çıkarıldı')}const mx=S.barrel-1;if(S.hgl>mx){S.hgl=HL.filter(h=>h<=mx).at(-1);toast(`El kundağı namluya sığması için ${S.hgl}″ yapıldı`)}if(classic(S)&&S.hgl>12)S.hgl=12;if(classic(S)&&S.barrel-S.hgl<2.5){S.hgl=HL.filter(h=>h<=S.barrel-2.5).at(-1)||6.5}
 if(classic(S)&&(S.acc=='lazer'||S.acc=='ikisi')){S.acc=S.acc=='ikisi'?'fener':'yok';toast('Bu kundakta üst ray yok, lazer kaldırıldı')}}
function set(o,refocus){un.push(cl(S));if(un.length>60)un.shift();re=[];Object.assign(S,cl(o));fix();done(refocus)}
function done(f){draw();ui();ls('kk-cur',S);if(f)go(f=='full'?full():focus())}

/* ---------- Panel ---------- */
/* Kart görselleri önceden render edildi: bake/<ışık>.webp, sıra BAKE.ids. Dosya gelmezse kart canlı çizilir */
let jobs=[],jr=0;const TC=new Map,SH={},BI=new Map((typeof BAKE=='undefined'?[]:BAKE.ids).map((k,i)=>[k,i]));
const bakeIds=()=>[...PRE.map((_,i)=>'pre/'+i),...Object.values(PROD).filter(p=>!PI[p.id]||p.k!='mount').map(p=>'p/'+p.id),...Object.keys(D).flatMap(k=>Object.keys(D[k]).filter(v=>v!='yok'||k=='muz').flatMap(v=>k=='mount'?[`mount/${v}/0`,`mount/${v}/1`]:[`${k}/${v}`]))];
function thDef(id){const[a,b,c]=id.split('/');if(a=='pre')return[mk(PRE[b][2]),null];const p=a=='p'?PROD[b]:null,k=p?p.k:a,v=p?p.t:b,f=p?!!p.f:c=='1';
 const s=mk({barrel:16,hgl:9,sp:2,paint:pnt('siyah'),...{muz:{kilif:'yok'},kilif:{muz:'sus'},kapak:{optic:'durbun',kst:'acik'},buis:{upper:'duz',hg:'klasik'},mount:{optic:f?'lpvo':'tup'}}[k],[k]:v,...(k=='mount'?{mh:p?p.mh:LOW[v]?'1.42':'1.57'}:{}),...(p?.bl?{barrel:p.bl}:{}),pid:p?{[k]:p.id}:{}});return[s,{prof:['barrel'],kilif:['kilif','muz'],kapak:['kapak','optic'],mount:['mount','optic']}[k]||[k]]}
function sheet(e){if(SH[e]||!BI.size)return;SH[e]=1;const i=new Image;i.onload=()=>{SH[e]=2;if(S.env==e)ui()};i.onerror=()=>{SH[e]=-1;ui()};i.src=`bake/${e}.webp`}
const cell=(i,n,c,r)=>`background:url(${n}) ${i%c/(c-1)*100}% ${Math.floor(i/c)/(r-1)*100}%/${c*100}% ${r*100}%`;
const thumb=id=>{const e=S.env in HDRI?S.env:'studio';if(!SH[e])sheet(e);const i=BI.get(id);if(i!==undefined&&SH[e]!=-1&&SH[e])return`<i style="${SH[e]==2?cell(i,`bake/${e}.webp`,BAKE.c,BAKE.r):''}"></i>`;jobs.push([id]);return`<canvas data-t="${jobs.length-1}" width="300" height="140"></canvas>`};
const TH=['#dcdcda','#a3a4a6'],shoot=(id,w,h)=>{const[s,c]=thDef(id),ps=parts(s).filter(p=>!c||c.includes(p.c));return Eng.shot(ps,w,h,Eng.fit(Eng.bounds(ps),c?.includes('stock')?.35:.5,.16,w/h,[-.9,.9,-.86,.86]),TH)};
function pump(){jr=0;const j=jobs.find(j=>j&&!j.d);if(!j||!Eng)return;if(!Eng.lit())return jr=setTimeout(pump,60);j.d=1;const el=$('opts').querySelector(`[data-t="${jobs.indexOf(j)}"]`);if(el){let im=TC.get(j[0]);const hit=!!im;if(!im){im=shoot(j[0],600,280);TC.set(j[0],im)}el.getContext('2d').drawImage(im,0,0,300,140);if(hit)return pump()}
 jr=setTimeout(pump,8)}
const card=(k,v,n,d,on,th,dis)=>`<button class="o" data-k="${k}" data-v="${v}" aria-pressed="${on}" ${dis?'disabled':''}>${th}<b>${n}</b>${d?`<small>${d}</small>`:''}</button>`;
let bf='',sub='uc';
const pg=p=>p?p.gi?Math.round(p.gi*kLen(S)/25.4):p.g?p.g+(p.ek||0):null:null;
const strip=(k,v)=>({pid:{...S.pid,[k]:undefined},[k]:v});
const spec=p=>[p.gi?(p.gi/2.54).toFixed(1).replace('.',',')+' g/cm':p.g?p.g+' g':'ağırlık doğrulanmadı',p.len||p.mm?(p.len||p.mm)+' mm':''].filter(Boolean).join(' · ');
function shop(k,c,ch={}){const L=Object.values(PROD).filter(p=>p.k==k);if(!L.length)return'';const B=[...new Set(L.map(p=>p.b))];if(bf&&!B.includes(bf))bf='';const cur=pro(S,k),no=p=>k=='kilif'&&(!isCan(S)||p.fix&&p.mm>canL(S)+10)||k=='mount'&&!!OI[S.optic].t!=!!p.f||k=='hg'&&(p.hgl>S.barrel-1||p.t=='poli'&&p.hgl>S.barrel-2.5);
 return`<h2>Gerçek ürünler</h2>${B.length>1?`<div class="row brands">${['',...B].map(b=>`<button class="c" data-b="${b}" aria-pressed="${bf==b}">${b||'Tümü'}</button>`).join('')}</div>`:''}<div class="grid">${L.filter(p=>!bf||p.b==bf).map(p=>`<button class="o" data-p="${p.id}" aria-pressed="${cur?.id==p.id}" ${no(p)?'disabled':''}>${thumb('p/'+p.id)}<small>${p.b}</small><b>${p.n}</b><small>${spec(p)}</small></button>`).join('')}</div>${L.some(no)?`<p>${k=='mount'?'Soluk mount’lar seçili optiğin gövdesine uymuyor.':k=='kilif'?(isCan(S)?'Soluk kılıf seçili susturucudan uzun.':'Kılıf için önce bir susturucu seç.'):'Soluk kundaklar seçili namludan uzun.'}</p>`:''}${cur?`<p>Seçili: ${cur.b} ${cur.n}, ${spec(cur)}. <a href="${cur.u}" target="_blank" rel="noopener">Kaynağı aç</a></p>`:''}<h2>Genel tipler</h2>`}
const cards=(k,c,ch={},dis=()=>0)=>shop(k,c,ch)+`<div class="grid">${Object.entries(D[k]).map(([v,o])=>card(k,v,o[0],o[1],S[k]==v&&!pro(S,k),v=='yok'&&k!='muz'?'':thumb(`${k}/${v}${k=='mount'?'/'+(oi(S).t?1:0):''}`),dis(v))).join('')}</div>`;
const chips=(k,a,dis=()=>0)=>`<div class="row">${a.map(([v,n])=>`<button class="c" data-k="${k}" data-v="${v}" aria-pressed="${S[k]==v}" ${dis(v)?'disabled':''}>${n}</button>`).join('')}</div>`;
const sl=(k,n,a,b,st)=>`<h2><label for="r-${k}">${n}</label></h2><input type="range" id="r-${k}" data-r="${k}" min="${a}" max="${b}" step="${st}" value="${S[k]}">`;
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const P={
 set:()=>`<div class="grid">${PRE.map((p,i)=>card('pre',i,p[0],p[1],false,thumb('pre/'+i))).join('')}</div><h2><label for="nm">Bu konfigürasyonu kaydet</label></h2><div class="row"><input type="text" id="nm" maxlength="40" placeholder="Bir ad ver" value="${esc(S.name)}"><button class="pri" data-a="save">Kaydet</button></div>${saves.map((s,i)=>`<div class="sv"><button class="c" data-a="open" data-i="${i}">${esc(s.name)}</button><button class="c" data-a="del" data-i="${i}" aria-label="${esc(s.name)} kaydını sil">Sil</button></div>`).join('')}<h2>Dışa aktar</h2><div class="row"><button class="c" data-a="copy">Parça listesini kopyala</button><button class="c" data-a="png" id="png" ${dl?'':'hidden'}>PNG indir</button></div><p>Kayıtlar yalnızca bu tarayıcıda durur. Çizimler parça tipini gösterir, ürünlerin birebir kopyası değildir. Ürün adları ilgili markalara aittir; bu sayfanın markalarla bağı yoktur. Uyumluluk bilgisi içermez.</p>`,
 barrel:()=>`<h2>Uzunluk</h2>${chips('barrel',[7.5,10.5,11.5,12.5,13.9,14.5,16,18,20].map(v=>[v,v+'″']))}${cards('prof',['barrel'])}`,
 muz:()=>`<div class="row" style="margin-bottom:16px">${[['uc','Namlu uçları'],['kilif','Susturucu kılıfları']].map(([v,n])=>`<button class="c" data-u="${v}" aria-pressed="${(sub=='kilif')==(v=='kilif')}">${n}</button>`).join('')}</div>${sub!='kilif'?cards('muz',0,{kilif:'yok'}):`${isCan(S)?'':'<div class="row" style="margin-bottom:16px"><button class="pri" data-a="can">Susturucu tak</button></div>'}${cards('kilif',['kilif','muz'],isCan(S)?{}:{muz:'sus'},v=>v!='yok'&&!isCan(S))}`}`,
 hg:()=>`<h2>Uzunluk</h2>${chips('hgl',HL.map(v=>[v,v+'″']),v=>v>S.barrel-1||classic(S)&&(v>12||v>S.barrel-2.5))}${cards('hg',0,{hgl:Math.min(S.hgl,9),barrel:S.barrel})}`,
 optic:()=>`<div class="row" style="margin-bottom:16px">${[['opt','Optikler'],['kap','Dürbün kapakları']].map(([v,n])=>`<button class="c" data-u="${v}" aria-pressed="${(sub=='kap')==(v=='kap')}">${n}</button>`).join('')}</div>`+(sub!='kap'?cards('optic')+(S.optic=='yok'?'':sl('ox','Ray üzerindeki konum',-50,70,1)):canCap(S)?(['flip','seff','lastik','metal'].includes(S.kapak)?`<h2>Kapak durumu</h2>${chips('kst',[['acik','Açık'],['kapali','Kapalı']])}`:'')+cards('kapak'):'<p>Kapaklar tüp gövdeli dürbünlere takılır (1–6×, 1–10×, 5–25×). Kırmızı nokta, holografik ve prizmatiklerde yok.</p><div class="row" style="margin-top:12px"><button class="pri" data-a="scope">5–25× dürbün tak</button></div>'),
 mount:()=>S.optic!='yok'&&oi(S).own?`<h2>Yükseklik</h2>${chips('mh',[['1.42','Kendi tabanı'],['1.57','+4 mm'],['1.93','+13 mm'],['2.26','+21 mm']])}<p>Bu optik kendi tabanıyla doğrudan raya oturur, ayrı mount gerekmez. İstersen araya yükseltici koyabilirsin.</p>${sl('ox','Ray üzerindeki konum',-50,70,1)}`:S.optic=='yok'?'<p>Mount seçmek için önce bir optik tak.</p><div class="row" style="margin-top:12px"><button class="pri" data-a="toOptic">Optik seç</button></div>':`<h2>Yükseklik</h2>${chips('mh',Object.entries(HT).filter(([v])=>!LOW[S.mount]||+v<1.6).map(([v,o])=>[v,o[0]+' '+o[1]]))}${LOW[S.mount]?'<p>1.93″ ve üstü için aşağıdan yükseltici bir tip seç.</p>':''}${cards('mount',['mount','optic'])}${sl('ox','Ray üzerindeki konum',-50,70,1)}`,
 stock:()=>cards('stock',0,{sp:2})+(['m4','ince','isk','pdw','genis','kompakt'].includes(S.stock)?sl('sp','Uzatma konumu',0,5,1):''),
 grip:()=>cards('grip'),fg:()=>cards('fg')+(S.fg=='yok'?'':sl('fx','Kundak üzerindeki konum',0,1,.02)),mag:()=>cards('mag'),
 upper:()=>`<h2>Üst gövde</h2>${cards('upper')}<h2>Alt gövde</h2>${cards('lower')}<h2><label for="eng">Gravür</label></h2><div class="row"><input type="text" id="eng" maxlength="14" value="${esc(S.eng)}"></div>`,
 acc:()=>`<h2>Fener ve lazer</h2>${cards('acc',0,{hg:classic(S)?'mlok':S.hg},v=>classic(S)&&(v=='lazer'||v=='ikisi'))}<h2>Yedek nişangâh</h2>${cards('buis',0,{upper:'duz',hg:'klasik'})}`,
 paint:()=>{const sw=(v,n,f)=>card('pt',v,n,'',tgt=='all'?Object.values(S.paint).every(q=>q==v):S.paint[tgt]==v,`<i style='background:${f}'></i>`).replace('class="o"','class="o sw"');
  return`<h2>Uygulanacak parça</h2><div class="row">${[['all','Tümü'],...Object.entries(PT)].map(([v,n])=>`<button class="c" data-g="${v}" aria-pressed="${tgt==v}">${n}</button>`).join('')}</div>${[['Elle boyanmış',1],['Baskı desen',0]].map(([h,q])=>`<h2>${h}</h2><div class="grid">${Object.entries(CAM).filter(c=>(c[1][1]=='hp')==!!q).map(([v,o])=>sw(v,o[0],cell(Object.keys(CAM).indexOf(v),'camo/sw.webp',4,6).slice(11))).join('')}</div>`).join('')}${sl('scale','Desen boyutu',.35,1.8,.05)}${sl('wear','Kullanılmışlık',0,1,.05)}<h2>Düz renk</h2><div class="grid">${Object.entries(SOL).map(([v,o])=>sw(v,o[0],o[1])).join('')}</div><h2>Işık ortamı</h2>${chips('env',Object.entries(HDRI).map(([k,v])=>[k,v.n]))}<h2>Sahne rengi</h2>${chips('bg',BGS.map((b,i)=>[i,b[0]]))}`}};
let last='';
function ui(){const p=$('opts'),y=last==tab?p.scrollTop:0,ae=document.activeElement,fk=ae&&p.contains(ae)?ae.id?'#'+ae.id:ae.dataset.k?`[data-k="${ae.dataset.k}"][data-v="${ae.dataset.v}"]`:ae.dataset.g?`[data-g="${ae.dataset.g}"]`:'':'';
 $('tabs').innerHTML=TABS.map(([k,n])=>`<button role="tab" id="t-${k}" aria-selected="${tab==k}" data-tab="${k}">${n}</button>`).join('');jobs=[];clearTimeout(jr);p.innerHTML=P[tab]();
 jr=setTimeout(pump,30);p.scrollTop=y;last=tab;if(fk)p.querySelector(fk)?.focus({preventScroll:true})}
function openTab(t){tab=t;const sx=$('tabs').scrollLeft;ui();$('tabs').scrollLeft=sx;const b=$('t-'+t),w=$('tabs');w.scrollTo({left:b.offsetLeft-w.offsetLeft-w.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});go(focus())}
$('tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b)openTab(b.dataset.tab)};
const NUM=['barrel','hgl','bg'];
$('opts').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const{k,v,a,g,i,p,b:br,u}=b.dataset;if(u){sub=u;bf='';return ui()}if(a=='scope')return set({optic:'durbun',mount:'kons',mh:'1.57',pid:{...S.pid,optic:undefined,mount:undefined}},1);if(a=='can')return set({muz:'sus',pid:{...S.pid,muz:undefined}},1);
 if(br!==undefined){bf=br;return ui()}
 if(p){const q=PROD[p];return set({[q.k]:q.t,pid:{...S.pid,[q.k]:p},...(q.hgl?{hgl:q.hgl}:{}),...(q.mh?{mh:q.mh}:{}),...(q.bl?{barrel:q.bl}:{})},!!q.hgl||q.k=='kapak'||q.k=='muz'||!!q.bl)}
 if(g){tgt=g;return ui()}
 if(k=='pre'){return set({...mk(PRE[v][2]),bg:S.bg,env:S.env,name:PRE[v][0]},'full')}
 if(k=='pt'){return set({paint:tgt=='all'?pnt(v):{...S.paint,[tgt]:v}})}
 if(k)return set({[k]:NUM.includes(k)?+v:v,...(k=='mount'&&LOW[v]?{mh:'1.42'}:{}),...(D[k]?{pid:{...S.pid,[k]:undefined}}:{})},k=='barrel'||k=='hgl'||k=='mh'||k=='kapak'||k=='kst'||k=='muz');
 if(a=='toOptic')openTab('optic');
 if(a=='save'){S.name=$('nm').value.trim()||'Konfigürasyon '+(saves.length+1);const j=saves.findIndex(s=>s.name==S.name);j<0?saves.push(cl(S)):saves[j]=cl(S);ls('kk-saves',saves);ui();toast('Kaydedildi: '+S.name)}
 if(a=='open')set(load(saves[i]),'full');
 if(a=='del'){saves.splice(i,1);ls('kk-saves',saves);ui()}
 if(a=='copy'){try{await KOPYA(list());toast('Parça listesi kopyalandı')}catch{toast('Tarayıcı kopyalamaya izin vermedi')}}
 if(a=='png')png()};
const nm=v=>(SOL[v]||CAM[v])[0];
const lab=k=>{const p=pro(S,k);return p?`${p.b} ${p.n}`:D[k][S[k]][0]};
const list=()=>[S.name||'Konfigürasyon',`Namlu: ${pro(S,'prof')?lab('prof'):S.barrel+'″ '+D.prof[S.prof][0]}`,`Namlu ucu: ${lab('muz')}`,S.kilif!='yok'&&`Susturucu kılıfı: ${lab('kilif')}`,`El kundağı: ${S.hgl}″ ${lab('hg')}`,`Üst gövde: ${lab('upper')}`,`Alt gövde: ${lab('lower')}`,`Optik: ${lab('optic')}`,S.kapak!='yok'&&`Dürbün kapağı: ${lab('kapak')}`,S.optic!='yok'&&`Mount: ${lab('mount')}, ${HT[S.mh][0]}`,`Dipçik: ${lab('stock')}`,`Kabza: ${lab('grip')}`,`Ön tutamak: ${lab('fg')}`,`Şarjör: ${lab('mag')}`,`Fener ve lazer: ${lab('acc')}`,`Yedek nişangâh: ${lab('buis')}`,'Kaplama: '+Object.entries(PT).map(([k,n])=>`${n} ${nm(S.paint[k])}`).join(', ')].filter(Boolean).join('\n');
let live=null;
$('opts').addEventListener('input',e=>{const k=e.target.dataset.r;if(!k)return;if(!live)live=cl(S);S[k]=+e.target.value;draw()});
$('opts').addEventListener('change',e=>{if(e.target.id=='eng')return set({eng:e.target.value.trim()});if(!e.target.dataset.r||!live)return;un.push(live);live=null;re=[];done()});
$('undo').onclick=()=>{if(un.length){re.push(cl(S));S=un.pop();done()}};
$('redo').onclick=()=>{if(re.length){un.push(cl(S));S=re.pop();done()}};
$('rnd').onclick=()=>{const r=a=>a[Math.floor(Math.random()*a.length)],o={};for(const k in D)o[k]=r(Object.keys(D[k]));o.barrel=r([7.5,10.5,12.5,14.5,16,18,20]);o.hgl=r(HL.filter(h=>h<o.barrel-1&&h>o.barrel-7));o.mh=r(Object.keys(HT));o.pid={};o.sp=r([0,1,2,3,4,5]);const a=r([...Object.keys(CAM),...Object.keys(SOL)]),b=r(Object.keys(SOL));o.paint=pnt(a,{optic:'siyah',mount:'siyah',barrel:r(['siyah',b]),mag:b,grip:b});o.name='';set(o);go(full())};
$('fit').onclick=()=>go(full());

/* ---------- Döndür, yakınlaştır, dokun ---------- */
if(Eng){const g=Eng.cv,v=Eng.view,pt=new Map();let mv=0,q=null;
const pan=(dx,dy)=>{const h=2*Math.tan(Math.PI/18)*v.d/g.clientHeight,c=Eng.cam,r=new V3(1,0,0).applyQuaternion(c.quaternion),u=new V3(0,1,0).applyQuaternion(c.quaternion);v.x+=(-r.x*dx+u.x*dy)*h;v.y+=(-r.y*dx+u.y*dy)*h;v.z+=(-r.z*dx+u.z*dy)*h},zoom=f=>v.d=Math.min(7000,Math.max(160,v.d*f));
g.onpointerdown=e=>{cancelAnimationFrame(an);if(!pt.size)mv=0;pt.set(e.pointerId,[e.clientX,e.clientY]);q=null;g.setPointerCapture(e.pointerId)};
g.onpointermove=e=>{const p=pt.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];mv+=Math.hypot(dx,dy);pt.set(e.pointerId,[e.clientX,e.clientY]);
 if(pt.size==1){if(e.buttons&2||e.shiftKey)pan(dx,dy);else{v.az-=dx*.008;v.el=Math.max(-1.3,Math.min(1.45,v.el+dy*.006))}}
 else{const[a,b]=[...pt.values()],n=[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])];if(q){pan(n[0]-q[0],n[1]-q[1]);zoom(q[2]/n[2])}q=n}Eng.inval(1)};
g.onpointerup=e=>{pt.delete(e.pointerId);q=null;if(mv<7&&!pt.size){const h=Eng.pick(e.clientX,e.clientY),c=h?.c;if(!c)return;if(tab=='paint'){tgt=h.k||c;ui();toast('Boyanacak parça: '+PT[tgt])}else{if(c=='kilif')sub='kilif';if(c=='muz')sub='uc';openTab(C2T[c]||c)}}};
g.onpointercancel=e=>{pt.delete(e.pointerId);q=null};g.oncontextmenu=e=>e.preventDefault();
g.addEventListener('wheel',e=>{e.preventDefault();cancelAnimationFrame(an);zoom(Math.exp(Math.sign(e.deltaY)*.1));Eng.inval()},{passive:false});
g.onkeydown=e=>{const k={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key];if(k){e.preventDefault();v.az+=k[0];v.el=Math.max(-1.3,Math.min(1.45,v.el+k[1]));Eng.inval()}else if(e.key=='+'||e.key=='-'){zoom(e.key=='+'?.9:1.1);Eng.inval()}};
$('vr').onclick=()=>go([full()[0],0,.03]);$('vl').onclick=()=>go([full()[0],Math.PI,.03])}
/* ---------- PNG ---------- */
let dl={save:async o=>{const f=new File([o.data],o.filename,{type:'image/png'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]})}catch(e){if(e.name=='AbortError')return}const l=document.createElement('a');l.href=URL.createObjectURL(o.data);l.download=o.filename;document.body.append(l);l.click();l.remove()}};if(Eng)Eng.onEnv(()=>{TC.clear();ui()});
async function png(){try{const h=1500,w=Math.min(2600,Math.round(h*Eng.aspect())),c=Eng.still(w,h);Eng.freeX();Eng.inval();const data=await new Promise(r=>c.toBlob(r,'image/png'));await dl.save({filename:'karabina.png',data})}catch{toast('PNG kaydedilmedi')}}
/* Kamuflaj dokuları önceden boyandı: camo/<ad>.webp, yalnızca kullanılan yüklenir. Dosya gelmezse yerinde boyanır */
async function camoLive(k){if(CAM[k][1]=='hp')return handPaint(k);const i=new Image;i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 240 240">${camo(k)}</svg>`);await i.decode();const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.drawImage(i,0,0,1024,1024);x.globalAlpha=.3;x.fillStyle='#4b4843';x.fillRect(0,0,1024,1024);for(let q=0;q<26000;q++){x.globalAlpha=.05+Math.random()*.1;x.fillStyle=q%2?'#1b1a17':'#b9b3a4';const z=1+Math.random()*3;x.fillRect(Math.random()*1024,Math.random()*1024,z*1.6,z)}return c}
const CT={};function useCamo(k){return CT[k]??=(async()=>{let c;try{c=new Image;c.src=`camo/${k}.webp`;await c.decode()}catch{c=await camoLive(k)}Eng.camo(k,c,CAM[k][1]=='hp');Eng.scale(S.scale);Eng.inval()})()}
document.fonts?.load('700 76px "Saira Condensed"').then(()=>Eng&&dec&&(engrave(),Eng.inval())).catch(()=>{});
const start=d=>{saves=(Array.isArray(ls('kk-saves'))?ls('kk-saves'):[]).map(o=>load(o));S=load(d?.S||ls('kk-cur'));if(TABS.some(t=>t[0]==d?.tab))tab=d.tab;fix();draw();ui();go(d?.tab?focus():full())};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,tab}));hot?.ready?hot.ready(start):start(hot?.data);
window.claude?.use?.('downloads').then(d=>{dl=d;if(d&&$('png'))$('png').hidden=false}).catch(()=>{});
