/* ELCAN optikler, HK parçaları, rail kapakları, arpacık seçeneği. Biçimler Wikimedia Commons fotoğraflarından ölçüldü, boylar yayımlanan ölçülerden; logo yok. */
const tr=(x,y,z=0)=>new T3.Matrix4().makeTranslation(x,-y,z);
/* ---- ELCAN SpecterDR / OS4x: x=+ objektif, optik ekseni y=0, ray y=36 ---- */
function specter(b,{os=0,k=1,r=22,ro=0}={}){const X=v=>v*k,R=r;
 b.rev('body',[[X(-58),17.500],[X(-56),19.500],[X(-20),R-1.500],[X(10),R-1.500],[X(24),R-.700],[X(71),R],[X(72.500),R+.5],[X(76.500),R+.5],[X(76.500),R-2.200],[X(66),R-3.500],[X(66),0]],'x',[0,0,0],72);
 b.rev('lens',[[X(65.500),R-4],[X(66.500),R-4],[X(68.500),0]],'x',[0,0,0],56);
 /* göz merceği: ince siyah boru, içi dişli */
 b.rev('dark',[[X(-52),19],[X(-54),19.900],[X(-75.500),19.900],[X(-76.500),19.300],[X(-76.500),17.900],[X(-60),16],[X(-60),0]].reverse(),'x',[0,0,0],64);each(0,5,1,i=>hoop(b,'dark',16.200+i*.250,18.500,X(-62)-i*2.300,X(-60.800)-i*2.300,.2,48));b.rev('lens2',[[X(-61),0],[X(-60.500),15.500]],'x',[0,0,0],48);
 /* göz tarafındaki eğik halka ve arka ayak */
 b.sec('body',circ(0,0,R+.6,64),X(-59),X(-52),1.800);
 const leg='M-47,8L-55,-4L-60,-6L-63,2Q-65,8 -71,8.500L-78,11.500L-81.500,16V31L-78,34.500H-66L-56,26L-47,16Z';two(q=>{b.ex('body',leg,8,1.600,q*20);b.cyl('body','z',[-70,22.700,0],8.400,q>0?23.500:-24.700,q>0?24.700:-23.500,.5,40);b.cyl('dark','z',[-70,22.700,0],8.900,q>0?22:-24.200,q>0?24.200:-22,.1,40);b.cyl('steel','z',[-70,22.700,0],2.500,q>0?24:-25.200,q>0?25.200:-24,.4,20);for(const[u,v]of[[-3.300,-4],[3.300,4]])b.pin('dark',-70+u,22.700+v,1.200,q>0?24.300:-24.850,q>0?24.850:-24.300)});
 b.ex('body','M-79,17L-66,15L-55,22L-54,30L-62,33H-79Z',33,1.500);
 /* prizma gövdesi */
 b.loft('body',[{x:X(-46),p:rrp(19,-15,18,8)},{x:X(-43),p:rrp(23.500,-17,20,7)},{x:X(-8),p:rrp(23.500,-17,20,7)},{x:X(-3),p:rrp(19,-15,18,8)}]);two(q=>{if(!os){b.ex('body',`M${X(-46)},4L${X(-42)},-1H${X(-9)}L${X(-4)},4V15H${X(-46)}Z`,4,1.500,q*25);b.ex('dark',`M${X(-46)},15H${X(-4)}V19.500Q${X(-5)},21 ${X(-8)},21H${X(-42)}Q${X(-46)},21 ${X(-46)},18Z`,4.200,1,q*25);for(const u of[-44,-6])b.box('body',X(u)-2.500,15.500,q*25.500,5,4.500,4.800,1)}else b.ex('body',rr(X(-46),-15,X(43),31,3),3,1,q*23)});
 two(q=>b.ex('body',rr(X(6),-10,X(48),21,6),2.600,1.200,q*(R-.700)));
 /* üst: ray (DR) ve küçük sabit nişangâh çıkıntıları */
 if(!os||ro){b.box('body',X(-26),-R-3,0,X(60),6,14,1.200);b.rail('body',X(-26),X(35),R+10.500);each(X(-20),X(6),X(24),x=>b.box('dark',x,-R-2.400,0,X(20),3,14.300,.9))}
 else{b.box('body',X(-24),-R+.6,0,X(52),3.500,20,1.200);for(const x of[-18,20])b.pin('dark',0,0,.1,0,.1),b.cyl('steel','y',[X(x),0,0],2.300,R-.200,R+.500,.2,18)}
 b.box('body',X(46),-R-2.500,0,X(14),5,11,1.200);b.box('body',X(-55),-R-2.500,0,X(12),5,11,1.200);if(os)b.box('steel',X(52),-R-6,0,1.600,4.500,1.600,.4);
 /* ön kaide, yükseklik halkası, yay */
 b.box('body',X(-4),15.500,0,X(39),7.500,26,1.800);b.gear('steel','y',[14,0,0],14.500,36,1,-29.500,-24,.8);b.cyl('body','y',[14,0,0],11,-31,-22,.6,40);
 b.box('dark',-46,24,0,46,6,18,1);b.box('body',-60,29.500,0,92,7,27,1.300);
 /* çift hızlı mandal: solda kollar, sağda sıkma somunları */
 clp(b,36,-58,-22);clp(b,36,0,30);for(const x of[-40,15]){b.ex('body',`M${x-14},30.500H${x+7}V42H${x-14}Z`,5,1.200,-16.500);b.ex('body',`M${x+4},31H${x+10}L${x+15},35L${x+27},35.500V42.500H${x+13}L${x+7},37H${x+2}Z`,4.200,1.200,-20);b.cyl('steel','z',[x-3,36,0],3.200,-21.500,-18.500,.5,20);each(x+17,x+25,2.700,u=>b.box('dark',u,36.500,-22.150,.9,5,.4,.05));b.gear('steel','z',[x-3,39,0],5.200,6,.3,13.500,17,.8)}
 /* sağ: aydınlatma düğmesi ve pil kapağı */
 b.cyl('body','z',[X(-24),-2,0],9.500,23,30,1.200,40);b.gear('body','z',[X(-24),-2,0],9.800,22,.8,26,31,.9);b.box('dark',X(-24)-5,-2.700,31.100,10,1.400,.4,.05)}
