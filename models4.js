/* Sabit/hassas dipçikler, gerçek ölçülü şarjörler, dürbün kapakları. Oranlar yayımlanan ölçülerden ve ürün fotoğraflarının yan görünüşünden; logo yok. */
/* fotoğraf pikseli -> mm (yalnızca mutlak M L H V Q Z) */
const phm=(X,Y)=>d=>{let c='',a=0;return d.replace(/[MLHVQZ]|-?\d*\.?\d+/g,t=>{if(/[A-Z]/.test(t)){c=t;a=0;return t}const h=c=='V'||c!='H'&&a%2;a++;return(h?Y(+t):X(+t)).toFixed(2)+' '})};
const hoop=(b,m,r0,r1,x0,x1,bev=.5,n=64)=>b.sec(m,circ(0,0,r1,n)+circ(0,0,r0,n),x0,x1,bev);
const FX=(f,nt)=>(f.off=[0,0,0],f.nt=nt,f); /* alıcıya yaslanan dipçik; nt: tüp görünmez */
const qd=(b,x,y,z,s=0)=>(s?[s]:[1,-1]).forEach(q=>{b.cyl('steel','z',[x,y,0],7.2,q>0?z-2:-z-1,q>0?z+1:-z+2,.7,32);b.cyl('dark','z',[x,y,0],4.7,q>0?z:-z-1.25,q>0?z+1.25:-z,.1,28)});
const butt=(b,x,y0,y1,hw,t,n=7)=>{b.loft('rubber',[{x:x-t,p:rrp(hw-3,y0+4,y1-4,9)},{x:x-t+1.6,p:rrp(hw-1,y0+1.4,y1-1.4,11)},{x:x-t+4,p:rrp(hw,y0,y1,12)},{x,p:rrp(hw,y0,y1,12)}]);each(y0+10,y1-10,n,y=>b.box('rubber',x-t-1.1,y,0,2.8,n*.5,hw*2-8,.8))};
const wheel=(b,ax,at,r,w,n=20)=>{b.gear('steel',ax,at,r,n,1.3,-w/2,w/2,.9);b.cyl('dark',ax,at,r*.45,-w/2-.4,w/2+.4,.3,24)};

/* ---- PRS GEN3: dolu gövde, dikey LOP ve yatay yanaklık çarkı yan pencerelerde ---- */
PX.mpprs=FX(b=>{
 b.loft('poly',[{x:-374,p:rrp(18.5,-20.5,26,13)},{x:-372,p:rrp(19.5,-21.5,27,14)},{x:-222,p:rrp(19.5,-21.5,27,14)},{x:-206,p:rrp(18.6,-21,25.500,14)},{x:-204.5,p:rrp(17.8,-20,24.500,13)}]);
 b.ex('poly','M-222,-6L-206,-6L-198.5,4V25L-206,29H-222Z',30,3);
 const bd='M-456,-21H-368V26H-300Q-312,28 -318,38L-331,92Q-333,99 -341,100L-456,104Z';
 b.ex('poly',bd+rr(-419,12,16,46,5)+rr(-383,46,43,17,5),37,4);b.ex('dark','M-422,8H-336V66H-422Z',20,.5);
 b.ex('poly','M-452,66H-396L-384,72H-338L-343,95L-452,99Z',40,2.2);
 wheel(b,'y',[-411,35,0],16.5,28,26);wheel(b,'x',[-361,54.500,0],15.5,26,26);
 b.loft('poly',[{x:-419,p:rrp(17,-27,10,12)},{x:-416,p:rrp(19.8,-29,12,14)},{x:-306,p:rrp(19.8,-29,12,14)},{x:-300,p:rrp(18.500,-27.500,10,13)}]);
 two(q=>{b.ex('poly','M-417,-8H-302L-322,26Q-326,33 -334,33H-388Q-396,33 -400,26L-417,-2Z',2.4,1,q*19.300);b.ex('poly','M-408,-2H-316L-331,23H-391Z',.9,.4,q*20.600);each(16,40,24,y=>b.pin('steel',-430,y,2.7,q>0?18:-19.6,q>0?19.6:-18));b.bolt(-346,88,2.6,19.600,q)});
 qd(b,-242,8,19.300);each(-440,-396,44,x=>b.box('dark',x,99.500,0,30,3.500,7,1.500));
 for(const y of[4,64])b.cyl('steel','x',[0,y,0],4.500,-464,-450,.5);b.sec('body',rr(-17.500,-23,35,128,11),-466,-459.500,1.200);butt(b,-466,-25,107,20.500,14.500)},1);

