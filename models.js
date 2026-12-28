/* Parça modelleri. Girdi koordinatları mm, y aşağı doğru; z izleyiciye (sağ yana) doğru. Yalnızca görsel modeldir. */
const T3=THREE,TAU=Math.PI*2;
const rr=(x,y,w,h,r=2)=>{r=Math.min(r,w/2-.01,h/2-.01);return`M${x+r},${y}h${w-2*r}q${r},0 ${r},${r}v${h-2*r}q0,${r} ${-r},${r}h${-(w-2*r)}q${-r},0 ${-r},${-r}v${-(h-2*r)}q0,${-r} ${r},${-r}z`};
const poly=p=>'M'+p.map(a=>a[0].toFixed(3)+','+a[1].toFixed(3)).join('L')+'Z';
const circ=(x,y,r,n=36,a0=0)=>poly(Array.from({length:n},(_,i)=>[x+Math.cos(a0+i/n*TAU)*r,y+Math.sin(a0+i/n*TAU)*r]));
const each=(a,b,s,f)=>{for(let x=a;x<=b+.01;x+=s)f(x)};
function parse(d){const t=d.match(/[MLHVQZmlhvqz]|-?\d*\.?\d+(?:e-?\d+)?/g),out=[];let i=0,c='',x=0,y=0,sx=0,sy=0,p=null;const n=()=>+t[i++];
 while(i<t.length){if(/[a-z]/i.test(t[i])&&!/^-?\d/.test(t[i]))c=t[i++];const r=c>='a',ox=r?x:0,oy=r?y:0;
  switch(c.toUpperCase()){
   case'M':x=ox+n();y=oy+n();sx=x;sy=y;p=[[x,y]];out.push(p);c=r?'l':'L';break;
   case'L':x=ox+n();y=oy+n();p.push([x,y]);break;case'H':x=ox+n();p.push([x,y]);break;case'V':y=oy+n();p.push([x,y]);break;
   case'Q':{const a=ox+n(),b=oy+n(),e=ox+n(),f=oy+n(),L=Math.hypot(e-x,f-y),k=L<8?4:L<30?7:12;for(let j=1;j<=k;j++){const u=j/k,v=1-u;p.push([v*v*x+2*u*v*a+u*u*e,v*v*y+2*u*v*b+u*u*f])}x=e;y=f;break}
   case'Z':x=sx;y=sy;break}}
 return out.map(q=>{q=q.filter((a,j)=>!j||Math.hypot(a[0]-q[j-1][0],a[1]-q[j-1][1])>.01);if(Math.hypot(q[0][0]-q.at(-1)[0],q[0][1]-q.at(-1)[1])<.01)q.pop();return q})}
const inside=(p,q)=>{let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++)if((q[i][1]>p[1])!=(q[j][1]>p[1])&&p[0]<(q[j][0]-q[i][0])*(p[1]-q[i][1])/(q[j][1]-q[i][1])+q[i][0])c=!c;return c};
function shapes(d,fx=1){const subs=parse(d),out=[];for(const s of subs){const h=out.find(o=>inside(s[0],o.pts)),v=s.map(a=>new T3.Vector2(a[0]*fx,-a[1]));if(h)h.sh.holes.push(new T3.Path(v));else out.push({pts:s,sh:new T3.Shape(v)})}return out.map(o=>o.sh)}
class Bag{
 constructor(){this.g={}}
 add(m,geo,mt,opt={}){
  if(geo.index)geo=geo.toNonIndexed();const P=geo.attributes.position.array,N=P.length/3,fn=[],ed=new Float32Array(N);let vol=0;
  const a=new T3.Vector3,b=new T3.Vector3,c=new T3.Vector3;
  for(let i=0;i<N;i+=3){a.fromArray(P,i*3);b.fromArray(P,i*3+3);c.fromArray(P,i*3+6);vol+=a.dot(b.clone().cross(c));fn.push(b.clone().sub(a).cross(c.clone().sub(a)))}
  const flip=vol<0&&!opt.open,al=opt.crease??.72,H=new Map(),key=i=>`${Math.round(P[i*3]*50)},${Math.round(P[i*3+1]*50)},${Math.round(P[i*3+2]*50)}`,ks=[];
  const un=fn.map(n=>n.clone().normalize());
  for(let i=0;i<N;i++){const k=key(i);ks.push(k);let e=H.get(k);if(!e)H.set(k,e=[]);e.push(i/3|0)}
  const nor=new Float32Array(N*3),v=new T3.Vector3;
  for(let i=0;i<N;i++){const f=i/3|0,u=un[f];v.set(0,0,0);for(const j of H.get(ks[i]))if(un[j].dot(u)>al)v.add(fn[j]);v.normalize();if(flip)v.negate();v.toArray(nor,i*3);
   if(opt.edge){const q=Math.abs(u.z);ed[i]=q>.12&&q<.98?1:0}}
  const pos=new Float32Array(P);if(flip)for(let i=0;i<N;i+=3)for(let k=0;k<3;k++){for(const A of[pos,nor]){const t=A[i*3+3+k];A[i*3+3+k]=A[i*3+6+k];A[i*3+6+k]=t}}
  const g=new T3.BufferGeometry;g.setAttribute('position',new T3.BufferAttribute(pos,3));g.setAttribute('normal',new T3.BufferAttribute(nor,3));if(mt)g.applyMatrix4(mt);
  if(opt.tf)g.applyMatrix4(opt.tf);
  (this.g[m]??=[]).push([g,ed]);return this}
 done(){const o={};for(const m in this.g){const L=this.g[m],n=L.reduce((s,q)=>s+q[1].length,0),P=new Float32Array(n*3),Q=new Float32Array(n*3),U=new Float32Array(n*2),E=new Float32Array(n);let k=0;
   for(const[g,e]of L){P.set(g.attributes.position.array,k*3);Q.set(g.attributes.normal.array,k*3);E.set(e,k);k+=e.length}
   for(let i=0;i<n;i+=3){const x=Math.abs(Q[i*3]+Q[i*3+3]+Q[i*3+6]),y=Math.abs(Q[i*3+1]+Q[i*3+4]+Q[i*3+7]),z=Math.abs(Q[i*3+2]+Q[i*3+5]+Q[i*3+8]);
    for(let j=i;j<i+3;j++){const a=P[j*3],b=P[j*3+1],c=P[j*3+2],s=m=='carbon'?1.4142:1;let u=a,w=b;if(x>y&&x>z){u=c;w=b}else if(y>z*1.15){u=a;w=c+37}U[j*2]=u/100;U[j*2+1]=w/100}}
   const g=new T3.BufferGeometry;g.setAttribute('position',new T3.BufferAttribute(P,3));g.setAttribute('normal',new T3.BufferAttribute(Q,3));g.setAttribute('uv',new T3.BufferAttribute(U,2));g.setAttribute('edge',new T3.BufferAttribute(E,1));g.computeBoundingBox();g.computeBoundingSphere();o[m]=g}return o}
 _x(sh,dep,bev){bev=Math.min(bev,dep/2-.05);return new T3.ExtrudeGeometry(sh,{depth:dep-2*bev,bevelEnabled:bev>.05,bevelThickness:bev,bevelSize:bev,bevelOffset:-bev,bevelSegments:bev>2.5?5:bev>1.2?2:1,curveSegments:1}).translate(0,0,bev)}
 /* yan profil: z yönünde kalınlık w, merkez z */
 ex(m,d,w,bev=.8,z=0,tf){return this.add(m,this._x(shapes(d),w,bev),new T3.Matrix4().makeTranslation(0,0,z-w/2),{edge:bev<=2.5,tf})}
 /* kesit (z,y): x0..x1 boyunca */
 sec(m,d,x0,x1,bev=.6,tf){return this.add(m,this._x(shapes(d,-1),x1-x0,bev),new T3.Matrix4().set(0,0,1,x0,0,1,0,0,-1,0,0,0,0,0,0,1),{edge:bev<=2.5,tf})}
 /* üstten plan (x,z): y0(üst)..y1(alt) */
 top(m,d,y0,y1,bev=.6,tf){return this.add(m,this._x(shapes(d),y1-y0,bev),new T3.Matrix4().set(1,0,0,0,0,0,1,-y1,0,-1,0,0,0,0,0,1),{edge:bev<=2.5,tf})}
 box(m,x,y,z,w,h,dp,bev=.8,tf){return this.ex(m,`M${x},${y}h${w}v${h}h${-w}z`,dp,bev,z,tf)}
 /* döner parça: [eksen, yarıçap]; at=[x,y,z] */
 rev(m,p,ax='x',at=[0,0,0],n=44,tf){p=p.slice();if(p[0][1]>.001)p.unshift([p[0][0],0]);if(p.at(-1)[1]>.001)p.push([p.at(-1)[0],0]);
  const g=new T3.LatheGeometry(p.map(q=>new T3.Vector2(Math.max(q[1],1e-4),q[0])),n);if(ax=='x')g.rotateZ(-Math.PI/2);if(ax=='z')g.rotateX(Math.PI/2);return this.add(m,g,new T3.Matrix4().makeTranslation(at[0],-at[1],at[2]),{crease:.8,tf})}
 cyl(m,ax,at,r,a,b,ch=.6,n=32,tf){return this.rev(m,[[a,r-ch],[a+ch,r],[b-ch,r],[b,r-ch]],ax,at,n,tf)}
 pin(m,x,y,r,z0,z1){return this.cyl(m,'z',[x,y,0],r,z0,z1,Math.min(.7,r*.3),24)}
 bolt(x,y,r,z,s=1){this.cyl('steel','z',[x,y,0],r,s>0?z-2:-z-1.6,s>0?z+1.6:-z+2,.5,20);return this.add('dark',new T3.CircleGeometry(r*.52,6),new T3.Matrix4().makeTranslation(x,-y,s*(z+1.66)).multiply(new T3.Matrix4().makeRotationY(s>0?0:Math.PI)),{open:1})}
 gear(m,ax,at,r,n,dp,a,b,bev=.5,tf){const p=[];for(let i=0;i<n;i++)for(const[f,q]of[[0,r-dp],[.2,r],[.55,r],[.75,r-dp]]){const t=(i+f)/n*TAU;p.push([Math.cos(t)*q,Math.sin(t)*q])}
  const g=this._x(shapes(poly(p)),b-a,bev).translate(0,0,a);if(ax=='x')g.rotateY(Math.PI/2);if(ax=='y')g.rotateX(-Math.PI/2);return this.add(m,g,new T3.Matrix4().makeTranslation(at[0],-at[1],at[2]),{crease:.9,tf})}
 /* kesitler arası yüzey */
 loft(m,st,crease=.75,tf){const V=[],q=(s,i)=>{const p=s.p[(i+s.p.length)%s.p.length];return[s.x+(p[2]||0),-p[1],p[0]]},n=st[0].p.length;
  for(let k=0;k<st.length-1;k++)for(let i=0;i<n;i++){const a=q(st[k],i),b=q(st[k],i+1),c=q(st[k+1],i),d=q(st[k+1],i+1);V.push(...a,...b,...c,...b,...d,...c)}
  const cap=(s,f)=>{const c=[s.x,-s.p.reduce((t,p)=>t+p[1],0)/n,s.p.reduce((t,p)=>t+p[0],0)/n];for(let i=0;i<n;i++){const a=q(s,i),b=q(s,i+1);f?V.push(...c,...a,...b):V.push(...c,...b,...a)}};cap(st[0],0);cap(st.at(-1),1);
  const g=new T3.BufferGeometry;g.setAttribute('position',new T3.Float32BufferAttribute(V,3));return this.add(m,g,null,{crease,tf})}
 rail(m,a,b,R=33,ang=0){const tf=ang?new T3.Matrix4().makeRotationX(ang):null;this.sec(m,poly([[-10.4,-R+3],[10.4,-R+3],[7.8,-R+5.8],[7.8,-R+9.5],[-7.8,-R+9.5],[-7.8,-R+5.8]]),a,b,.3,tf);
  const t=poly([[-8.2,-R],[8.2,-R],[10.6,-R+2.3],[10.6,-R+3.2],[-10.6,-R+3.2],[-10.6,-R+2.3]]),n=Math.floor((b-a+4.8)/10),o=(b-a-(n*10-4.8))/2;for(let i=0;i<n;i++)this.sec(m,t,a+o+i*10,a+o+i*10+4.9,.45,tf);return this}
 /* el kundağı yüzeyi: p->q kenarı, delikler (u,v) */
 panel(m,p,q,end,t,holes,nb){let A=new T3.Vector3(0,-p[1],p[0]),B=new T3.Vector3(0,-q[1],q[0]);const X=new T3.Vector3(1,0,0);let d=B.clone().sub(A),L=d.length();d.normalize();let n=X.clone().cross(d);let e0=end(p[1]),e1=end(q[1]);
  if(n.dot(A.clone().add(B))<0){[A,B]=[B,A];[e0,e1]=[e1,e0];d.negate();n.negate()}
  const s=`M.4,.12H${e0}L${e1},${-L-.12}H.4Z`+(holes?holes(L):'');
  this.add(m,this._x(shapes(s),t,0),new T3.Matrix4().makeBasis(X,d,n).setPosition(A.clone().addScaledVector(n,-t)),{});
  {const g=this.g[m].at(-1)[0],P=g.attributes.position,N=g.attributes.normal,v=new T3.Vector3,w=new T3.Vector3;for(let i=0;i<P.count;i++){w.fromBufferAttribute(N,i);if(Math.abs(w.x)>.5||Math.abs(w.dot(d))<.7)continue;const k=v.fromBufferAttribute(P,i).sub(A).dot(d);if(k<.01||k>L-.01)N.setXYZ(i,n.x,n.y,n.z)}}
  if(nb){const g=this.g[m].at(-1)[0],P=g.attributes.position,N=g.attributes.normal,v=new T3.Vector3,w=new T3.Vector3,a=new T3.Vector3(0,-nb[0][1],nb[0][0]),c=new T3.Vector3(0,-nb[1][1],nb[1][0]),O=new T3.Vector3(0,-p[1],p[0]),D=new T3.Vector3(0,p[1]-q[1],q[0]-p[0]),l2=D.lengthSq();for(let i=0;i<P.count;i++){w.fromBufferAttribute(N,i);if(w.dot(n)<.9)continue;v.fromBufferAttribute(P,i).sub(O);v.x=0;const t=Math.max(0,Math.min(1,v.dot(D)/l2));w.copy(a).lerp(c,t).normalize();N.setXYZ(i,w.x,w.y,w.z)}}return this}
}
const rz=(a,x,y)=>new T3.Matrix4().makeTranslation(x,-y,0).multiply(new T3.Matrix4().makeRotationZ(a)).multiply(new T3.Matrix4().makeTranslation(-x,y,0));
const rrp=(hw,y0,y1,r,k=5)=>{const p=[];for(const[cx,cy,a]of[[hw-r,y1-r,0],[-hw+r,y1-r,1],[-hw+r,y0+r,2],[hw-r,y0+r,3]])for(let i=0;i<=k;i++){const t=(a+i/k)*Math.PI/2;p.push([cx+Math.cos(t)*r,cy+Math.sin(t)*r])}return p};
const arc=(r0,r1,a,b,n=8)=>{const p=[];for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;p.push([Math.cos(t)*r1,Math.sin(t)*r1])}for(let i=n;i>=0;i--){const t=a+(b-a)*i/n;p.push([Math.cos(t)*r0,Math.sin(t)*r0])}return poly(p)};