PX.elcdr=b=>specter(b);PX.elcdr6=b=>specter(b,{k:183/153,r:25.500});PX.elcos=b=>specter(b,{os:1});
for(const k of['elcdr','elcdr6','elcos'])PI[k]={b:36,l:58,t:0,own:1};
/* ---- C79 / M145: kauçuk zırhlı boru, iki ucu kalın yaka, altta kızak ---- */
PX.c79=b=>{const m='rubber';b.rev(m,[[-76,20],[-78,23],[-78,26],[-75,27.500],[-58,27.500],[-52,25.500],[-46,24]],'x',[0,0,0],64);b.rev(m,[[-50,24],[40,24],[48,25.500],[54,28.500],[80,28.500],[84,27.500],[87,26],[87,22.500],[74,20],[74,0]],'x',[0,0,0],64);
 for(let i=0;i<18;i++){if(i%6==5)continue;const a=-1.250+i*TAU/18;b.add(m,new T3.CapsuleGeometry(2.100,68,3,10),new T3.Matrix4().makeTranslation(-4,Math.sin(a)*23.600,Math.cos(a)*23.600).multiply(new T3.Matrix4().makeRotationZ(Math.PI/2)))}
 b.rev('lens',[[73.500,19.500],[74.500,19.500],[77,0]],'x',[0,0,0],48);b.cyl('dark','x',[0,0,0],20,-78.300,-76,.2,48);b.rev('lens2',[[-79,0],[-78.400,16]],'x',[0,0,0],44);
 b.box('steel',6,-27.500,0,2,4,2,.4);b.box('body',-30,-26,0,10,3,9,.8);
 b.ex('body','M-66,23H34L38,30H-60L-66,33Z',22,1.500);b.ex('body','M-84,8H-68L-64,24V36H-86V13Z',30,2);two(q=>{b.cyl('steel','z',[-76,17,0],7,q>0?14:-16.500,q>0?16.500:-14,.6,32);b.box('dark',-82,16.300,q*16.500,12,1.500,.5,.05)});
 b.cyl('body','y',[22,0,0],13,-27,-22,.8,40);b.gear('steel','y',[22,0,0],15.500,40,1.200,-32,-26.500,.8);b.box('body',-66,30,0,98,6.500,24,1.200);clp(b,36,-64,30);
 for(const x of[-52,-12]){b.cyl('steel','z',[x,36,0],4.500,14,20,.6,24);b.ex('steel',`M${x-9},36Q${x-5},31 ${x},31.500Q${x+5},31 ${x+9},36Q${x+5},41 ${x},40.500Q${x-5},41 ${x-9},36Z`,4,1.200,21)}};PI.c79={b:36,l:52,t:0,own:1};

