
const $=i=>document.getElementById(i),IN=25.4;
const SOLID={siyah:['Mat siyah','#202123'],gri:['Sniper grisi','#4d5053'],fde:['Çöl tonu (FDE)','#786b57'],od:['Zeytin yeşili','#484d38'],bronz:['Yanık bronz','#57483a'],beyaz:['Arktik beyaz','#c6c6c1'],celik:['Fırçalı çelik','#a5a7a9'],mavi:['Titanyum mavi','#2b4560'],kirmizi:['Yarış kırmızısı','#7e1a20'],mor:['Koyu mor','#3d3050']},SOL=SOLID;
const CAM={orman:['Orman','blob','#6f7550',['#3f4a33','#6b5137','#24261f']],arazi:['Çoklu arazi','blob','#b5a27c',['#7f8059','#8d6f4e','#5b6242','#ded0ae','#4c3b2c']],col:['Çöl','blob','#cdb88f',['#a98a60','#e2d3b0','#86694a']],dijital:['Dijital yeşil','pix','#8b8f68',['#5c6645','#3a4230','#b7b48d']],dcol:['Dijital çöl','pix','#cbb891',['#a58d66','#e4d8ba','#7d6a4e']],kar:['Kar','blob','#eceeec',['#c3c8ca','#8f979b','#ffffff']],sehir:['Şehir','pix','#9a9fa3',['#6a6f74','#3b3f43','#c9cdcf']],kaplan:['Kaplan çizgili','tig','#7d8156',['#1f221d','#4b5838','#594530']],altigen:['Altıgen','hex','#5b5f62',['#3a3d40','#7a7f82','#2a2c2e']],gece:['Gece','blob','#33383d',['#23272b','#4b5258','#191b1d']]};
const rng=s=>()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0,(s^s>>>14)>>>0)/4294967296);
function camo(k){const[,t,bg,cs]=CAM[k],T=240,r=rng(k.length*977+k.charCodeAt(0)*31+7);let o=`<rect width="${T}" height="${T}" fill="${bg}"/>`;
 const wrap=(f)=>{for(const dx of[-T,0,T])for(const dy of[-T,0,T])o+=f(dx,dy)};
 cs.forEach((c,ci)=>{
  if(t=='blob')for(let i=0;i<(ci>2?9:7);i++){const x=r()*T,y=r()*T,R=(ci>2?9:21)+r()*15,n=9,p=[];for(let j=0;j<n;j++){const a=j/n*6.283,q=R*(.5+r()*.85);p.push([x+Math.cos(a)*q*1.7,y+Math.sin(a)*q*.8])}
   wrap((dx,dy)=>{let d='';for(let j=0;j<n;j++){const a=p[j],b=p[(j+1)%n],mx=(a[0]+b[0])/2+dx,my=(a[1]+b[1])/2+dy,e=p[(j+2)%n];d+=(j?'':`M${mx.toFixed(1)},${my.toFixed(1)}`)+`Q${(b[0]+dx).toFixed(1)},${(b[1]+dy).toFixed(1)} ${((b[0]+e[0])/2+dx).toFixed(1)},${((b[1]+e[1])/2+dy).toFixed(1)}`}return`<path d="${d}Z" fill="${c}"/>`})}
  if(t=='pix'){let d='';for(let i=0;i<13;i++){let x=Math.floor(r()*40),y=Math.floor(r()*40);for(let j=0;j<20;j++){const w=1+Math.floor(r()*3);for(let q=0;q<w;q++)d+=`M${(x+q)%40*6},${y*6}h6.2v6.2h-6.2z`;x=(x+[-1,1,2,-2][Math.floor(r()*4)]+40)%40;y=(y+(r()<.5?0:r()<.5?1:-1)+40)%40}}o+=`<path d="${d}" fill="${c}"/>`}
  if(t=='tig')for(let i=0;i<(ci?6:10);i++){const x=r()*T,y=(i+r()*.6)*T/(ci?6:10),w=70+r()*90,h=5+r()*7,b=r()*18-9;wrap((dx,dy)=>`<path d="M${x+dx},${y+dy}q${w*.25},${b-h} ${w*.5},${b*.3}t${w*.5},${-b}q${-w*.2},${h*1.8} ${-w*.5},${b+h}t${-w*.5},${-b-h}z" fill="${c}"/>`)}
 });
 if(t=='hex'){const h=T/12,w=T/8;for(let a=0;a<8;a++)for(let b=-1;b<12;b++){if(b%2&&a%2)continue;const x=a*w,y=b*h+(a%2?h/2:0),c=cs[Math.floor(r()*cs.length)];if(r()<.75)o+=`<path d="M${x+2},${y+h/2}l${w/3.4},${-h/2+1.500}h${w*.62}l${w/3.4},${h/2-1.500}l${-w/3.4},${h/2-1.500}h${-w*.62}z" fill="${c}"/>`}}
 return o}