/* ---------- Gövde ---------- */
const uL='L-13.5,18Q-17.3,15 -17.5,8V-9Q-16.8,-18.5 -9.5,-21.5L-8,-25Z';
const USEC='M-8,-25H8L9.5,-21.5Q16.8,-18.5 17.5,-9V8Q17.3,15 13.5,18'+uL,PORT='M-8,-25H8L9.5,-21.5Q15.8,-19 17.2,-11L9,-11V13L16.6,13Q15.5,16.5 13.5,18'+uL;
const up=(k,l)=>parse(USEC)[0].map(p=>[p[0]*k,p[1]*l]);
function upperCore(b,bil,slick){
 b.sec('body',USEC,-193,-1,0);b.rev('body',[[-9,17.8],[-8,18.4],[-1,18.4],[0,17.4]],'x');
 /* kapalı toz kapağı: çerçeve, kapak, mandal, menteşe */
 b.ex('body',rr(-94.5,-13,82.5,27,2.5)+rr(-92.5,-11,78.5,23,1.8),1.3,.45,17.3);b.ex('body',rr(-92,-10.5,77.5,22,1.5),1.1,.35,17.2);b.ex('body',rr(-88,-8,69.5,16.5,1.2)+rr(-87,-7,67.5,14.5,.8),.7,.25,17.8);
 b.ex('steel',rr(-61,-7.5,12.5,10,1.2),3,.8,18.6);b.ex('steel',rr(-63,4.5,17,3.4,1),2.4,.7,18.3);b.cyl('steel','x',[0,14.6,17.6],1.5,-94,-9,.3,14);for(const x of[-94,-52,-13])b.cyl('body','x',[0,14.6,17.4],2.3,x,x+6,.4,16);
 /* kovan saptırıcı */
 if(!slick){b.ex('body','M-94.5,0L-95.5,-14Q-96,-19 -101,-19.5L-109,-19Q-116,-18 -115.5,-10L-112,0Z',16,3.6,17.5);
 /* ileri itici: gövdeye karışan uzun yuva ve yuvarlak düğme */
 const C=(x,y,z,q)=>({x,p:Array.from({length:28},(_,i)=>[z+Math.cos(i/28*TAU)*q,y+Math.sin(i/28*TAU)*q])});
 b.loft('body',[C(-108,2,11,4),C(-122,1.5,13.5,6),C(-150,.5,16,7.6),C(-182,-.5,18.6,8.6),C(-184,-.5,18.8,8)],.6);b.cyl('steel','x',[0,-.7,19.2],5.2,-191,-182,.6,28);b.rev('steel',[[-197,5.5],[-196,7.2],[-191.5,7.6],[-190.5,6.8]],'x',[0,-.7,19.6],32);each(-195.6,-192.2,1.7,x=>b.rev('dark',[[x,7.55],[x+.6,7.6]],'x',[0,-.7,19.6],32));}
 /* kurma kolu */
 b.top('body','M-201,-10H-150V10H-201Z',-23.5,-16.5,.8);b.top('body','M-203,-21L-194,-22.5L-190,-17V-8H-203Z',-25,-16.5,1).top('body','M-203,21L-194,22.5L-190,17V8H-203Z',-25,-16.5,1);each(-201.5,-195,2.2,x=>{b.box('body',x,-24,22,1.1,6,1.5,.3);b.box('body',x,-24,-22,1.1,6,1.5,.3)});
 if(bil)for(const q of[1,-1])b.ex('dark','M-184,9h52l4,4h-60z',.5,.1,q*17.1)}