/* ---- PRS GEN2: yanaklık bloğu eğik ön kenarla öne iner, altta kanca ve ray kapağı, tepesi yuvarlak lastik ---- */
PX.mpprs2=FX(b=>{
 b.loft('poly',[{x:-345,p:rrp(17.500,-18,24,11)},{x:-250,p:rrp(17.500,-18,24,11)},{x:-216,p:rrp(17,-17.500,22,12)},{x:-200,p:rrp(16.500,-16.500,30,12)},{x:-198.500,p:rrp(15.500,-15.500,29,11)}]);
 b.ex('poly','M-448,-14H-332L-300,20Q-306,30 -312,44L-317,62Q-318,70 -326,78L-338,92Q-343,97 -352,97L-448,101Z'+rr(-425,38,14,40,4)+rr(-384,66,46,17,6),35,4.500);b.ex('dark','M-428,34H-334V87H-428Z',19,.5);
 b.loft('poly',[{x:-446,p:rrp(18,-28,2,10)},{x:-443,p:rrp(20.500,-30,4,13)},{x:-322,p:rrp(20.500,-30,4,13)},{x:-318,p:rrp(19,-28.500,2,12)}]);
 two(q=>{b.ex('poly','M-444,-12H-319L-312,-6Q-320,12 -332,36L-339,54Q-342,61 -350,61H-392L-404,33H-444Z',2.800,1.200,q*19.600);b.ex('poly','M-434,-4H-330L-347,46H-388L-400,24H-434Z',.8,.35,q*21);for(const[x,y]of[[-438,48],[-438,88],[-328,64]])b.bolt(x,y,3.100,18,q)});
 for(const x of[-410,-372])b.cyl('dark','y',[x,0,0],3.200,29.400,31,.3,24);
 wheel(b,'y',[-418,58,0],15.500,26,22);wheel(b,'x',[-361,74.500,0],15,25,22);
 b.box('poly',-436,99,0,92,5.500,24,1.600);each(-430,-352,10,x=>b.box('dark',x,104,0,4,1.200,23,.3));
 qd(b,-430,12,20,1);b.ex('steel',rr(-300,22,9,14,2)+rr(-297.800,24.500,4.600,9,1.500),38,1.200);
 for(const y of[0,66])b.cyl('steel','x',[0,y,0],4.200,-456,-444,.5);b.sec('body',rr(-17,-24,34,126,10),-455.500,-450,1);
 b.loft('rubber',[{x:-464,p:rrp(16,-22,100,14)},{x:-462,p:rrp(18.500,-26,102.500,16)},{x:-458,p:rrp(19.500,-28,104,17)},{x:-455,p:rrp(19.500,-28,104,17)}]);each(-8,90,14,y=>b.box('rubber',-464.800,y,0,2,3,29,.6))},1);

/* ---- PRS Lite: yan fotoğraftan ölçüldü ---- */
{const M=phm(p=>-215-(511-p)*.5455,p=>(p-272)*.562-21.500);
PX.mplite=FX(b=>{
 b.loft('poly',[{x:-420,p:rrp(17.500,-21,24,12)},{x:-226,p:rrp(18.500,-21.500,26,14)},{x:-224.500,p:rrp(17.500,-20.500,25,13)}]);
 b.ex('poly',M('M55,300H495L497,318L511,322V364L375,367Q352,368 342,376Q325,390 315,418L294,470Q291,478 283,479L55,500Z')+M('M135,387H266Q279,390 278,402L263,444Q260,451 250,452L138,459Q121,458 120,444V402Q121,388 135,387Z')+M('M100,397Q104.500,391 109,397V450Q104.500,456 100,450Z'),28,4.500);
 b.ex('poly',M('M55,290H360V372H330L315,386H128L116,398V460L296,452L290,476L55,497Z')+M('M133,384H270Q282,388 281,402L266,447Q262,455 251,456L136,463Q117,460 117,444V402Q119,385 133,384ZM98,394Q104.500,387 111,394V453Q104.500,460 98,453Z'),35,3);
 b.loft('poly',[{x:-433,p:rrp(17,-23,12,12)},{x:-430,p:rrp(19.600,-25,14,14)},{x:-321,p:rrp(19.600,-25,14,14)},{x:-315,p:rrp(18.300,-23.500,12,13)}]);
 two(q=>{b.ex('poly',M('M113,285H326V292L296,349Q290,359 278,359H132Q113,357 113,340Z'),2.600,1.100,q*19);b.ex('poly',M('M122,296H312L289,343Q285,350 276,350H134Q122,349 122,338Z'),.7,.3,q*20.500);
  for(const[x,y]of[[187,367],[302,366],[82,474],[273,458]])b.bolt(...M(`M${x},${y}`).slice(1).trim().split(/[ ,]+/).map(Number),3.300,17.200,q)});
 b.pin('dark',-360.600,32,4,-17.700,17.700);qd(b,-255.300,15.500,18);qd(b,-446.800,15.500,17.200);
 b.sec('poly',rr(-17.500,-21,35,126,10),-467,-463,1);butt(b,-467,-21.500,107,20,10,5.200)});}