/* ================= HK =================: HK416 yan fotoğrafı, 2,72 px = 1 mm (ray adımından) */
const hkm=phm(p=>(p-1201)/2.72,p=>(p-295)/2.72-33);
PX.hke1=b=>{kas(b,rrp(20,-17.500,29,13),[[-409,.97],[-406,1],[-268,1],[-246,.95],[-233.500,.93],[-232,.88]],.75);
 b.ex('poly',hkm('M88,440H570V462H495Q474,474 467,526H338L172,668H88Z'),15,2);each(0,2,1,i=>two(q=>b.box('poly',-389,38+i*7,q*7.400,26-i*7,1.400,1.200,.3)));b.ex('poly',hkm('M95,450H128V600H172L335,458H372L176,628Q168,634 158,634H95Z'),31,2);
 two(q=>{each(0,13,1,i=>{const x=310-i*11.500,y=474+i*10.300;b.ex('poly',hkm(`M${x-14},${y-4}L${x+24},${y-4}L${x+19},${y+1}L${x-19},${y+1}Z`),1.400,.4,q*15.800)});b.box('dark',-390.500,28.500,q*12.500,42,4.300,1,.2)});
 b.ex('poly',hkm('M100,345L108,322Q122,306 138,318L152,345Z')+hkm('M116,328Q122,320 129,327V336H114Z'),9,1.200);b.ex('dark',hkm('M385,520H436V529H385Z'),12,.6);b.ex('steel',hkm('M455,470H474L468,500H455Z'),14,.8);
 /* dışbükey, üçgen dokulu taban lastiği */
 b.ex('rubber',hkm('M100,325H66Q30,390 20,470Q18,570 38,662L46,668H95L103,600V400Z'),39,5);two(q=>{for(let i=0;i<8;i++){const y=375+i*35,x=26+Math.abs(470-y)*.1;b.ex('rubber',hkm(`M${x+10},${y}L${x+44},${y+15}L${x+10},${y+30}Z`),1.600,.6,q*19.600)}});each(0,16,1,i=>{const y=345+i*18.500,x=25+((y-505)/170)**2*22;b.box('rubber',(x-1201)/2.72-1.700,(y-295)/2.72-33,0,4,3.800,32,1)})};
PX.hkv7=b=>{b.ex('grip',gTop+'L-145.500,83L-149.500,103.500L-144.800,107Q-146.500,111.500 -151.500,111Q-160,128 -166.500,145L-165,150L-168,155.500Q-194,161 -221,157.500L-224,152.500Q-213,122 -199,95Q-187,77 -177,68.500L-173.500,53.500Z',31,10.500);
 two(q=>{b.ex('grip','M-181,76L-157,84L-155,104Q-166,126 -172,146L-214,149Q-205,122 -193,99Z',2,1,q*14.700);b.box('dark',-203,143.500,q*15.400,16,1.500,1,.2)});b.ex('poly','M-168,149L-222,151.500L-222,156Q-194,160.500 -168,155Z',28,2);b.cyl('dark','y',[-195,0,0],8,-159.600,-157,.4,32)};