const U={
 duz(b){upperCore(b);b.rail('body',-193,-1)},billet(b){upperCore(b,1);b.rail('body',-193,-1)},
 a2(b){upperCore(b);
  b.ex('body','M-1,-17V-44Q-1,-57.5 -15,-59L-126,-68H-136V-46H-162L-166,-44L-177,-22V-17Z'+'M-117,-26Q-131,-26 -127,-34.5L-118,-49Q-116,-52.6 -111,-52.6H-21Q-6.8,-52.6 -6.8,-39.5Q-6.8,-26 -19,-26Z',13.5,2.4);
  b.ex('body','M-129,-66H-137V-46H-161L-166,-44L-177,-22V-17H-133L-130,-34L-127,-42Z',19,2.6);b.box('body',-177,-26,0,176,5,16,1.5);
  b.ex('body','M-164,-51L-161,-54H-131V-44H-165Z',24,1.2);for(const q of[1,-1])b.ex('body','M-163,-50V-60Q-162,-71 -151,-72.5H-139L-130,-66V-50Z',3.2,1.1,q*8.4);
  b.gear('steel','z',[-150,-59,0],11.6,20,.9,10.5,17.5,1);b.pin('steel',-150,-59,7.5,17,19.2);b.pin('dark',-150,-59,2.2,18.5,19.4);b.pin('steel',-150,-59,5,-14,-9);
  b.sec('steel',circ(0,-63,6.2,28)+circ(0,-63,1.8,18),-151,-148,.5);b.box('steel',-155,-58,0,11,6,12,.8);
  b.gear('steel','y',[-150,0,0],12.6,34,.9,35.5,42.5,.7)}};
function lowerCore(b,bil){
 b.ex('body','M-2,16.5V28Q-4,33 -11,36L-74,40V53.5H-172Q-170,41 -181,35Q-188,31.5 -197,31.5V16.5Z',25.5,1.4);
 b.ex('body','M-10.5,28Q-14,37 -12.5,46L-10.5,69L-80.5,81.5L-80,28Z',31,3);b.ex('body','M-11,64.5L-9.6,69.3L-81.3,82.1L-81,77.6Z',33.4,1.3);
 b.rev('body',[[-198,15],[-197,16.6],[-186,16.6],[-184,15.5]],'x');b.ex('body','M-197,0V31L-184,34L-182,17V0Z',23,2.4);
 for(const q of[1,-1])b.ex('body','M-1,18V29Q-3,33 -9,33H-15V18Z',8,1.4,q*12);
 /* sağ yan: üst sırt, mandal çerçevesi, şarjör yuvası çizgisi */
 b.ex('body',rr(-93,20.5,88,6.5,3),4,1.5,14.6);b.ex('body',rr(-94,26,19.5,28.5,3)+rr(-91,29,13.5,22.5,2),5,.9,13.4);b.ex('steel',rr(-90,31,11.5,11,2.2),5.5,1,12.8);each(-88,-81,2.3,x=>b.box('steel',x,33,15.5,1,7,.7,.2));
 b.ex('body','M-73.5,29H-71V78L-73.5,78.4Z',1.3,.5,15.4);
 if(bil)each(0,2,1,i=>b.ex('dark',`M${-20-i*17},50l1,20l-9,1.6l-1,-21.600z`,.6,.1,15.5));
 /* tetik korkuluğu ve kabza boynu */
 b.ex('body','M-79,56V82.3L-128,84H-141V53H-125Q-131.500,58 -131.500,66.500Q-131.500,79.300 -119,79.800H-97Q-84,79.300 -83.500,67Q-83.500,58 -88,53H-79Z',13,1.2);
 b.ex('steel','M-122,51H-112Q-118.500,63 -110.500,77.500Q-113,80 -115.500,77.500Q-124.500,64 -122,51Z',8,1.7);
 /* pimler */
 for(const x of[-6.5,-168]){b.pin('steel',x,24,4.2,-15.5,16.2);b.pin('dark',x,24,1.3,15,16.35)}for(const[x,y]of[[-119,42],[-137,37]]){b.pin('steel',x,y,2.1,-13.2,13.2)}
 b.pin('steel',-149,34,4.8,10,13.8);b.box('dark',-153,33.4,13.8,4,1.2,.3,.05);b.pin('steel',-149,34,6.2,-15,-10);b.ex('steel','M-150,30.500L-130,32Q-127,34 -130,37L-150,38Z',4,1.2,-15.5);
 b.ex('steel','M-94,20L-80,18V33L-86,45L-93,43Z',4,1,-14.5)}
const LW={std:b=>lowerCore(b),billet:b=>lowerCore(b,1)};
/* ---------- Namlu ---------- */
function barrel(b,m,gx,prof,cl){const r={ince:7.5,std:9.2,agir:11.5,oluk:11.5,konik:9.4,basamak:7.4}[prof],q=prof=='konik'?7.9:Math.min(r,9.5),th=Math.min(8,q-.2);
 const p=prof=='konik'?[[0,12.5],[26,12.5],[30,12.2],[gx-4,10],[gx-3,9.5],[gx+26,9.4]]:prof=='basamak'?[[0,12.5],[24,12.5],[28,9.9],[gx-12,8.9],[gx-11,10],[gx-4,10],[gx-3,9.5],[gx+26,9.5]]:[[0,12.5],[24,12.5],[28,r+1.2],[gx-4,r+1.2],[gx-3,9.7],[gx+26,9.7]];
 b.gear('steel','x',[0,0,0],16,18,1.6,1,16,.8);
 const mid=gx+30,e=m-5;
 if(prof=='oluk'&&e-mid>50){b.rev('barrel',[...p,[mid,r],[mid+8,r]],'x');const s=[];for(let i=0;i<8;i++)for(const[f,k]of[[0,r],[.42,r],[.52,r-2],[.71,r-3],[.9,r-2]])s.push([Math.cos((i+f)/8*TAU)*k,Math.sin((i+f)/8*TAU)*k]);b.sec('barrel',poly(s),mid+7,e-10,0);b.rev('barrel',[[e-12,r-.5],[e-10,r],[e,r],[e+2,8],[m,8],[m,4],[m-6,3]],'x')}
 else b.rev('barrel',[...p,[mid,r],...(prof=='basamak'?[[e-12,r],[e-10,8.6]]:[]),[e,prof=='basamak'?8.6:q],[e+2,th],[m,th],[m,4],[m-6,3]],'x');
 b.rev('steel',[[0,2.4],[gx+4,2.4]],'x',[0,-17.5,0],16);
 if(cl=='alcak'||cl=='ray'){const x=gx,y=cl=='ray';b.sec('steel',rr(-10.500,-24,21,35.500,8),x,x+(y?42:24),1);for(const u of y?[8,34]:[6,18])b.bolt(x+u,8,1.900,9.500);if(y){b.sec('body','M-7.500,-25H7.500L9.500,-18H-9.500Z',x,x+42,.8);b.rail('body',x,x+42)}}
 else if(cl){const f=gx,P=d=>new T3.Matrix4().makeTranslation(f,0,0),t=P();
  b.ex('body','M0,-10V-19.5L3,-22L27,-54.5H47.5V-6H0Z'+'M9,-21.5L30.5,-50.5H33.5V-38H40V-21.5Z'+rr(11,-13,24.5,4,1.4),9,1.6,0,t);
  for(const q of[1,-1])b.ex('body','M25,-52L34,-64Q36.5,-68 41.5,-68Q47.5,-68 47.5,-61V-49H25Z',3,1.1,q*5.6,t);b.box('body',26,-54,0,21,5,13,1.2,t);b.cyl('steel','y',[41,0,0],1.3,53,66,.3,12,t);b.cyl('body','y',[36.7,0,0],4.4,36,50,.6,20,t);
  b.cyl('body','x',[0,-15.5,0],6,0,47,1.2,24,t);b.rev('body',[[-1,10.5],[0,11.8],[12,11.8],[13,10.5]],'x',[0,0,0],36,t);b.rev('body',[[36,10.5],[37,11.8],[48,11.8],[49,10.5]],'x',[0,0,0],36,t);
  b.ex('body','M38,8H49V13H56V20.500H52V25H43V20.500H38Z',8,1.2,0,t);b.ex('body','M-1,8H11V17H-1Z',7,1.5,0,t);b.ex('steel',rr(-4,14.500,10,14,4.500)+rr(-1.700,17,5.400,9,2.600),3,1.2,0,t);
  for(const x of[6,42])b.cyl('steel','z',[x,12,0],1.6,-5.5,5.5,.3,14,t)}
 else{b.sec('steel',rr(-10,-24,20,35,8),gx,gx+22,1);b.bolt(gx+6,9,1.8,9);b.bolt(gx+16,9,1.8,9)}}