/* ---- MOE Rifle: dolgun sabit dipçik, altta kancalı topuk ---- */
PX.mpmoer=FX(b=>{const bt=x=>{const s=-198.500-x;return s<140?36+s*.115:s<166?52.100+(s-140)**2*.026:s<190?69.700+(s-166)*1.480:105.200},P=(x,i=0)=>{const s=(-198.500-x)/259;return{x,p:rrp(17+s*4-i,-19+i,bt(x)-i,s<.55?15:12,6)}},st=[P(-198.500,1.500)];
 for(let x=-200;x>-457;x-=3)st.push(P(x));b.loft('poly',st.reverse(),.8);b.sec('steel',rr(-15,-17,30,48,14),-199.500,-197,.6);
 b.ex('dark','M-382,96L-359,66L-353,69L-374,99Q-380,103 -382,96Z',26,1.500);b.ex('poly','M-386,97L-358,60L-346,65L-373,103Q-383,108 -386,97Z'+'M-381,96L-358.500,67L-353.500,69.500L-374.500,98.500Q-379,101 -381,96Z',29,1.600);
 qd(b,-421,12,20.300);qd(b,-224,24,17.300);b.ex('steel','M-203,33V44H-212V33Z',11,1);
 two(q=>b.ex('dark','M-447,24L-441,28V92L-447,94Z',.5,.1,q*20.800));b.loft('dark',[{x:-457.500,p:rrp(20.200,-18.200,104.400,11)},{x:-455.500,p:rrp(20.200,-18.200,104.400,11)}]);butt(b,-457,-19,105.500,21,10.500,6)},1);

/* ---- Luth-AR MBA-1: kafes gövde, üçgen yanaklık plakası; yan fotoğraftan ölçüldü ---- */
{const M=phm(p=>-198.500-(p-31)*.5525,p=>(p-281)*.5525-20);
PX.mba1=FX(b=>{
 b.loft('poly',[{x:-430,p:rrp(17.500,-19,15,13)},{x:-215,p:rrp(18,-19.500,15,14)},{x:-204,p:rrp(17,-18.500,14,13)},{x:-200,p:rrp(16,-15,13,12)}]);b.sec('poly',rr(-17,-16,34,46,13),-203,-198.500,1);
 b.ex('poly',M('M31,335H160L196,346H444V492H330L248,478Q236,474 226,466L219,450Q217,440 226,424Q236,402 214,384Q200,372 180,372H33Z')
  +M('M49,349H158V363L49,366ZM205,362H232L272,452L234,458Q228,452 233,438Q246,402 205,362ZM282,392H288V452H284ZM346,455L356,424V455Z')+[280,297,314,331,348,365,382,399].map(x=>circ(-198.500-(x+6-31)*.5525,(468-281)*.5525-20,x>350&&x<390?3.400:2.500,20)).join(''),19,2.500);
 b.ex('poly',M('M358,330H438V462H358Z')+M('M376,407H398Q403,412 398,418H376Q371,412 376,407Z'),27,2);
 two(q=>{each(384,398,7,y=>b.box('poly',...[-198.500-(436-31)*.5525,(y-281)*.5525-20],q*13.800,42,1.700,1.400,.4));each(428,452,6,y=>b.box('poly',-422.300,(y-281)*.5525-20,q*13.800,42,1.500,1.400,.4));for(const x of[402,430]){b.pin('dark',-198.500-(x-31)*.5525,17.500,2.900,q>0?13:-14,q>0?14:-13)}
  b.box('steel',-198.500-(420+12-31)*.5525,(400-281)*.5525-20,q*14.500,13,14,3.500,1.200);b.bolt(-198.500-(420-31)*.5525,(414-281)*.5525-20,3,16,q)});
 /* yanaklık */
 b.loft('poly',[{x:-413,p:rrp(18,-24,-2,11)},{x:-410,p:rrp(20.500,-25,2,13)},{x:-297,p:rrp(20.500,-25,2,13)},{x:-293,p:rrp(18.500,-23.500,0,12)}]);
 b.ex('poly',M('M203,290H420V300L372,352L366,382L336,462H300L250,372L240,342L203,300Z')+M('M304,452L296,436H343L337,452Z'),35,2.400);b.ex('poly',M('M222,302H402L362,344H252Z'),37,.8);
 two(q=>{b.box('steel',-198.500-(309+13-31)*.5525,(400-281)*.5525-20,q*17.500,14,15,3.500,1.200);b.bolt(-198.500-(310-31)*.5525,(415-281)*.5525-20,3,19,q);each(430,444,7,y=>b.box('dark',-360,(y-281)*.5525-20,q*17.600,20,1.200,.6,.1))});
 {const x=-198.500-(178-31)*.5525;b.cyl('poly','z',[x,20.300,0],9.600,-15,15,1.500,40);qd(b,x,20.300,14.600)}
 b.sec('poly',rr(-15.500,-19,31,118,8),-437,-428,1.200);b.sec('poly',rr(-17.500,-20,35,120,9),-448,-439,1.500);for(const y of[2,74])b.cyl('steel','x',[0,y,0],3.500,-441,-425,.4,24);
 b.loft('poly',[{x:-462,p:rrp(17,-17,96,9)},{x:-459,p:rrp(19,-20,100,11)},{x:-447,p:rrp(19,-20,100,11)}]);each(-12,94,9.500,y=>{b.box('rubber',-463,y,0,5,4.500,31,1.100);two(q=>b.box('dark',-460,y+1,q*18.900,8,1.600,.5,.1))})},1);}