PX.hk30=b=>{const g=mgeo(190,300,92),{strip:S,E}=g,m='can';b.ex(m,S(0,1,54,E),22.400,2.400);b.ex(m,S(-.01,1.010,56,69),23.200,.8);
 for(const[a,c]of[[.015,.09],[.125,.4],[.47,.73],[.8,.985]])b.ex(m,S(a,c,72,E-1),23.900,.9);two(q=>{for(const t of[.107,.435,.765])b.ex('dark',S(t-.013,t+.013,72,E-2),.3,.05,q*11.250)});
 b.ex(m,S(-.012,1.012,E-1.500,E+3),24.400,1);b.ex('dark',S(.42,.58,E+.5,E+2),24.600,.2)};
/* 9 inç dört raylı: ön ucu pahlı, sağda tutucu vida, önde mandal */
PX.hkffrs=(b,e)=>{const P=[[-12,-24],[12,-24],[20,-14],[20,14],[14,27],[-14,27],[-20,14],[-20,-14]],st=(x,k)=>({x,p:P.flatMap((p,i)=>{const q=P[(i+1)%8];return[0,.33,.67].map(t=>[(p[0]+(q[0]-p[0])*t)*k,(p[1]+(q[1]-p[1])*t)*k])})});
 b.sec('body',poly(P)+circ(0,0,15.500,32),.6,e-9,.8);b.sec('body',poly(P.map(p=>[p[0]*.97,p[1]*.97]))+circ(0,0,15,32),e-10,e-3,2.200);b.loft('body',[st(e-3.500,.94),st(e,.84)],.6);b.cyl('dark','x',[0,0,0],14.800,e-1,e+.250,.1,40);
 b.rail('body',.6,e-5).rail('body',6,e-8,36.500,Math.PI);two(q=>b.rail('body',8,e-10,30,q*Math.PI/2));two(q=>{b.box('body',.8,-13,q*21,9,26,3.500,1.200);b.box('body',22,8,q*20.500,20,13,4,1.300);b.bolt(33,13,4.600,22.500,q);b.box('dark',29.500,12.500,q*24.200,7,1,.4,.05);
  b.ex('steel',`M${e-28},14H${e-10}L${e-6},17L${e-10},20H${e-20}L${e-24},23H${e-28}Z`,3,1,q*21);for(const x of[60,120,180])if(x<e-20)b.top('dark',rr(x,q>0?14.500:-17.500,22,3,1.400),24.700,25.600,.1)})};
PX.hksmr=(b,e)=>{PX.mk16(b,e);two(q=>{b.box('body',1,-13,q*18.300,12,24,3,1);b.bolt(7,-6,2.400,19.800,q);b.bolt(7,4,2.400,19.800,q)});b.box('body',2,19,0,34,8,24,2);b.bolt(12,23,2.600,12,1);b.bolt(26,23,2.600,12,1)};
/* HK alt gövde: köşeli çerçeve kaburgası, kış tetik korkuluğu, resimli emniyet işaretleri */
PX.hklow=b=>{lowerCore(b);b.ex('body','M-79,55V83.500L-129,86.500V81L-85,78.500V55Z',14,1.600);b.ex('body','M-11,64L-8.600,71L-82,84L-81.500,77Z',35,1.600);
 b.ex('body',hkm('M948,428H1140V447H1030Q1020,447 1020,458V535H1003V516H985V498H1003V460Q1003,447 990,447H948Z'),2.600,1,15.600);
 b.ex('fiber',hkm('M782,438H806V446H782Z'),.4,.05,13.050);b.ex('fiber',hkm('M737,472H746V481H737ZM750,472H759V481H750ZM763,472H772V481H763Z'),.4,.05,13.050);b.ex('nickel',hkm('M824,471H847V482H824Z')+hkm('M827,473.500H844V479.500H827Z'),.4,.05,13.050);
 b.pin('steel',...[(793-1201)/2.72,(465-295)/2.72-33],6,-16,15.200);b.ex('steel',hkm('M786,466H800V510L793,520L786,510Z'),4,1.200,15.800);b.ex('steel',hkm('M786,466H800V510L793,520L786,510Z'),4,1.200,-16.500)};