const MZ={
 yok:b=>{b.gear('steel','x',[0,0,0],9.5,24,.6,-2,14,.8)},
 kafes:b=>{b.rev('steel',[[-3,8.5],[-2.5,10.600],[.8,10.600],[1,11],[5.200,11],[5.600,10],[7.400,10],[7.800,11],[12,11],[12.400,10],[14.200,10],[14.600,11],[18,11],[18,6]],'x').rev('steel',[[36.500,6],[36.500,11],[41,11],[44.500,9.200],[45.200,7.500],[45.200,5.500],[40,5]],'x');for(let i=0;i<6;i++)b.sec('steel',i==4?arc(6.500,11,i*TAU/6-.3,i*TAU/6+1.02):arc(6.500,11,i*TAU/6+.3,i*TAU/6+1.02),17.5,37,0);b.cyl('dark','x',[0,0,0],5,17,40)},
 catal:b=>{b.rev('steel',[[-3,10],[-2,11],[8,11],[10,9.5],[14,9.5],[16,11.5],[22,11.5],[22,6]],'x');for(let i=0;i<3;i++)b.sec('steel',arc(6.3,11.5,i*TAU/3+.35,i*TAU/3+1.8,12),21,62,.7);b.cyl('dark','x',[0,0,0],4,20,24)},
 fren:b=>{b.rev('steel',[[-3,10.5],[-2,12],[9,12],[9,5]],'x');b.ex('steel',rr(7,-12,54,24,3)+[0,1,2].map(i=>`M${17+i*14},-7.5h7l-3,15h-7z`).join(''),22,1.3);b.cyl('dark','x',[0,0,0],3.5,55,61.2,.1)},
 lineer:b=>{b.rev('steel',[[-5,12],[-3,14],[46,14],[48,15],[58,15],[59,14],[59,11],[50,9],[50,0]],'x');b.gear('steel','x',[0,0,0],14.9,30,.8,4,26,.6);for(let i=0;i<8;i++)b.cyl('dark','x',[0,Math.cos(i*TAU/8)*6.3,Math.sin(i*TAU/8)*6.3],1.7,49,50.4,.1,12)},
 susk:b=>can(b,112,19),sus:b=>can(b,170,19.5)};
function can(b,L,r){b.rev('can',[[-14,13],[-13,14.5],[2,15.5],[4,r-1],[6,r],[24,r],[24.5,r-.9],[26,r-.9],[26.5,r],[L-20,r],[L-19.5,r-.8],[L-18,r-.8],[L-17.5,r],[L-3,r],[L,r-3],[L,8],[L-3,5],[L-10,4]],'x',[0,0,0],64);b.gear('steel','x',[0,0,0],15.3,24,1,-13,1,.6);each(0,4,1,i=>b.rev('can',[[8+i*3,r+.4],[9.5+i*3,r+.4]],'x',[0,0,0],64));for(let i=0;i<6;i++){const a=i*TAU/6;b.cyl('dark','x',[0,Math.cos(a)*12,Math.sin(a)*12],1.9,L-2,L+.15,.05,14)}b.cyl('dark','x',[0,0,0],4.4,L-4,L-2.6,.1)}
/* ---------- El kundağı ---------- */
const OCT=[[-8,-24.5],[8,-24.5],[18.3,-11.5],[18.3,10],[9,22.5],[-9,22.5],[-18.3,10],[-18.3,-11.5]];
function tubeHG(b,e,pat,mat='body',P=OCT,R=5){const end=y=>e-(y+25)/48*7,N=P.length,nrm=(p,q)=>{const a=q[1]-p[1],c=-(q[0]-p[0]),l=Math.hypot(a,c),s=(a*(p[0]+q[0])+c*(p[1]+q[1]))>0?1:-1;return[s*a/l,s*c/l]};
 if(N>12){const ns=P.map((p,i)=>nrm(p,P[(i+1)%N])),mid=(a,c)=>{const l=Math.hypot(a[0]+c[0],a[1]+c[1]);return[(a[0]+c[0])/l,(a[1]+c[1])/l]};for(let i=0;i<N;i++)b.panel(mat,P[i],P[(i+1)%N],end,2,L=>pat(i,L,e),[mid(ns[(i+N-1)%N],ns[i]),mid(ns[i],ns[(i+1)%N])])}
 else{const at=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),d=Math.min(R,l*.3);return[p[0]+(q[0]-p[0])*d/l,p[1]+(q[1]-p[1])*d/l]};for(let i=0;i<N;i++){const p=P[i],q=P[(i+1)%N],s=P[(i+2)%N],a=at(p,q),c=at(q,p),d=at(q,s);b.panel(mat,a,c,end,2,L=>pat(i,L,e));
  const n0=nrm(p,q),n1=nrm(q,s),nn=f=>[n0[0]*(1-f)+n1[0]*f,n0[1]*(1-f)+n1[1]*f];let u=c;for(let k=1;k<=5;k++){const t=k/5,v=1-t,w=[v*v*c[0]+2*t*v*q[0]+t*t*d[0],v*v*c[1]+2*t*v*q[1]+t*t*d[1]];b.panel(mat,u,w,end,2,null,[nn((k-1)/5),nn(t)]);u=w}}}
 b.rev('steel',[[2,15.5],[3,16.2],[20,16.2],[21,15]],'x');b.sec('body',rr(-9,16,18,7.8,2.5),6,30,1);for(const x of[12,24])b.bolt(x,20.5,2,9)}
const slots=(e,w,h,p,y,x0=34)=>{let s='';const n=Math.floor((e-16-x0+(p-w))/p),o=x0+(e-14-x0-(n*p-(p-w)))/2;for(let i=0;i<n;i++)s+=rr(o+i*p,y-h/2,w,h,h/2);return s};
const HG={
 mlok(b,e){tubeHG(b,e,(i,L)=>i==0?'':i==1||i==7?slots(e,15,4.5,40,-L/2,48):slots(e,32,7,40,-L/2));b.rail('body',.6,e)},
 key(b,e){tubeHG(b,e,(i,L)=>{if(!i)return'';let s='';for(let x=36;x<e-24;x+=20){const y=-L/2;s+=i==1||i==7?circ(x,y,2.5,16):poly([...Array.from({length:13},(_,k)=>{const a=.45+k/12*(TAU-.9);return[x+Math.cos(a)*4.8,y+Math.sin(a)*4.8]}),[x+11,y-2.1],[x+12.5,y],[x+11,y+2.1]])}return s});b.rail('body',.6,e)},
 yaris(b,e){tubeHG(b,e,(i,L)=>{let s='';const n=Math.max(2,Math.round((e-40)/38)),p=(e-44)/n;for(let k=0;k<n;k++){const x=32+k*p,w=p-10;if(i==2||i==6)s+=`M${x+7},${-L+3}h${w-4}l-7,${L-6}h${-w+4}z`;else if(i==1||i==7||i==3||i==5)s+=rr(x+2,-L+3.5,w-6,L-7,3);else if(i==4)s+=rr(x,-L+4,w,L-8,4);else s+=rr(x,-L+5,w,L-10,3)}return s},'body',OCT,1.6);b.rail('body',.6,40).rail('body',Math.max(44,e-124),e)},
 karbon(b,e){const P=Array.from({length:28},(_,i)=>{const a=-Math.PI/2+(i-.5)*TAU/28;return[Math.cos(a)*20.5,Math.sin(a)*23.5-.5]});tubeHG(b,e,(i,L)=>[7,11,14,17,21].includes(i)?slots(e,32,6,46,-L/2):'','carbon',P);b.sec('body',poly(P.map(p=>[p[0]*1.03,p[1]*1.03]))+circ(0,0,17,32),e-12,e+1,1);b.sec('body',poly(P.map(p=>[p[0]*1.04,p[1]*1.04])),.4,16,1.2);const F=Math.max(48,e-124);for(const[u,v]of[[.6,44],[F,e]])b.sec('body','M-7.8,-24.5H7.8L9.5,-19H-9.5Z',u,v,.4).rail('body',u,v)},
 quad(b,e){b.sec('body',poly([[-13,-24],[13,-24],[21,-13],[21,13],[13,24],[-13,24],[-21,13],[-21,-13]])+circ(0,0,15.5,32),.5,e,1);for(const s of[1,-1])for(const y of[-17.3,17.3])each(26,e-26,24,x=>b.box('dark',x,y-2,s*17.3,14,4.2,1.5,.2,null));
  b.rail('body',.6,e,33).rail('body',7,e-2,33,Math.PI);b.rail('body',7,e-2,30,Math.PI/2).rail('body',7,e-2,30,-Math.PI/2)},
 klasik(b,e){const st=[],n=56,X0=23;const R=x=>{const t=(x-X0)/(e-X0),k=(x-X0-4)%13.3,g=x>X0+4&&x<e-8&&k<2.3?1.5:0,edge=x<X0+1.500||x>e-1.500?1.4:0,sh=Math.max(0,1-(x-X0)/5),sf=Math.max(0,1-(e-x)/4),q=30.2-t*5-g-edge*.3-sh*sh*3.4-sf*sf*1.2;return Array.from({length:n},(_,i)=>{const a=(i+.5)/n*TAU,se=Math.abs(Math.sin(a))<.06?.6:0;return[Math.cos(a)*(q-se)*.98,Math.sin(a)*(q-se)+2.5-t*1.5]})};for(let x=X0;x<=e+.01;x+=.65)st.push({x,p:R(x)});b.loft('poly',st,.8);
  for(const y of[-1,1])each(32,e-14,26.600,x=>{const t=(x-19)/(e-23);b.cyl('dark','y',[x+4,0,0],2.4,y>0?20:-31.300+6.500*t,y>0?26.300-3.500*t:-20,.2,14)});clEnds(b,e)},
 uclu(b,e){const st=[],n=48,X0=23;let last;for(let x=X0;x<=e+.01;x+=.9){const t=(x-X0)/(e-X0),g=((x-26)%14+14)%14<4&&x>36&&x<e-16,k=1-t*.13,z=Math.max(0,1-(x-X0)/13),s=z*z*(3-2*z);st.push({x,p:last=Array.from({length:n},(_,i)=>{const a=i/n*TAU,q=(27.2+4.3*Math.cos(3*(a+Math.PI/2))-(g&&Math.abs(Math.sin(a))<.75?2.2:0))*k,u=-Math.cos(a)*q*.95,v=-Math.sin(a)*q+.6-t*2;return[u*(1-s)-Math.cos(a)*27.5*s,v*(1-s)+(1.5-Math.sin(a)*26.9)*s]})})}b.loft('poly',st,.7);clEnds(b,e,last)}};