/* ---- Genel sabit tipler (kendi çizimim) ---- */
SK.karkas=b=>{b.rev('body',[[-448,15],[-447,16.500],[-206,16.500],[-204,17.800],[-199.500,17.800],[-198.500,16.500]],'x');each(-432,-240,24,x=>two(q=>b.ex('dark',rr(x,-3,14,6,3),.5,.1,q*16.400)));
 b.ex('body','M-452,-19H-436V14H-300L-306,22H-420V84L-318,60L-308,68L-420,100H-452Z',14,1.600);b.ex('body','M-318,20H-304L-306,66H-318Z',14,1.600);
 for(const x of[-396,-330])b.cyl('steel','y',[x,0,0],4,12,32,.5);b.loft('poly',[{x:-420,p:rrp(16,-38,-20,8)},{x:-416,p:rrp(18.500,-39.500,-18,9)},{x:-306,p:rrp(18.500,-39.500,-18,9)},{x:-300,p:rrp(16,-37.500,-20,8)}]);b.gear('steel','z',[-363,-2,0],8,20,1,15,25,1);
 for(const y of[-6,80])b.cyl('steel','x',[0,y,0],4,-464,-448,.5);b.sec('body',rr(-14,-26,28,130,8)+rr(-5,10,10,56,5),-464,-458,1);butt(b,-464,-28,108,19,11)};
SK.agir=b=>{const st=[];for(let x=-198.500;x>-450;x-=4){const s=(-198.500-x)/251;st.push({x,p:rrp(17.500+s*3.500,-19,s<.42?33+s*14:Math.min(98,38.900+(s-.42)*330),13)})}b.loft('poly',st.reverse(),.8);b.loft('poly',[{x:-440,p:rrp(17,-30,-10,10)},{x:-436,p:rrp(20,-32,-8,12)},{x:-300,p:rrp(20,-32,-8,12)},{x:-292,p:rrp(17,-29,-10,11)}]);
 for(const x of[-410,-330]){b.cyl('steel','z',[x,4,0],6.500,-23,23,1,32);b.cyl('dark','z',[x,4,0],3.400,-23.400,23.400,.2,6)}b.box('body',-440,97,0,86,4,22,1.200);each(-434,-364,10,x=>b.box('dark',x,100.300,0,4,1.200,20,.3));b.sec('dark',rr(-19,-18,38,116,11),-452,-446,.6);b.sec('poly',rr(-20.500,-19,41,118,12),-457,-451,1.200);butt(b,-457,-20,101,20.800,12)};

/* ================= Şarjörler =================
   Üst kenar gövde içinde y≈2; toplam boy yayımlanan ölçü. Kavis: sabit yarıçaplı yay (R), eğri y0'da başlar. s: orta çizgi boyu */