/* HK nişangâhları: arkada tambur, önde koruma halkalı arpacık */
const hkSight=(b,f)=>{if(f){b.box('body',-16,-5,0,32,8,23,1.500);b.pin('steel',0,-4,2.500,-13,13);b.sec('body',circ(0,-30,12.500,48)+circ(0,-30,9.700,44),-4,4,.9);b.ex('body','M-6,-4L-4,-19H4L7,-4Z',11,1.200);b.box('steel',-1,-31,0,2,12,2,.4);b.bolt(9,0,1.800,11.500);return}
 b.box('body',-25,-6,0,50,9,24,1.500);b.ex('body','M-25,-5V-13L-21,-15H14L25,-11V-5Z',22,1.300);const tf=new T3.Matrix4().makeTranslation(1,16,0).multiply(new T3.Matrix4().makeRotationZ(-.42));b.cyl('steel','y',[0,0,0],10,-7,8,1.200,44,tf);b.gear('steel','y',[0,0,0],10.300,28,.7,-7,-3,.5,tf);for(let i=0;i<4;i++){const a=i*Math.PI/2;b.add('dark',new T3.CylinderGeometry(2,2,.5,20),tf.clone().multiply(new T3.Matrix4().makeRotationY(a)).multiply(new T3.Matrix4().makeTranslation(10,3,0)).multiply(new T3.Matrix4().makeRotationZ(Math.PI/2)))}b.cyl('steel','z',[17,-3,0],4.200,-14,16.500,.8,26);b.box('dark',13.500,-3.500,16.600,7,1,.4,.05);b.gear('steel','z',[-17,-10,0],3.500,14,.5,11,15,.5)};
const BX={hkbu:hkSight};

/* ================= Rail kapakları =================
   yüz: {a: x ekseni etrafında dönüş, R: yüz yarıçapı, c: yanlarda y kayması}. Kapak "üst ray" çerçevesinde çizilir, sonra döndürülür */