function clEnds(b,e,P){b.rev('steel',[[-1,17],[0,20.500],[3,20.500],[3.500,19],[5,19],[5.500,22.500],[8,23.600],[8.400,22.900],[9.600,22.900],[10,24.200],[12.600,24.800],[13,24.100],[14.200,24.100],[14.600,25.400],[21,26.800],[23.500,26.800],[24,24]],'x',[0,1.500,0],56);if(P){const S=k=>P.map(p=>[p[0]*k,(p[1]+1)*k-1]);b.loft('steel',[{x:e-2.5,p:S(1.012)},{x:e-1.5,p:S(1.045)},{x:e+3.6,p:S(1.045)},{x:e+4.8,p:S(1)}],.7)}else b.rev('steel',[[e-2,20],[e-1,25.6],[e+4,25.6],[e+5,24.5],[e+5,12]],'x',[0,1,0],52)}
/* ---------- Dipçik: tüp sabit, gövde kayar ---------- */
function tube(b){b.rev('body',[[-366,12],[-363,14.6],[-199,14.6]],'x',[0,0,0],48);b.box('body',-358,12,0,150,7.5,9,1.2);each(-350,-232,19,x=>b.cyl('dark','y',[x,0,0],2.6,-19.6,-18,.1,14));
 b.rev('steel',[[-209,16.6],[-208,17.6],[-201.500,17.6],[-200.500,17]],'x');for(let i=0;i<6;i++){const a=i*TAU/6+.4;b.add('dark',new T3.BoxGeometry(4.500,2.5,4),new T3.Matrix4().makeTranslation(-207,Math.cos(a)*17,Math.sin(a)*17).multiply(new T3.Matrix4().makeRotationX(a)))}b.sec('steel',rr(-15,-16.500,30,46,13),-200.500,-197,.8)}
function pad(b,x,y0,y1,hw=18,t=11,curve=0){b.loft('rubber',[{x:x-t,p:rrp(hw-2.5,y0+2.5,y1-2.5,9)},{x:x-t+1.2,p:rrp(hw-.8,y0+.8,y1-.8,10)},{x:x-t+3,p:rrp(hw,y0,y1,11)},{x,p:rrp(hw,y0,y1,11)}]);each(y0+9,y1-9,6,y=>b.box('rubber',x-t-1,y,0,2.5,3,hw*2-9,.6))}
const SK={
 m4(b){b.loft('poly',[{x:-398,p:rrp(17,-19,21,12)},{x:-394,p:rrp(18.5,-20.500,22,13)},{x:-262,p:rrp(18.5,-20.500,21,14)},{x:-240,p:rrp(18.500,-19.500,20,15)},{x:-237,p:rrp(17.300,-18.300,18.800,14)}]);
  b.ex('poly','M-399,12H-262V22L-268,24H-318Q-326,25 -331,32L-377,98Q-381,103 -388,103H-399Z',19,2.4);b.ex('poly','M-396,18H-336L-343,34L-378,86L-384,92H-396Z'+'M-391,25H-349L-383,76L-391,78Z',25,1.6);b.ex('poly','M-399,84H-370L-377,99Q-381,104 -388,104H-399Z'+rr(-394,89,17,5,2.300),27,2);
  each(-388,-362,6.500,x=>b.box('poly',x,26,0,1.800,Math.max(8,(-349-x)*1.45),21.500,.4));
  b.ex('poly','M-322,22H-272L-262,27L-266,34H-280L-288,40H-314Q-321,38 -322,22Z',13,2.6);b.pin('steel',-296,29,2.6,-7.5,7.5);
  for(const q of[1,-1]){each(0,3,1,i=>b.box('poly',-388,-11+i*6.500,q*17.900,126,2.200,1.900,.6))}pad(b,-398,-22,106,16.5,6)},
 ince(b){const S=k=>[[-8,-27],[0,-28.5],[8,-27],[15,-17],[22,-2],[23,8],[19,17],[12,21],[-12,21],[-19,17],[-23,8],[-22,-2],[-15,-17]].map(p=>[p[0]*k,p[1]*k]);
  b.loft('poly',[{x:-397,p:S(.96)},{x:-394,p:S(1)},{x:-288,p:S(1)},{x:-252,p:S(.93)},{x:-240,p:S(.86)},{x:-238,p:S(.8)}],.6);
  b.ex('poly','M-398,10H-256Q-246,20 -256,34H-314Q-334,36 -344,50L-374,96Q-379,104 -388,104H-398Z'+'M-384,30H-346Q-342,32 -345,38L-374,84Q-383,88 -384,78Z',22,4);
  b.ex('poly','M-318,26H-262L-256,32L-262,42H-312Q-322,36 -318,26Z',13,3);for(const s of[1,-1]){b.pin('steel',-268,11,5.5,s>0?15:-21,s>0?21:-15);b.pin('dark',-268,11,3.3,s>0?20:-21.3,s>0?21.3:-20);b.ex('dark','M-386,1H-300L-292,6H-386Z',.6,.1,s*22.8)}pad(b,-397,-29,107,18,12)},
 a2(b){const bt=x=>x>-258?36+(-198-x)/60*14:50+(-258-x)/199*62,H=130,st=[],P=(x,hw,r,ins=0)=>{const f=((-198-x)/266)**5;return{x,p:rrp(hw-ins,-14.500+ins*.6+(-198-x)/266*1.500,Math.min(112,bt(x))-ins,r,7).map(p=>[p[0],p[1],(p[1]+13)/125*13*f])}};
  st.push(P(-198.500,16,13,1.500));for(let x=-200;x>-456;x-=4)st.push(P(x,17+(-198-x)/266*3.500,13));b.loft('poly',st.slice().reverse(),.82);
  b.loft('grip',[P(-464,20.500,13,3),P(-462.500,20.500,13,.8),P(-460,20.500,13),P(-456.200,20.500,13)],.7);b.loft('dark',[P(-456.500,19.800,12.500,.7),P(-455,19.800,12.500,.7)],.7);
  b.sec('steel',rr(-15,-16,30,46,13),-199.500,-197,.6);b.ex('steel','M-436,100H-420V107H-436Z',8,1.5);b.ex('steel',rr(-439,104,20,14,5.500)+rr(-435.500,107.500,13,7.500,3.200),3.6,1.4);each(6,100,5,y=>b.box('grip',-465+(y+13)/125*13,y,0,1.500,2,30,.4))},
 hedef(b){b.loft('body',[{x:-444,p:rrp(18,-21,21,8)},{x:-442,p:rrp(19,-22,22,9)},{x:-262,p:rrp(19,-22,22,9)},{x:-258,p:rrp(17,-20,20,9)}]);b.ex('body','M-444,14H-268V28H-318Q-352,34 -368,56L-396,100L-404,108H-444Z'+'M-432,30H-376Q-366,32 -372,40L-404,88Q-410,94 -420,94H-432Z',22,2.2);
  for(const x of[-386,-316]){b.cyl('steel','y',[x,0,0],4,18,34,.6)}b.loft('poly',[{x:-414,p:rrp(16,-49,-33,7)},{x:-410,p:rrp(18,-50,-31,8)},{x:-292,p:rrp(18,-50,-31,8)},{x:-286,p:rrp(16,-48,-33,7)}]);
  for(const y of[-4,72])b.cyl('steel','x',[0,y,0],4,-466,-440,.5);b.gear('steel','z',[-352,2,0],10,20,1,18,27,.8).gear('steel','z',[-430,2,0],8,18,1,18,25,.8);b.sec('body',rr(-17,-28,34,140,9),-466,-460,1);pad(b,-466,-29,113,19,15);for(const x of[-300,-330,-400])b.bolt(x,14,2.5,18.5)},
 isk(b){b.gear('body','x',[0,0,0],19,28,1.2,-330,-246,1.2);b.rev('body',[[-334,18],[-333,20.5],[-322,20.5],[-321,19]],'x');b.bolt(-256,0,2.5,18.5);b.ex('body','M-398,-17H-318V17H-326L-384,98H-398Z'+'M-388,-7H-330V13L-333,17L-385,86Q-388,88 -388,84Z',16,1.5);pad(b,-397,-22,102,15,9)},
 pdw(b){b.loft('body',[{x:-262,p:rrp(18,-20,21,9)},{x:-260,p:rrp(20,-22,23,10)},{x:-218,p:rrp(20,-22,23,10)},{x:-215,p:rrp(18,-19,20,10)}]);b.box('body',-256,20,0,30,9,14,2);b.gear('steel','z',[-240,25,0],4,12,.6,7,11,.4)},
 tup(b){b.loft('rubber',[{x:-398,p:rrp(17,-17,17,16.5)},{x:-395,p:rrp(19.5,-19.5,19.5,19)},{x:-286,p:rrp(19.5,-19.5,19.5,19)},{x:-283,p:rrp(17.5,-17.5,17.5,17)}])}};