const mgeo=(L,R=315,y0=85,xa=-77.500,xb=-15.500)=>{const W=xb-xa,c=(xa+xb)/2,th=R?Math.asin((2+L-y0)/(R+W/2)):0,E=R?y0+R*th:2+L;
 const at=(s,t)=>{const q=(t-.5)*W;if(!R||s<=y0)return[c+q,s];const a=(s-y0)/R;return[c+R*(1-Math.cos(a))+q*Math.cos(a),y0+R*Math.sin(a)-q*Math.sin(a)]};
 const strip=(t0,t1,s0,s1)=>{const f=[],r=[],n=Math.max(1,Math.ceil((s1-s0)/4));for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n;f.push(at(s,t1));r.push(at(s,t0))}return poly([...f,...r.reverse()])};
 return{at,strip,E,W,ang:s=>R&&s>y0?(s-y0)/R:0}};
/* PMAG M3 ailesi: kuyuyu durduran omuz, basamaklı cepler, sırt tırtılları, nokta paneli, ince taban */
function pmagM3(b,L,n,o={}){const g=mgeo(L-7,315,o.y0??85),{strip:S,E}=g,m=o.m||'poly',sh=76;
 b.ex(m,S(0,1,54,sh+4),22.600,1.600);b.ex('poly',S(-.03,1.03,sh,sh+4.500),27,1.300);b.ex('poly',S(-.045,.12,sh-6,sh+4),25,1.500);
 if(E>sh+16){const s0=sh+4,pb=E-(n?24:6),H=(pb-s0-9)/Math.max(n,1);b.ex('poly',S(.01,.99,s0,E),22.400,1.500);let holes='';for(let i=0;i<n;i++)holes+=S(.23,.62,s0+6+i*H,s0+6+(i+1)*H-4.500)+S(.72,.83,s0+6+i*H,s0+6+(i+1)*H-4.500);
  b.ex('poly',S(0,1,s0,E)+holes,25,1.300);for(let i=0;i<n;i++)b.ex('poly',S(.27,.58,s0+9+i*H,s0+6+(i+1)*H-7.500),23.500,.5);
  for(let s=s0+5;s<pb-2;s+=4.700){b.ex('poly',S(-.028,.13,s,s+2.500),25.700,.7);b.ex('poly',S(.9,1.024,s,s+2.500),25.700,.7)}
  if(n){b.ex('poly',S(-.012,1.012,pb+1,pb+3.500),25.900,.7);for(let i=0;i<9;i++)b.ex('poly',S(.16+i*.078,.185+i*.078,pb+6,E-4),25.700,.35)}}
 b.ex('poly',S(-.035,1.045,E,E+2.500),26.500,.8);b.ex('poly',S(-.05,1.075,E+2,E+7),27.600,2);b.ex('poly',S(1.03,1.110,E+2.600,E+6),17,1.200);if(o.win){}return g}
/* USGI alüminyum: preslenmiş kaburgalar kavisi izler, ince taban sacı */
function usgi(b,L,R){const g=mgeo(L-2.500,R,96),{strip:S,E}=g,m='body';b.ex(m,S(0,1,54,E),21.600,2.600);const F=(a,c,s0,s1)=>b.ex(m,S(a,c,s0,s1),23.600,1.050);
 if(R){F(.03,.17,72,E-3);F(.27,.52,72,E-3);F(.6,.79,72,E-3);F(.86,.9,72,E-3);F(.94,1.005,60,E-2)}else{F(.02,.2,70,E-3);F(.29,.54,70,E-3);F(.62,.8,70,E-15);F(.87,.985,60,E-3)}
 b.ex(m,S(0,1,56,69),22.800,.8);b.ex(m,S(-.012,1.012,E-2.800,E),23.400,.5);b.ex(m,S(-.028,1.028,E,E+2),24.200,.7);b.ex(m,S(-.05,-.02,E-4,E+2),13,.6);b.ex(m,S(1.02,1.05,E-4,E+2),13,.6);const p=g.at(E+2,.5),a=g.ang(E);b.cyl('dark','y',[p[0],0,0],3.200,-p[1]-.5,-p[1]+.6,.2,20)}