const ftf=f=>new T3.Matrix4().makeRotationX(f.a).multiply(tr(0,0,(f.a>0?1:-1)*(f.c||0)));
const H2=Math.PI/2,Q4=(rs,rb)=>[{n:'yan+',a:H2,R:rs},{n:'yan-',a:-H2,R:rs},{n:'alt',a:Math.PI,R:rb},{n:'ust',a:0,R:33}],M3=(rs,c,rb)=>[{n:'yan+',a:H2,R:rs,c,m:1},{n:'yan-',a:-H2,R:rs,c,m:1},{n:'alt',a:Math.PI,R:rb,m:1}];
const TOP=[{n:'ust',a:0,R:33}],RF={quad:Q4(30,33),hkffrs:Q4(30,36.500),mlok:M3(18.300,-.750,22.500),mk16:M3(17.200,-5.500,22.500),hksm10:M3(17.200,-5.500,22.500),hksm14:M3(17.200,-5.500,22.500),mc13:M3(15.400,-3.600,22.500),mc15:M3(15.400,-3.600,22.500),mi15:M3(19.500,-1.500,22.500)};
const RKM={mlok1:1,mlok2:1},HW=[[-13.200,8],[-13.200,2.500],[-10.500,0],[10.500,0],[13.200,2.500],[13.200,8]];
const shell=(R,h,hw=13.200)=>poly([[-hw,-R+7.500],[-hw,-R-h+3],[-hw+3,-R-h],[hw-3,-R-h],[hw,-R-h+3],[hw,-R+7.500],[hw-1.800,-R+7.500],[hw-1.800,-R+1.500],[-hw+1.800,-R+1.500],[-hw+1.800,-R+7.500]]);
const RKP={
 merdiven:(b,x,L,R,t)=>{two(q=>b.sec('poly',poly([[q*8.600,-R-.7],[q*11.900,-R+.3],[q*11.900,-R+6],[q*10.700,-R+6],[q*10.700,-R+2.600],[q*8.600,-R+1]]),x,x+L,.5,t));for(let u=x+1.500;u<x+L-3;u+=10)b.box('poly',u,-R-1.300,0,4,3.600,19,.8,t)},
 xtm:(b,x,L,R,t)=>{b.sec('poly',shell(R,1.600),x,x+L,.6,t);for(let u=x,i=0;u<x+L-6;u+=20,i++){const w=Math.min(18.800,x+L-u-.6);two(q=>{const o=(q>0?i:i+1)%2;if(o){b.top('poly',rr(u+.6,q>0?.5:-12,w,11.500,2),-R-5,-R-1,1.400,t);for(let k=0;k<10;k++)b.box('poly',u+2.500+(k%5)*(w-6)/4.400,-R-5.500,q*(k<5?3.800:8.500),1.800,1,1.800,.4,t)}else{b.top('poly',rr(u+.6,q>0?.5:-12,3.500,11.500,1.200),-R-4,-R-1,1,t);b.top('poly',rr(u+w-3,q>0?.5:-12,3.500,11.500,1.200),-R-4,-R-1,1,t);b.top('dark',rr(u+6,q>0?5:-9,w-10.500,4,.8),-R-1.900,-R-1,.1,t)}})}},
 panel:(b,x,L,R,t)=>{b.sec('poly',shell(R,3.400,13.800),x,x+L,1.200,t);for(let u=x+5;u<x+L-6;u+=6)b.box('poly',u,-R-5,0,3,3,23.500,1.100,t);b.top('poly',rr(x+1,-6,7,12,2),-R-4.600,-R-2,.8,t)},
 kisa:(b,x,L,R,t)=>{for(let u=x;u+46<=x+L+.1;u+=50){b.sec('poly',shell(R,2.200),u,u+46,.9,t);b.top('poly',rr(u+5,-8,36,16,3)+rr(u+8,-5,30,10,2),-R-3.300,-R-1.500,.6,t);b.top('dark',rr(u+20,-2,6,4,1),-R-2.500,-R-1.900,.05,t)}},
 mlok1:(b,x,L,R,t)=>{b.top('poly',rr(x,-6.700,L,13.400,5),-R-3,-R+.5,1.600,t);for(let u=x+4;u<x+L-7;u+=5)b.top('poly',rr(u,-5.300,3,10.600,1.300),-R-3.900,-R-2,.8,t)},
 mlok2:(b,x,L,R,t)=>{for(let u=x+.3;u+36<=x+L+1;u+=40){b.top('poly',rr(u,-6.500,37.500,13,3.500),-R-2.200,-R+.5,1.200,t);b.top('poly',rr(u+5,-3.500,27.500,7,3),-R-2.900,-R-1.500,.6,t)}}};
/* boş ray aralıkları: engelleri çıkar, 10 mm adıma yuvarla */
const gaps=(a,e,obs,min=22)=>{let L=[[a,e]];for(const[p,q]of obs)L=L.flatMap(([u,v])=>q<=u||p>=v?[[u,v]]:[[u,p-1],[q+1,v]]);return L.map(([u,v])=>[u,Math.floor((v-u)/10)*10]).filter(g=>g[1]>=min)};
PX.hksm10=PX.hksm14=PX.hksmr;