function pdwSlide(b){for(const s of[1,-1]){b.cyl('steel','x',[0,-2,s*20.5],3.8,-332,-222,.8,24);b.sec('body',rr(s*20.5-6,-9,12,14,4),-262,-216,1)}b.sec('body',rr(-25,-10,50,15,6),-340,-331,1.5);b.ex('body','M-340,-24H-331V84Q-331,92 -338,92H-340Z',26,1.2);pad(b,-339,-26,94,14,7)}
/* ---------- Kabza, ön tutamak, şarjör ---------- */
const gTop='M-139.500,53.500V80';
const GP={
 a2(b){b.ex('grip',gTop+'Q-141,87 -147,92L-152.500,97Q-150,101 -145.500,106Q-146,110 -152,109.500Q-156,110 -158,115L-170.500,146Q-172,151 -177,150L-218,140Q-224,138 -221,132L-183,72Q-176,61 -174,53.500Z',26,8.5);b.ex('poly','M-140.500,53.500V80L-150,92Q-168,84 -180,68L-173.500,53.500Z',27.200,7);b.ex('dark','M-179,145.500L-214,137L-214.500,139L-179.500,147.500Z',18,.5)},
 ergo(b){b.ex('grip',gTop+'Q-149,90 -152,104Q-157,124 -167,147Q-169,152.500 -175,151.500L-217,141.500Q-224,139 -221,132L-186,78Q-179,66 -188,55Q-187,49 -175,50.500L-172,53.500Z',29,10);b.ex('rubber','M-172,148.500L-218,138.500L-220,142L-174,152.500Z',24,1.5)},
 dik(b){b.ex('grip',gTop+'L-157,146Q-159,151.500 -165,150.500L-198,146Q-205,144 -203,137L-180,68L-174,53.500Z',28,9);each(76,132,7,y=>b.box('grip',-177-(y-68)*.35,y,0,24,1.4,28.700,.6))},
 isk(b){b.ex('body',gTop+'L-150,92L-172,146Q-174,151 -180,150L-216,141Q-222,139 -219,133L-182,72L-174,53.500Z'+'M-149,64V79L-155,88L-182,82L-172,64ZM-187,87.500L-158,94L-177,140L-209,132Z',20,1.8);each(78,130,5,y=>b.box('body',-186-(y-72)*.6,y,0,5,2,17,.4))},
 hedef(b){b.ex('grip',gTop+'Q-148,96 -160,118L-168,144H-226V134L-190,78Q-182,64 -190,54Q-187,48 -176,50L-172,53.500Z',32,11);b.top('body',rr(-240,-21,82,42,12),143,151,1.5);b.bolt(-190,147,2.3,20.5)}};
const FG={ /* x=0, y=0 kundak altı */
 dik(b){b.box('body',-19,-1,0,38,8,24,1.5);b.bolt(-12,3,2,12);b.bolt(12,3,2,12);const p=[[-84,9],[-82,12.5],[-78,13]];each(0,6,1,i=>p.push([-74+i*9,13],[-72+i*9,11.6],[-68.5+i*9,11.6],[-66.5+i*9,13]));p.push([-7,13.5],[-4,15]);b.rev('poly',p,'y',[0,0,0],40);b.gear('poly','y',[0,0,0],14,20,1,-90,-82,1)},
 kisa(b){b.box('body',-19,-1,0,38,7,24,1.5);b.bolt(-13,3,2,12);b.bolt(13,3,2,12);b.ex('grip','M-14,4H14L10,40Q9,47 2,47H-6Q-11,47 -12,40Z',25,6)},
 acili(b){b.ex('grip','M-62,-1H50L46,7L-4,17L-32,38Q-42,42 -47,33L-55,9Z',27,4.5);b.bolt(-40,4,2,13);b.bolt(34,3,2,12)},
 stop(b){b.ex('body','M-24,-1H20L16,6Q0,8 -5,23Q-10,26 -14,23Z',21,2.2);b.bolt(-10,4,2,10);b.bolt(9,3,2,10)},
 bipod(b){b.box('body',-26,-2,0,52,9,26,2);b.box('body',-15,6,0,30,14,30,3);b.gear('steel','z',[0,2,0],7,16,.8,12,20,.8);for(const s of[1,-1]){const tf=new T3.Matrix4().makeTranslation(0,-14,s*13).multiply(new T3.Matrix4().makeRotationX(-s*.42)).multiply(new T3.Matrix4().makeRotationZ(.08));b.cyl('body','y',[0,0,0],7,-68,4,1,28,tf).cyl('steel','y',[0,0,0],4.5,-118,-60,.6,24,tf).gear('body','y',[0,0,0],8.3,18,.8,-76,-64,.8,tf);each(0,4,1,i=>b.rev('dark',[[-108+i*9,4.7],[-106.5+i*9,4.7]],'y',[0,0,0],20,tf));b.rev('rubber',[[-132,6],[-130,9],[-122,9],[-116,5.5]],'y',[0,0,0],28,tf)}}};
function mag(b,end,k){const K=end<150?0:k=='g'?.0031:.0034,c=y=>y>92?K*(y-92)**2:0,z=y=>K?Math.max(0,(y-92)*.115):0,at=(y,t)=>[-77.5+62*t+c(y),y+z(y)*(1-t)],strip=(t0,t1,y0,y1)=>{const f=[],r=[];for(let y=y0;y<=y1;y+=3){f.push(at(y,t1));r.push(at(y,t0))}return poly([...f,...r.reverse()])};
 const m=k=='g'?'body':k=='w'?'clear':'poly';b.ex(m,strip(0,1,58,end),22.5,2);
 const a=(y)=>-Math.atan2(z(y),62);
 if(k=='g'){b.ex(m,strip(.2,.24,66,end-4),23.4,.45).ex(m,strip(.44,.48,66,end-4),23.4,.45).ex(m,strip(.68,.8,66,end-4),24,.8)}
 else if(k=='w'){b.ex('poly',strip(0,.13,60,end),23.2,1.5).ex('poly',strip(.87,1,60,end),23.2,1.5).ex('poly',strip(0,1,60,92),23.2,1.5);
  for(let y=98,i=0;y<end-6;y+=7.5,i++){const p=at(y,.12),tf=new T3.Matrix4().makeTranslation(p[0],-p[1],i%2?3.8:-3.8).multiply(new T3.Matrix4().makeRotationZ(-a(y)));b.rev('brass',[[0,4.3],[1,4.7],[1.5,4],[2.5,4],[3,4.7],[31,4.4],[34,3.2],[39,3.2]],'x',[0,0,0],18,tf);b.rev('copper',[[39,2.9],[43,2.5],[48,.9]],'x',[0,0,0],16,tf)}}
 else{b.ex(m,strip(.02,.1,86,end-7),23.4,.5).ex(m,strip(.46,.54,86,end-7),23.3,.4).ex(m,strip(.9,.98,86,end-7),23.4,.5);for(let y=Math.max(92,end-58);y<end-9;y+=5.2)for(const[u,w]of[[.07,.42],[.58,.93]]){const p=at(y,u),q=at(y,w);b.ex(m,poly([p,q,[q[0]+.15,q[1]+1.7],[p[0]+.15,p[1]+1.7]]),23.3,.45)}b.ex(m,strip(.02,.98,end-9,end-6),23.5,.4);for(let y=100;y<end-8;y+=4.6){const p=at(y,1);b.box(m,p[0]-1.5,p[1],0,2.2,1.8,16,.5)}}
 const A=at(end,0),B=at(end,1),n=[(B[1]-A[1])/62,-1];b.ex(k=='g'?'body':'poly',k=='g'?poly([[A[0]-1,A[1]-1.5],[B[0]+1,B[1]-1.5],[B[0]+1.5,B[1]+1.500],[A[0]-1.5,A[1]+1.500]]):poly([[A[0]-1.500,A[1]-3],[B[0]+2,B[1]-3],[B[0]+4,B[1]+4.500],[B[0]+1,B[1]+6],[A[0],A[1]+7],[A[0]-2.500,A[1]+4.500]]),k=='g'?23.500:25,k=='g'?.7:1.800)}