/* Lancer L5AWM: çelik ağız bileziği, iri piramit doku, yarı saydam gövde seçeneği */
function lancer(b,cl){const g=mgeo(186-7,315,82,-78.500,-14.500),{strip:S,E,at,ang}=g,m=cl?'clear':'poly';b.ex('steel',S(-.005,1.005,50,69),23.300,1.400);b.ex(m,S(0,1,67,E),24,2.200);b.ex('poly',S(-.02,1.02,71,75),25.800,1.100);
 for(let s=84,i=0;s<E-22;s+=7.200,i++)for(let k=0;k<7;k++){const t=.15+k*.105+(i%2?.05:0);if(t>.86)continue;const p=at(s,t);two(q=>b.add(m,new T3.ConeGeometry(4.300,1.800,4,1),new T3.Matrix4().makeTranslation(p[0],-p[1],q*12.700).multiply(new T3.Matrix4().makeRotationZ(ang(s))).multiply(new T3.Matrix4().makeRotationX(q*Math.PI/2)).multiply(new T3.Matrix4().makeRotationY(Math.PI/4)),{crease:.95}))}
 b.ex(m,S(-.01,.075,78,E),25.400,1.200);b.ex(m,S(.925,1.010,78,E),25.400,1.200);for(let s=84;s<E-8;s+=6)b.ex(m,S(.93,1.030,s,s+3),23,.8).ex(m,S(-.03,.07,s,s+3),23,.8);b.ex(m,S(.08,.92,E-17,E-15),25.400,.5);
 if(cl)rounds(b,g,80,E-10);b.ex('poly',S(-.045,1.045,E-1,E+3),27,1.200);b.ex('poly',S(-.01,1.010,E+2.500,E+7),25.900,1.900)}
/* saydam gövdede görünen fişek dizisi (yalnızca görsel) */
function rounds(b,g,s0,s1){for(let s=s0,i=0;s<s1;s+=7.500,i++){const p=g.at(s,.1),tf=new T3.Matrix4().makeTranslation(p[0],-p[1],i%2?3.800:-3.800).multiply(new T3.Matrix4().makeRotationZ(g.ang(s)));b.rev('brass',[[0,4.300],[1,4.700],[1.500,4],[2.500,4],[3,4.700],[31,4.400],[34,3.200],[39,3.200]],'x',[0,0,0],18,tf);b.rev('copper',[[39,2.900],[43,2.500],[48,.9]],'x',[0,0,0],16,tf)}}
/* SureFire 60: standart boyun, altta 42 mm'ye açılan dört sıralı alüminyum gövde */
function sf60(b){const g=mgeo(221-3,420,92,-78,-14.500),{at,E}=g,St=(s,hw,r)=>{const o=at(s,.5),a=g.ang(s),W=g.W/2;return{x:o[1],p:rrp(hw,-W,W,r).map(p=>[p[0],o[0]+p[1]*Math.cos(a),-p[1]*Math.sin(a)])}},tf=new T3.Matrix4().set(0,-1,0,0,-1,0,0,0,0,0,-1,0,0,0,0,1);
 const st=[St(52,11.200,3),St(62,11.200,3),St(66,12.500,3.500),St(82,20,5),St(86,21,5.500)];for(let s=94;s<E;s+=8)st.push(St(s,21,5.500));st.push(St(E,21,5.500));b.loft('body',st,.8,tf);
 for(const[a,c]of[[.1,.3],[.4,.6],[.7,.9]])b.ex('body',g.strip(a,c,90,E-7),43.200,.8);b.ex('body',g.strip(-.015,1.015,E-4,E),43.200,.7);b.loft('body',[St(E,22.200,5),St(E+2.500,22.200,5)],.8,tf);b.ex('body',g.strip(1.010,1.050,E-3,E+2.500),18,.7);b.ex('steel',g.strip(-.02,.02,E-14,E-3),12,.6)}