const MG={m10:b=>mag(b,104),m20:b=>mag(b,138,'g'),m30:b=>mag(b,184),cam:b=>mag(b,184,'w'),gi:b=>mag(b,178,'g'),m40:b=>mag(b,222),
 tam(b){b.ex('poly','M-78,60H-20V120H-78Z',22.5,2);b.rev('poly',[[-31,50],[-28,54],[-22,56],[22,56],[28,54],[31,50],[31,42],[28.5,40],[28.5,16],[31,14],[31,0]],'z',[-46,160,0],72);for(let i=0;i<12;i++){const a=i*TAU/12;b.add('poly',new T3.BoxGeometry(4,16,60),new T3.Matrix4().makeTranslation(-46+Math.cos(a)*47,-160+Math.sin(a)*47,0).multiply(new T3.Matrix4().makeRotationZ(a+Math.PI/2)).multiply(new T3.Matrix4().makeScale(.9,.5,1)))}b.gear('body','z',[-46,160,0],13,16,1.5,28,35,1);for(let i=0;i<6;i++){const a=i*TAU/6+.26;b.bolt(-46+Math.cos(a)*46,160+Math.sin(a)*46,2.4,31)}}};
/* ---------- Optikler: merkez (0,0) ---------- */
const lens=(b,x,r,s,m='lens')=>b.rev(m,s>0?[[x-1,r],[x,r],[x+r*.05,r*.7],[x+r*.08,0]]:[[x-r*.08,0],[x-r*.05,r*.7],[x,r],[x+1,r]],'x',[0,0,0],48);
function turret(b,ax,at,r,h0,h1,n=30){b.cyl('body',ax,at,r+1.5,h0-4,h0+1,.6,40).gear('body',ax,at,r,n,.8,h0+2.5,h1-2,.7);b.cyl('body',ax,at,r-1.3,h0,h1,.8,40)}
function scope(b,l,r,B,e,tall){
 b.rev('body',[[-l+7,0],[-l+7,e-3.5],[-l,e-2],[-l,e-.8],[-l+1,e],[-l+30,e],[-l+31,e-1],[-l+34,e-1],[-l+35,e],[-l+44,e],[-l+47,e-1],[-l+64,r+2],[-l+66,r],[l-68,r],[l-(tall?20:42),B-.3],[l-(tall?18:40),B],[l-1,B],[l,B-.8],[l,B-2.2],[l-9,B-3.2],[l-9,0]],'x',[0,0,0],64);
 lens(b,l-8,B-3.4,1);lens(b,-l+6,e-3.8,-1,'lens2');
 b.gear('body','x',[0,0,0],e+.6,44,.9,-l+48,-l+60,.7);b.cyl('body','z',[-l+54,0,0],4,e-3,e+9,1.2,20);for(const q of[10,11.5])b.rev('steel',[[l-q,B+.15],[l-q+.5,B+.15]],'x',[0,0,0],56);
 b.loft('body',[{x:-19,p:rrp(r+.5,-r-.5,r+.5,r-1)},{x:-14,p:rrp(r+3.5,-r-3.5,r+3.5,8)},{x:14,p:rrp(r+3.5,-r-3.5,r+3.5,8)},{x:19,p:rrp(r+.5,-r-.5,r+.5,r-1)}]);
 turret(b,'y',[0,0,0],tall?14:11,r+3,r+(tall?27:17));turret(b,'z',[0,0,0],tall?13:10.5,r+3,r+(tall?22:15));b.cyl('body','z',[0,0,0],11,-r-13,-r-3,1,36).gear('body','z',[0,0,0],11.5,30,.7,-r-11,-r-6,.5)}
const OP={
 mini(b){b.top('body',rr(-24,-14,48,28,5),-1,10,1.5);b.sec('body',rr(-14.5,-22,29,30,6)+rr(-11.5,-19,23,20,4),12,19,1.2);b.ex('body','M-6,-1L13,-14V0H-6Z',3,.8,13).ex('body','M-6,-1L13,-14V0H-6Z',3,.8,-13);b.box('glass',15,-19.5,0,1.2,20.5,23.5,.1);b.pin('rubber',-6,4,3.5,12,15.5);b.pin('steel',2,-1,.1,0,.2);b.box('dark',-10,-2,0,7,2,8,.3);b.bolt(17,5,1.5,13.5)},
 tup(b){b.rev('body',[[-30,0],[-30,11.5],[-34,12.5],[-34,14.3],[-33,15],[-24,15],[-22,14],[22,14],[24,15],[33,15],[34,14.3],[34,12.5],[30,11.5],[30,0]],'x',[0,0,0],60);lens(b,31,11.8,1);lens(b,-31,11.8,-1,'lens2');b.loft('body',[{x:-15,p:rrp(11,-19,16,5)},{x:-13,p:rrp(13,-21,16,6)},{x:13,p:rrp(13,-21,16,6)},{x:15,p:rrp(11,-19,16,5)}]);b.cyl('body','y',[0,0,0],8,19,27,1,36);b.gear('body','y',[0,0,0],8.3,24,.6,21,25.5,.4);b.cyl('body','z',[0,0,0],10.5,10,21,1.2,40);b.gear('body','z',[0,0,0],11.2,28,.8,15,20,.6);b.box('dark',-5,-.6,21.2,10,1.3,.6,.1);b.box('body',-18,9,0,36,6,24,1)},
 holo(b){b.ex('body','M-47,15V5L-44,2H44Q47,2 47,5V15Z',32,1.8);b.cyl('body','z',[35,3.500,0],9.500,-23,23,2,36);b.gear('body','z',[35,3.500,0],9.900,16,.9,22,28,1);b.box('dark',29,2.8,28,12,1.6,.5,.1);
  for(const q of[1,-1]){b.ex('body','M-41,8L-37,-25Q-36,-31 -30,-31H6Q12,-31 14,-26L25,8Z'+'M-33,-3L-30.500,-22Q-30,-25 -27,-25H4Q7,-25 8,-22L14,-3Z',3,1.1,q*21.500);b.ex('body','M-34,-1L-31,-24H6L15,-1Z',1.4,.3,q*20.500);b.bolt(-28,9,2.200,22,q);b.bolt(12,9,2.200,22,q)}
  b.box('body',-36,-31.500,0,47,3.4,44,1.5);b.sec('body',rr(-19,-29,38,33,4)+rr(-16,-26,32,26,3),-35,-31,.8);b.sec('body',rr(-19,-29,38,33,4)+rr(-16,-26,32,26,3),6,10,.8);b.box('glass',-33.500,-26.500,0,1.2,27,33,.1).box('glass',7.500,-26.500,0,1.2,27,33,.1);
  for(const z of[-8,8])b.cyl('rubber','x',[0,8.500,z],4,-50,-44,1,24);const D=new T3.Matrix4().makeTranslation(-34.300,13,0).multiply(new T3.Matrix4().makeRotationY(-Math.PI/2));b.add('dot',new T3.RingGeometry(3.300,3.900,32),D,{open:1});b.add('dot',new T3.CircleGeometry(.6,12),D,{open:1})},
 prizma(b){b.rev('body',[[-64,0],[-64,11],[-73,13],[-73,15],[-72,16],[-46,16],[-44,14],[-34,14]],'x',[0,0,0],56);b.gear('body','x',[0,0,0],16.5,32,.8,-66,-52,.6);b.loft('body',[{x:-40,p:rrp(13,-14,14,8)},{x:-28,p:rrp(18,-19,18,7)},{x:26,p:rrp(18.5,-20,18,7)},{x:40,p:rrp(20,-20,20,17)}]);b.rev('body',[[36,20],[42,22],[70,22],[72,21],[72,19.5],[62,18],[62,0]],'x',[0,0,0],60);lens(b,63,18,1);lens(b,-65,11.2,-1,'lens2');
  b.box('body',-26,-24,0,52,6,11,1.5);b.box('fiber',-22,-25.2,0,44,2.6,3,.6);turret(b,'y',[14,0,0],7,20,28,20);b.cyl('body','z',[-4,-2,0],9,14,25,1.2,36).gear('body','z',[-4,-2,0],9.5,24,.7,19,24,.5);b.cyl('body','z',[-4,-2,0],9,-25,-14,1.2,36);for(const s of[1,-1]){b.ex('body','M-24,6H20L16,12H-24Z',1.5,.5,s*18.3);b.bolt(-20,-10,1.7,18,s)}b.box('body',-30,14,0,56,5,24,1)},
 lpvo:b=>scope(b,130,15,17,21),lpvo2:b=>scope(b,140,17,20,22),durbun:b=>scope(b,185,17,29,23,1),
 termal(b){b.loft('body',[{x:-62,p:rrp(22,-22,20,8)},{x:-58,p:rrp(25,-25,22,9)},{x:48,p:rrp(25,-25,22,9)},{x:54,p:rrp(24,-24,22,14)}]);b.rev('body',[[50,24],[56,26],[60,27.5],[92,27.5],[95,26],[95,24],[84,22.5],[84,0]],'x',[0,0,0],64);b.gear('body','x',[0,0,0],28.5,40,1,64,78,.8);lens(b,85,22.5,1,'ge');b.rev('rubber',[[-88,0],[-88,14],[-98,19],[-99,18],[-99,20],[-96,21],[-76,18],[-74,16],[-58,16]],'x',[0,0,0],48);lens(b,-88,14,-1,'lens2');for(let i=0;i<4;i++)b.box('rubber',-44+i*20,-28,0,13,5,15,1.5);for(const s of[1,-1])each(0,5,1,i=>b.box('dark',-40+i*13,-10,s*25,5,20,.6,.1));b.cyl('body','z',[-48,8,0],9,22,33,1.2,36);b.gear('body','z',[-48,8,0],9.6,22,.8,27,32,.6)}};
const OI={mini:{b:10,l:24,t:0},tup:{b:15,l:32,t:0},holo:{b:15,l:46,t:0},prizma:{b:18,l:56,t:0},lpvo:{b:16,l:132,t:1,r:15},lpvo2:{b:17,l:140,t:1,r:17},durbun:{b:17,l:185,t:1,r:17},termal:{b:22,l:80,t:0}};
/* mount: (0,0) optik merkezi, H = ray üstüne mesafe */
function mount(b,k,o,H){const w=o.t?52:Math.min(o.l,36)-3,fw=o.t&&k=='kons'?26:0,bot=o.t?o.r+2:o.b,h=H-bot,A=-w,B=w,W=22;
 const cl=(x0,x1)=>{b.sec('body',poly([[-13.5,H-1],[13.5,H-1],[14,H+6],[11,H+7.5],[8.6,H+5.6],[11,H+2.5],[10,H+.5],[-10,H+.5],[-11,H+2.5],[-8.6,H+5.6],[-11,H+7.5],[-14,H+6]]),x0,x1,.8)};
 const nut=x=>{b.gear('steel','z',[x,H+3,0],5.2,6,.3,12.5,16.5,.8);b.bolt(x,H+3,2.3,16.2)},waist=(t,m)=>{const y=bot-(o.t?4:1),z=H+.5;return poly([[-t,y],[t,y],[t,y+3],[m,y+6.5],[m,z-5],[13.5,z-2],[13.5,z],[-13.5,z],[-13.5,z-2],[-m,z-5],[-m,y+6.5],[-t,y+3]])};
 if(k=='alcak'){const x0=o.t?-50:-Math.min(o.l*.62,24),x1=-x0;b.sec('body',waist(o.t?12:14,10),x0,x1,1.1);cl(x0,x1);if(o.t){nut(-34);nut(34)}else{nut(0);for(const x of[x0*.55,x1*.55])b.bolt(x,(bot+H)/2,1.6,10.2)}}
 else if(k=='taban'){if(o.t){b.box('body',-58,H-6,0,116,6.5,26,1.2);for(const x of[-40,40])b.sec('body',waist(13,12),x-13,x+13,1);cl(-58,58);nut(-22);nut(22)}
  else{const L=o.l-3,y=bot-1.5,P=(u,z)=>poly([[-u,y],[u,y],[u,z-6],[14,z],[-14,z],[-u,z-6]]),u=o.l>40?16:15;b.sec('body',P(u,H+.5),-L,L,1.6);cl(-L+3,L-3);for(const q of[1,-1])b.ex('body',rr(-L+7,bot+3,L*2-14,Math.max(4,H-bot-11),2),1,.4,q*(u+.2));nut(L*.45);nut(-L*.45)}}
 else if(k=='ahalka'){for(const x of o.t?[-40,40]:[-w*.55,w*.55]){b.sec('body',waist(o.t?12:14,9.5),x-8,x+8,1);cl(x-8,x+8);nut(x)}}
 else if(k=='halka'){const q=o.t?[-40,40]:[-w*.6,w*.6];for(const x of q){b.ex('body',`M${x-9},${bot-3}H${x+9}L${x+11},${H}H${x-11}Z`,W,1.2);cl(x-11,x+11);b.gear('steel','z',[x,H+3,0],5.5,6,.3,13,20,.8);b.bolt(x,H+3,2.5,19.5)}}
 else{let cut='';if(k=='isk'&&h>9)for(let i=0;i<3;i++){const s=(B-A-12)/3,x=A+6+i*s;cut+=`M${x+5},${bot+2.5}h${s-8}l-4,${Math.max(4,h-7)}h${8-s}z`}if(k=='kons'&&h>15)cut=rr(A+14,bot+4,(B-A)*.55,h-10,4);
  const f=k=='kons'?fw+8:0;b.ex('body',`M${A+3},${bot-3}H${B+f}Q${B+f-2},${bot+6} ${B-6},${H+.5}H${A}V${bot}Z`+cut,k=='isk'?20:W,1.3);if(!o.t)b.box('body',A,bot-1.5,0,B-A+f,4,Math.min(28,24+w*.05),1);cl(A,B-6);
  for(const x of[A+14,B-24]){if(k=='qd'){b.ex('steel',`M${x-7},${H-3}h30q5,0 5,4t0,0q0,4 -5,4h-30z`.replace('t0,0',''),4.5,1.2,17.5);b.cyl('steel','z',[x,H+2,0],6.5,12,21,1);b.box('steel',x+21,H-2,20.5,5,7,3,.8)}else{b.gear('steel','z',[x,H+3,0],5.8,6,.3,13,19,.8);b.bolt(x,H+3,2.5,18.5)}}}
 if(o.t){const r=o.r;for(const x of ['halka','ahalka','taban','alcak'].includes(k)?[-40,40]:[A+14+fw*.7,B-6+fw*.7]){b.sec('body',poly([[-r-1,-r-5],[r+1,-r-5],[r+6,-r+1],[r+6,r-3],[r,r+5],[-r,r+5],[-r-6,r-3],[-r-6,-r+1]])+circ(0,0,r,40),x-10,x+10,1);for(const s of[1,-1]){b.box('dark',x-10.1,-.5,s*(r+3),20.2,1,6.3,.05);for(const d of[-5,5]){b.cyl('steel','y',[x+d,0,s*(r+3)],2.3,r-3,r+.6,.4,16)}}}}}
/* ---------- Yedek nişangâh ve aksesuar ---------- */
const BU={inik(b,f){b.box('body',-19,-5,0,38,8,23,1.5);b.box('body',f?-14:-16,-9,0,30,5,15,1.2);for(const s of[1,-1])b.box('body',-15,-9.5,s*9,28,6,2.5,.6);b.pin('steel',f?-13:13,-4,2.2,-13,13);b.bolt(0,0,1.8,11.5)},
 kalk(b,f){b.box('body',-16,-5,0,32,8,23,1.5);b.pin('steel',0,-4,2.5,-13,13);b.bolt(9,0,1.8,11.5);if(f){for(const s of[1,-1])b.ex('body','M-6,-4L-5,-38L-2,-43H3L5,-38L6,-4Z',2.8,.8,s*7.5);b.box('body',-5,-22,0,10,18,15,1);b.cyl('steel','y',[0,0,0],1.3,20,36,.3,12)}else{b.sec('body',rr(-10,-44,20,40,7)+rr(-6.5,-40,13,16,5),-4,4,1);b.sec('steel',circ(0,-32,6,28)+circ(0,-32,2.2,20),-1.5,1.5,.4);b.gear('steel','z',[0,-32,0],5.5,16,.6,10,15,.5)}},
 ofs(b,f){const tf=new T3.Matrix4().makeTranslation(0,-31,0).multiply(new T3.Matrix4().makeRotationX(.85)).multiply(new T3.Matrix4().makeTranslation(0,34,0));b.box('body',-15,-4,4,30,7,26,1.3);b.box('body',-8,-14,0,16,14,13,1.2,tf);if(f){for(const s of[1,-1])b.ex('body','M-5,-12L-4,-32H4L5,-12Z',2.4,.6,s*6,tf);b.cyl('steel','y',[0,0,0],1.3,12,29,.3,12,tf)}else b.sec('body',rr(-8,-34,16,24,6)+circ(0,-25,2.5,20),-3,3,.8,tf)}};
const AC={fener(b){/* x=0 önde, y=0 ekseni, z yan */b.box('body',-10,6,-6,30,9,10,1.3);b.sec('body',rr(-14,-14,28,28,8)+circ(0,0,11,32),-4,14,1);b.rev('body',[[-40,9],[-38,11],[-30,11],[36,11],[42,13],[48,15],[64,15.5],[66,14.5],[66,13.5],[60,12],[60,0]],'x',[0,0,0],56);b.gear('body','x',[0,0,0],11.6,26,.7,-28,-8,.6);b.gear('body','x',[0,0,0],16,12,1,50,58,.8);b.cyl('rubber','x',[0,0,0],7,-45,-38,1.5,28);b.rev('nickel',[[59,2],[62,10.5],[62.3,12]],'x',[0,0,0],40);b.rev('glass',[[62.5,12.5],[63.5,12.5]],'x',[0,0,0],40)},
 lazer(b){b.box('body',-36,-24,0,72,20,52,2.5);b.box('body',-28,-28,-6,46,5,26,1.5);b.box('body',-26,-5,0,44,9,25,1.5);for(const z of[-17,1,17]){b.cyl('body','x',[0,-14,z],7.5,34,40,1,32);b.rev('lens',[[40,5.5],[40.6,5.5],[41,0]],'x',[0,-14,z],28)}b.gear('body','y',[-16,0,14],7,20,.7,24,31,.7);b.cyl('rubber','y',[10,0,-10],6,27,30.5,1,28);b.cyl('rubber','y',[10,0,12],4.5,24,27,.8,24);b.gear('steel','z',[-6,0,0],5.5,16,.7,12,19,.7);for(const[x,y]of[[-31,-19],[31,-19],[-31,-9],[31,-9]])b.bolt(x,y,1.7,26);b.cyl('body','z',[-20,-14,0],6.5,25,31,1,30);b.box('dark',4,-19,26,20,10,.5,.1)}};