/* D-60: tambur ekseni namluya paralel; önden bakışta 104 mm çaplı daire, yandan fişek boyunda kutu */
function d60(b){const cy=2+188-52,z0=0;b.ex('poly',mgeo(80,0).strip(0,1,54,cy),23,1.800);b.ex('poly','M-80,74H-12.500L-10.500,92H-82Z',30,3);
 b.rev('poly',[[-86,40],[-85,47],[-82,50.500],[-78,52],[-14,52],[-10,50.500],[-7.500,46],[-7.500,34],[-10,31],[-10,14],[-7,12],[-7,0]],'x',[0,cy,z0],72);
 for(let i=0;i<20;i++){const a=i*TAU/20;b.add('poly',new T3.BoxGeometry(50,2.600,8),new T3.Matrix4().makeTranslation(-46,-cy+Math.sin(a)*51.500,Math.cos(a)*51.500).multiply(new T3.Matrix4().makeRotationX(-a+Math.PI/2)))}
 for(const x of[-73,-21])b.rev('poly',[[x-2,52],[x-1.200,53],[x+1.200,53],[x+2,52]],'x',[0,cy,0],72);
 b.sec('dark',arc(26,38,.55*Math.PI,1.250*Math.PI,20),-86.600,-85.200,.2,new T3.Matrix4().makeTranslation(0,-cy,0));b.sec('poly',arc(23.500,40.500,.5*Math.PI,1.300*Math.PI,24)+arc(26.500,37.500,.56*Math.PI,1.240*Math.PI,20),-88,-85,.6,new T3.Matrix4().makeTranslation(0,-cy,0));
 b.cyl('poly','x',[0,cy,0],15,-90,-84,1.200,40);b.box('poly',-92,cy-26,0,5,30,9,1.500);each(0,5,1,i=>{const a=i*TAU/6+.500;b.cyl('steel','x',[0,cy+Math.sin(a)*45,Math.cos(a)*45],2.300,-86.800,-6.900,.4,18)});each(0,7,1,i=>{const a=i*TAU/8;b.sec('poly',arc(16,30,a,a+.450,5),-10.500,-8.300,.5,new T3.Matrix4().makeTranslation(0,-cy,0))})}
Object.assign(PX,{pm10:b=>pmagM3(b,109,0),pm20:b=>pmagM3(b,142.200,1),pm30:b=>pmagM3(b,190.500,3),pm40:b=>pmagM3(b,246.400,5),pmd60:d60,l5b:b=>lancer(b),l5c:b=>lancer(b,1),sf60});
/* genel tipler: 20'lik polimer düz kaburgalı, 30'luk polimer yatay tırtıllı */
function poly30(b,L,R){const g=mgeo(L-8,R,88),{strip:S,E}=g;b.ex('poly',S(0,1,54,E),23.600,3.200);b.ex('poly',S(-.015,1.015,72,75.500),25.600,1);for(let s=84;s<E-10;s+=8)b.ex('poly',S(.1,.9,s,s+4),25,.9);for(let s=82;s<E-6;s+=8)b.ex('poly',S(-.02,.05,s,s+4),20,.9).ex('poly',S(.95,1.020,s,s+4),20,.9);b.ex('poly',S(-.03,1.050,E,E+8),27,3)}
Object.assign(MG,{m10:PX.pm10,m20:b=>usgi(b,124,0),gi:b=>usgi(b,181,315),m20p:b=>poly30(b,138,0),m30:b=>poly30(b,187,315),cam:PX.l5c,m40:b=>poly30(b,238,315),m60:sf60,tam:d60});

/* ================= Dürbün kapakları =================
   f,B: objektif ucu konumu ve yarıçapı; k,e: göz merceği ucu ve yarıçapı */
const CF={lpvo:[130,17,130,21],lpvo2:[140,20,140,22],durbun:[185,29,185,23],bar18:[129,16.900,130,21.500],razor:[124,15.900,132,23],mk5:[209,33.700,190,22]};
function flip(b,x,r,d,o){const R=r+2.300,X=(a,c)=>d>0?[x+a,x+c]:[x-c,x-a],m=o.m||'poly',eye=d<0;hoop(b,m,r+.15,R,...X(-15,2),.6);hoop(b,m,r-1.600,R+1.100,...X(-.5,2.600),.5);if(o.rub)for(const a of[-12,-8,-4])hoop(b,m,r+.2,R+.8,...X(a,a+1.800),.5);
 const hx=x+d*1.200,hy=-(R+4.200),tf=o.open?rz(d*(o.rub?Math.PI*1.080:Math.PI*.93),hx,hy):null,hs=o.rub?7:9;
 /* menteşe: gövdede iki kulak, kapakta orta mafsal, pim */
 two(q=>b.ex(m,`M${x-d*11},${-R+.8}L${hx-d*3},${hy-2.500}Q${hx},${hy-3.600} ${hx+d*2.400},${hy-1.500}L${hx+d*1.600},${-R+1.500}Z`,3.200,.8,q*(hs-1.600)));b.pin('steel',hx,hy,1.200,-hs-.5,hs+.5);
 b.cyl(m,'z',[hx,hy,0],2.700,-hs+3.800,hs-3.800,.5,24,tf);b.box(m,Math.min(hx,hx+d*3.400)-.2,hy,0,3.700,7.500,(hs-4)*2,.7,tf);
 /* kapak */
 const L=(a,c)=>X(2.700+a,2.700+c);if(o.see){b.sec(m,circ(0,0,R+1,64)+circ(0,0,R-3,64),...L(0,2.600),.7,tf);b.cyl('glass','x',[0,0,0],R-2.800,...L(.8,2),.1,56,tf)}
 else{b.cyl(m,'x',[0,0,0],R+1,...L(0,2.200),.8,64,tf);b.sec(m,circ(0,0,R-1.200,64)+circ(0,0,R-2.600,64),...L(1.800,2.900),.35,tf);if(o.open)b.sec(m,circ(0,0,r-1.900,56)+circ(0,0,r-3.600,56),...L(-1.800,.4),.4,tf)}
 /* açma: göz tarafında yan düğme, objektifte iki kulak */
 if(o.rub){b.ex(m,rr(Math.min(...L(0,4)),R-.5,4,4.500,1.500),13,1,0,tf);each(0,2,1,i=>b.box(m,Math.min(...L(0,4))-.3,R+.5+i*1.400,0,4.600,.6,11,.2,tf))}
 else if(eye&&o.red){const tt=new T3.Matrix4().makeRotationX(-2.150);b.box(m,X(-13,0)[0],-R-6.500,0,13,8,13,2.400,tt);b.box('fiber',X(-10.500,1.800)[0],-R-8,0,12,4,8,1.600,tt)}
 else for(const a of[2.100,-2.100])b.box(m,X(-1,5)[0],-R-4.200,0,5.500,6,7,1.900,new T3.Matrix4().makeRotationX(a).premultiply(tf||new T3.Matrix4))}
const cup=(b,x,r,d,m)=>{const X=(a,c)=>d>0?[x+a,x+c]:[x-c,x-a];hoop(b,m,r+.15,r+2,...X(-18,2),.8);b.cyl(m,'x',[0,0,0],r+2,...X(1,3.400),1.300,64)};
const CP={
 flip:(b,c,o)=>{flip(b,c[0],c[1],1,{open:o,red:1});flip(b,-c[2],c[3],-1,{open:o,red:1})},
 seff:(b,c,o)=>{flip(b,c[0],c[1],1,{open:o,see:1,red:1});flip(b,-c[2],c[3],-1,{open:o,see:1,red:1})},
 lastik:(b,c,o)=>{flip(b,c[0],c[1],1,{open:o,rub:1,m:'rubber'});flip(b,-c[2],c[3],-1,{open:o,rub:1,m:'rubber'})},
 metal:(b,c,o)=>{flip(b,c[0],c[1],1,{open:o,m:'body'});flip(b,-c[2],c[3],-1,{open:o,m:'body'})},
 gecme:(b,c)=>{for(const[x,r,d]of[[c[0],c[1],1],[-c[2],c[3],-1]]){cup(b,x,r,d,'rubber');b.top('rubber',rr(x+(d>0?-9:-3),-6,12,12,4),-r-7,-r-1,1.500)}},
 bikini:(b,c)=>{cup(b,c[0],c[1],1,'rubber');cup(b,-c[2],c[3],-1,'rubber');two(q=>{const P=(x,r)=>({x,p:rrp(1,-4,4,.9,2).map(p=>{const a=.72;return[q*(Math.cos(a)*(r+p[0])-Math.sin(a)*p[1]),Math.sin(a)*(r+p[0])+Math.cos(a)*p[1]]})});const B=c[1]+2.600,e=c[3]+2.600,k=Math.max(24,Math.min(B,e));b.loft('kumas',[P(-c[2]-2,e),P(-c[2]+16,e),P(-c[2]+50,k),P(c[0]-50,k),P(c[0]-16,B),P(c[0]+2,B)],.6)})},
 petek:(b,c)=>{const r=c[1],x=c[0];hoop(b,'body',r-1.300,r+1.900,x-4,x+34,.8);hoop(b,'body',r-1,r+2.600,x-2,x+3,.6);hoop(b,'body',r-1,r+2.600,x+30,x+34,.6);each(0,5,1,i=>hoop(b,'body',r,r+2.300,x+7+i*3.600,x+8.600+i*3.600,.4));let h=circ(0,0,r-.8,56);const p=4.600;for(let i=-9;i<10;i++)for(let j=-9;j<10;j++){const u=(i+(j&1)/2)*p,v=j*p*.866;if(Math.hypot(u,v)<r-3.700)h+=circ(u,v,2.350,6,Math.PI/6)}b.sec('dark',h,x+20,x+27,0)}};
