/* Cảm xúc, sinh hoạt và đi lại. Tất cả chạy trong máy, không gọi Claude. */
function startOffice(st,{onPick,onInfo,tagHost}){
const{T,U,Bag,tex}=G3,still=matchMedia('(prefers-reduced-motion:reduce)').matches,lite=matchMedia('(pointer:coarse)').matches||innerWidth<700;
const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio,lite?1.5:2));R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;st.prepend(R.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(44,1,.1,600);
sc.add(new T.HemisphereLight('#e6eeff','#c9b48e',.55));const sun=new T.DirectionalLight('#ffe6c2',.72);sun.position.set(-16,24,16);sun.castShadow=true;sun.shadow.mapSize.set(lite?1024:2048,lite?1024:2048);Object.assign(sun.shadow.camera,{left:-24,right:24,top:20,bottom:-20,near:1,far:70});sun.shadow.bias=-.0008;sun.shadow.normalBias=.04;sc.add(sun);
const world=buildWorld(sc,lite);makeCast(A).forEach(a=>sc.add(a.g));
const by=Object.fromEntries(A.map(a=>[a.id,a])),pick=l=>l[Math.floor(Math.random()*l.length)],rr=(a,b)=>a+Math.random()*(b-a),clamp=v=>Math.max(0,Math.min(100,v));
/* ---- Tìm đường (A*) ---- */
const C=.3,X0=-22,Z0=-10,NX=147,NZ=86,wallk=new Uint8Array(NX*NZ);
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+i*C,z=Z0+j*C;if(i<2||j<2||i>NX-3||j>NZ-3||world.solid.some(([a,b,c,d])=>x>a-.2&&x<c+.2&&z>b-.2&&z<d+.2))wallk[j*NX+i]=1}
const cell=(x,z)=>{let i=Math.max(2,Math.min(NX-3,Math.round((x-X0)/C))),j=Math.max(2,Math.min(NZ-3,Math.round((z-Z0)/C)));if(!wallk[j*NX+i])return j*NX+i;for(let r=1;r<9;r++){let b=-1,bd=1e9;for(let q=-r;q<=r;q++)for(let p=-r;p<=r;p++){if(Math.max(Math.abs(p),Math.abs(q))!==r)continue;const u=i+p,v=j+q;if(u<1||v<1||u>=NX-1||v>=NZ-1||wallk[v*NX+u])continue;const d=Math.hypot(X0+u*C-x,Z0+v*C-z);if(d<bd){bd=d;b=v*NX+u}}if(b>=0)return b}return j*NX+i};
const pt=c=>[X0+c%NX*C,Z0+Math.floor(c/NX)*C],clear=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.12);for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n;if(wallk[Math.round((z-Z0)/C)*NX+Math.round((x-X0)/C)])return false}return true};
const G=new Float32Array(NX*NZ),F=new Float32Array(NX*NZ),from=new Int32Array(NX*NZ);
function route(x,z,tx,tz){const s=cell(x,z),e=cell(tx,tz);if(s===e)return[pt(e)];G.fill(1e9);from.fill(-1);const h=[],ex=e%NX,ez=Math.floor(e/NX);const push=c=>{h.push(c);let i=h.length-1;while(i>0){const p=(i-1)>>1;if(F[h[p]]<=F[h[i]])break;[h[p],h[i]]=[h[i],h[p]];i=p}},pop=()=>{const t=h[0],l=h.pop();if(h.length){h[0]=l;let i=0;for(;;){let a=2*i+1;if(a>=h.length)break;if(a+1<h.length&&F[h[a+1]]<F[h[a]])a++;if(F[h[i]]<=F[h[a]])break;[h[i],h[a]]=[h[a],h[i]];i=a}}return t};
  G[s]=0;F[s]=0;push(s);const done=new Uint8Array(NX*NZ);while(h.length){const c=pop();if(c===e)break;if(done[c])continue;done[c]=1;const i=c%NX,j=(c-i)/NX;for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++){if(!p&&!q)continue;const n=c+q*NX+p;if(wallk[n]||(p&&q&&(wallk[c+p]||wallk[c+q*NX])))continue;const g=G[c]+(p&&q?1.414:1);if(g<G[n]-1e-4){G[n]=g;from[n]=c;F[n]=g+Math.hypot(i+p-ex,j+q-ez);push(n)}}}
  if(from[e]<0)return null;const P=[];for(let c=e;c>=0;c=from[c])P.unshift(pt(c));const o=[P[0]];let i=0;while(i<P.length-1){let k=Math.min(P.length-1,i+40);while(k>i+1&&!clear(P[i],P[k]))k--;o.push(P[k]);i=k}return o}
/* ---- Biểu tượng cảm xúc ---- */
const icon=f=>new T.SpriteMaterial({map:tex(128,128,g=>{g.fillStyle='#fffffff2';g.beginPath();g.arc(64,56,48,0,7);g.fill();g.beginPath();g.moveTo(48,96);g.lineTo(64,122);g.lineTo(80,96);g.fill();g.lineCap=g.lineJoin='round';f(g)}),depthTest:false,fog:false});
const txt=(s,c,z=54)=>g=>{g.fillStyle=c;g.font=`800 ${z}px "Be Vietnam Pro",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,64,58)};
const I={tim:icon(g=>{g.fillStyle='#ee5a78';g.beginPath();g.moveTo(64,88);g.bezierCurveTo(20,58,34,24,64,44);g.bezierCurveTo(94,24,108,58,64,88);g.fill()}),zzz:icon(txt('Zz','#6d76ad',46)),nhac:icon(g=>{g.strokeStyle=g.fillStyle='#2f8587';g.lineWidth=7;g.beginPath();g.moveTo(52,76);g.lineTo(52,34);g.lineTo(84,28);g.lineTo(84,70);g.stroke();[[44,78],[76,72]].forEach(([x,y])=>{g.beginPath();g.ellipse(x,y,10,8,0,0,7);g.fill()})}),
 mua:icon(g=>{g.fillStyle='#8f9ab0';[[46,50,15],[66,42,20],[84,52,14]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()});g.fillRect(44,50,42,15);g.strokeStyle='#5aa9d8';g.lineWidth=5;[48,64,80].forEach(x=>{g.beginPath();g.moveTo(x,74);g.lineTo(x-5,88);g.stroke()})}),cam:icon(txt('!','#e0483e',66)),hoi:icon(txt('?','#d98a1f',60)),cham:icon(txt('…','#7a7284',62)),sao:icon(g=>{g.fillStyle='#f2b632';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?15:34;g.lineTo(64+Math.cos(a)*r,57+Math.sin(a)*r)}g.fill()}),
 bat:icon(g=>{g.strokeStyle='#e0483e';g.lineWidth=7;g.beginPath();for(let i=0;i<5;i++)g.lineTo(38+i*13,i%2?40:70);g.stroke()}),phe:icon(g=>{g.fillStyle='#8f5f3b';g.fillRect(42,46,34,32);g.strokeStyle='#8f5f3b';g.lineWidth=6;g.beginPath();g.arc(78,60,9,-1.5,1.5);g.stroke();g.lineWidth=4;[52,64].forEach(x=>{g.beginPath();g.moveTo(x,40);g.quadraticCurveTo(x+6,32,x,24);g.stroke()})})};
A.forEach(a=>{a.sp=new T.Sprite(I.tim);a.sp.scale.setScalar(.001);a.sp.renderOrder=5;a.sp.raycast=()=>{};sc.add(a.sp)});
const emo=(a,k,d=3)=>{a.ek=k;a.et=d;a.sp.material=I[k]};
/* ---- Câu nói ---- */
const SAY={lam:{kt:['Lệch 1 đồng ở đâu ta?','Nợ bằng Có rồi!','Hóa đơn này thiếu ngày…','Sắp chốt sổ quý 4 rồi'],bh:['Đơn mới về nè!','Caption này được đấy','Tính lại phí sàn đã','Video này cần móc câu']},ngu:['Khò… khò…','5 phút nữa thôi…','Mơ thấy hết việc rồi'],dt:['Xem nốt clip này đã','Sếp không thấy đâu','Haha, buồn cười quá'],cafe:['Cà phê là chân ái','Tỉnh cả người!'],luoi:['Chưa muốn làm gì hết…','Nằm tí rồi tính'],game:['Đỡ này!','Ván nữa đi!','Ăn gian quá!'],hop:['Tôi có ý này','Đồng ý!','Họp nhanh nhé'],buon:['Hôm nay buồn quá…','Làm sai rồi…','Nhớ nhà ghê'],nhay:['Quẩy lên nào!','Vui quá đi!'],ngam:['Núi đẹp thật','Mây hồng kìa'],co:['Gió mát ghê','Cỏ thơm quá'],ghe:['Ngồi nắng thích thật','Hít thở chút đã'],live:['Chào cả nhà mình!','Mẫu này còn đủ size nha'],van:['Mỏi lưng quá…'],mung:['Xong rồi!','Quá đã!'],di:[]};
const CHAT=[['Trưa nay ăn gì?','Bún chả đi!','vui'],['Bạn làm tốt lắm!','Thật hả? Cảm ơn nha','vui'],['Kể nghe chuyện này…','Haha, thật á?','vui'],['Sao lấy bút của tôi?','Ơ, tưởng bút chung!','gian'],['Cuối tuần đi núi không?','Đi luôn!','vui'],['Số này lệch rồi','Đâu, bạn nhập nhầm mà','gian']];
const LAB={lam:'Đang làm việc',ngu:'Đang ngủ gật tại bàn',dt:'Đang lười, lướt điện thoại',cafe:'Đang uống cà phê',luoi:'Đang nằm lười trên ghế',game:'Đang chơi game',hop:'Đang họp',buon:'Đang buồn, trốn một góc',nhay:'Đang nhảy múa',ngam:'Đang ngắm núi',co:'Đang nằm dài trên cỏ',ghe:'Đang ngồi hóng gió',live:'Đang quay video bán hàng',van:'Đang vươn vai',mung:'Đang ăn mừng',chat:'Đang tám chuyện',di:'Đang đi dạo',viec:'Đang làm việc bạn giao'};
const say=(a,s,d=3.2)=>{a.say=s;a.sayT=d};
/* ---- Chọn việc ---- */
const spot=(t,a)=>{const l=world.spots.filter(s=>s.t===t&&(!s.use||s.use===a)&&(!s.own||s.own===a.id));return l.length?pick(l):null};
const DUR={lam:[14,34],ngu:[12,24],dt:[9,18],cafe:[8,14],luoi:[12,24],game:[14,24],hop:[14,22],buon:[9,16],nhay:[7,13],ngam:[8,15],co:[14,26],ghe:[11,22],live:[12,20],van:[3.5,5]};
const AT={lam:'ban',ngu:'ban',dt:'ban',van:'ban'};
function go(a,act,s,warp){if(a.spot&&a.spot!==s&&a.spot.use===a)a.spot.use=null;const old=a.spot;a.spot=s;if(s)s.use=a;a.act=act;a.talk=null;const same=old===s&&a.on;
  if(warp){a.x=s.x;a.z=s.z;a.ry=s.r;a.path=null;a.on=true;begin(a);a.t*=Math.random();return}
  if(same){begin(a);return}
  const P=[];let sx=a.x,sz=a.z;if(old&&a.on&&old.h!==0){P.push([old.ax,old.az]);sx=old.ax;sz=old.az}
  const r=route(sx,sz,s.ax,s.az);if(!r){a.x=s.ax;a.z=s.az}else P.push(...r);P.push([s.ax,s.az],[s.x,s.z]);a.path=P;a.on=false;a.pi=0}
function begin(a){const d=DUR[a.act]||[6,10];a.t=a.busy?1e9:rr(...d);a.age=0;a.on=true;if(a.act==='ngu'||a.act==='luoi'&&a.en<50)emo(a,'zzz',a.t);else if(a.act==='buon')emo(a,'mua',a.t);else if(a.act==='nhay')emo(a,'nhac',a.t);else if(a.act==='cafe')emo(a,'phe',3);else if(a.act==='live')emo(a,'tim',5);if(!a.busy&&SAY[a.act]&&Math.random()<.4)speak(a)}
const speak=a=>{const l=SAY[a.act];if(l)say(a,pick(Array.isArray(l)?l:l[a.b]))};
let mode='tu',modeT=0;
function decide(a,warp){if(a.busy){go(a,'lam',world.spots.find(s=>s.own===a.id),warp);return}
  const e=a.en,v=a.vui,L=a.lz,o=a.hd,w={lam:(1.5-L)*(e>25?2:.5)*(v>30?1:.55),dt:L*1.1,ngu:e<45?L*1.6+(45-e)/30:L*.15,van:.18,cafe:.35+(e<55?.5:0),luoi:L*.8+(e<40?.6:0),game:.25+o*.5,nhay:v>62?o*.7:.03,ngam:.32,co:.18+L*.45,ghe:.4,live:a.b==='bh'?.45:0,hop:.14,buon:v<30?2.6:.03,chat:o*1.25};
  if(mode==='lam'){for(const k in w)w[k]*=k==='lam'?14:k==='dt'?1.2:.12}else if(mode==='choi'){w.lam*=.04;w.ngu*=.5;w.game*=2;w.nhay*=2;w.co*=1.8}
  if(a.act&&a.act!=='lam')w[a.act]*=.12;if(mode==='tu'&&warp)w.lam*=1.1;
  for(let n=0;n<8;n++){let s=0;for(const k in w)s+=w[k];let q=Math.random()*s,k;for(k in w){q-=w[k];if(q<=0)break}
    if(k==='chat'){if(!warp&&chat(a))return;w.chat=0;continue}const p=spot(AT[k]||k,a);if(p){go(a,k,p,warp);return}w[k]=0}
  go(a,'lam',world.spots.find(s=>s.own===a.id),warp)}
function chat(a){const l=A.filter(b=>b!==a&&b.on&&!b.talk&&!b.busy&&['lam','dt','cafe','luoi','ghe','ngam','buon'].includes(b.act)&&Math.hypot(b.x-a.x,b.z-a.z)<17);if(!l.length)return false;const sad=l.filter(b=>b.act==='buon'),b=sad.length&&Math.random()<.8?sad[0]:pick(l),sp=b.spot;
  // đứng chỗ trống gần bạn
  let best,bd=9;for(let i=0;i<16;i++){const q=i/16*6.283,x=b.x+Math.sin(q)*1.05,z=b.z+Math.cos(q)*1.05;if(wallk[Math.round((z-Z0)/C)*NX+Math.round((x-X0)/C)]||!clear([x,z],[b.x+Math.sin(q)*.6,b.z+Math.cos(q)*.6])&&sp.h===0)continue;const d=Math.abs(Math.sin((q-sp.r)/2))+Math.random()*.2;if(d<bd){bd=d;best=[x,z]}}if(!best)return false;
  const s={t:'x',x:best[0],z:best[1],ax:best[0],az:best[1],h:0,r:Math.atan2(b.x-best[0],b.z-best[1])};go(a,'chat',s);a.goal=b;b.t=Math.max(b.t,14);return true}
function meet(a){const b=a.goal;a.goal=null;if(!b||!b.on||b.busy||b.talk||Math.hypot(a.x-b.x,a.z-b.z)>1.7){decide(a);return}const sad=b.act==='buon'||b.vui<32,c=sad?['Có chuyện gì thế, kể tôi nghe','Cảm ơn bạn, đỡ buồn rồi','vui']:pick(CHAT);a.talk={w:b,c,i:0,n:0,lead:1};b.talk={w:a,c,i:0,n:0};a.t=b.t=8.5;a.age=0;say(a,c[0],3);if(sad)emo(a,'tim',4)}
function endTalk(a){const{w:b,c}=a.talk,g=c[2]==='gian';[a,b].forEach(p=>{p.talk=null;p.vui=clamp(p.vui+(g?-14:p.act==='buon'?45:13));emo(p,g?'bat':'tim',2.6)});b.t=b.act==='buon'?.5:rr(3,8);a.t=0}
/* ---- Khung xương: tư thế đích ---- */
const J=()=>({y:0,bx:0,l:0,r:0,hx:0,hy:0,hz:0,La:0,Ra:0,Lz:-.14,Rz:.14,Le:-.12,Re:-.12,Lt:0,Rt:0,Lk:0,Rk:0});
const sit=(p,h=.45)=>{p.y=h-.44;p.Lt=p.Rt=-1.5;p.Lk=p.Rk=1.42;return p};
function pose(a,t){const p=J(),s=Math.sin,q=a.ph,v=a.vui;let f=v>70?'vui':v<30?'buon':'thuong';p.hy=s(t*.45+q*3)*.22;p.l=s(t*1.8+q)*.012;p.prop=null;
  if(a.path){const run=a.busy||a.act==='mung',k=run?1.05:v<30?.42:.66,w=s(a.step),W=Math.cos(a.step);p.Lt=-w*k;p.Rt=w*k;p.Lk=Math.max(0,W)*k*1.25;p.Rk=Math.max(0,-W)*k*1.25;p.La=w*k*.85;p.Ra=-w*k*.85;p.Le=p.Re=run?-1.35:-.3;p.y=Math.abs(W)*.035*(v>70?1.8:1);p.l=run?.2:v<30?.16:.04;p.r=w*.03;p.hy=0;if(v<30){p.hx=.38;p.La*=.4;p.Ra*=.4}else if(v>75&&!run){p.hz=w*.09}f=run?'tap':f;return[p,f]}
  const h=a.spot?.h||0;switch(a.act){
  case'lam':sit(p,h);p.l=.12;p.La=-.86+s(t*13+q)*.05;p.Ra=-.86+s(t*13+q+2)*.05;p.Le=p.Re=-.72;p.Lz=.1;p.Rz=-.1;p.hx=.16;p.hy=s(t*.7+q)*.16;f=a.busy?'tap':(a.age%11<3.2&&v>30)?'tap':f;if(a.busy){p.La=-.86+s(t*24)*.09;p.Ra=-.86+s(t*24+2)*.09}break;
  case'ngu':sit(p,h);p.l=.62+s(t*1.5)*.03;p.hx=.42;p.hz=.35;p.hy=.3;p.La=p.Ra=-1.75;p.Le=p.Re=-.9;p.Lz=.35;p.Rz=-.35;f='ngu';break;
  case'dt':sit(p,h);p.l=-.16;p.Ra=-.95;p.Re=-1.15;p.La=-.5;p.Le=-1.2;p.hx=.3;p.hz=.12;p.hy=.1;p.Rt=-1.72;p.Rk=1.1;p.prop='dt';f=a.age%7<2.4?'cuoi':'met';break;
  case'van':sit(p,h);p.La=p.Ra=-2.85+s(t*2)*.1;p.Lz=-.3;p.Rz=.3;p.Le=p.Re=-.3;p.l=-.2;p.hx=-.25;f='ngu';break;
  case'luoi':sit(p,h);p.l=-.42;p.La=-.4;p.Ra=-.4;p.Lz=-.75;p.Rz=.75;p.Lk=p.Rk=.75;p.hx=.12;p.hz=s(t*.5)*.12+.12;f=a.en<50?'ngu':'met';break;
  case'game':sit(p,h);p.l=.2+s(t*3+q)*.05;p.La=p.Ra=-.72;p.Le=p.Re=-1.1;p.Lz=.22;p.Rz=-.22;p.r=s(t*2.3+q)*.13;p.hx=.05;p.hz=s(t*2.3+q)*.12;p.prop='tay';f=a.age%9<3?'cuoi':a.age%9<5?'ngac':'tap';break;
  case'hop':sit(p,h);p.l=.06;p.La=-.8;p.Le=-.8;{const g=Math.floor(t/3+q)%3===0;p.Ra=g?-1.3+s(t*5)*.25:-.8;p.Re=g?-.9:-.8;p.hx=g?-.05:.06+Math.max(0,s(t*3+q))*.12;f=g?'cuoi':f}break;
  case'cafe':p.Ra=-.95-Math.max(0,s(t*.9+q))*.35;p.Re=-1.15-Math.max(0,s(t*.9+q))*.75;p.La=-.1;p.hx=-.04-Math.max(0,s(t*.9+q))*.12;p.prop='coc';f=s(t*.9+q)>.4?'ngu':'vui';break;
  case'buon':p.y=-.3;p.Lt=p.Rt=-2.15;p.Lk=p.Rk=2.35;p.l=.5;p.hx=.42+s(t*1.1)*.05;p.La=p.Ra=-1.35;p.Le=p.Re=-.85;p.Lz=.3;p.Rz=-.3;p.r=s(t*.9)*.03;p.hy=0;f='buon';break;
  case'nhay':{const b=t*6.2+q;p.y=Math.abs(s(b))*.09;p.r=s(b)*.16;p.hz=-s(b)*.2;p.La=-1.6+s(b)*1.15;p.Ra=-1.6-s(b)*1.15;p.Le=p.Re=-.8;p.Lz=-.5;p.Rz=.5;p.Lt=Math.min(0,s(b))*.6;p.Rt=Math.min(0,-s(b))*.6;p.Lk=-p.Lt*1.6;p.Rk=-p.Rt*1.6;p.spin=s(b*.25)*.7;f='cuoi';break}
  case'ngam':p.La=p.Ra=.5;p.Le=p.Re=-.5;p.Lz=.25;p.Rz=-.25;p.hx=-.12;p.hy=s(t*.4+q)*.5;f=v<30?'buon':'vui';break;
  case'co':p.bx=-1.5;p.y=.13;p.La=p.Ra=-2.7;p.Le=p.Re=-1.9;p.Lz=-.5;p.Rz=.5;p.Lt=-.95;p.Lk=1.5;p.Rt=-1.25;p.Rk=1.15+s(t*2)*.25;p.hy=s(t*.3+q)*.25;f=a.age%12<7?'ngu':'vui';break;
  case'ghe':sit(p,h);p.l=-.1;p.La=p.Ra=-.35;p.Le=p.Re=-.7;p.Lk=1.35+s(t*2.4+q)*.35;p.Rk=1.35-s(t*2.4+q)*.35;p.hx=-.08;p.hy=s(t*.5+q)*.4;break;
  case'live':{const g=Math.floor(t/2.6)%3;p.y=Math.abs(s(t*3))*.02;p.La=-1.25;p.Le=-.35;p.Lz=-.25;p.Ra=g?-2.5:-1;p.Rz=g?.45+s(t*9)*.28:.1;p.Re=g?-.55:-1.2;p.r=s(t*1.6)*.07;p.hz=s(t*1.6)*.1;p.prop='ao';f=g===1?'cuoi':'vui';break}
  case'mung':{const b=t*7;p.y=Math.max(0,s(b))*.26;p.La=p.Ra=-2.8;p.Lz=-.35+s(b*2)*.15;p.Rz=.35-s(b*2)*.15;p.Le=p.Re=-.2;p.Lk=p.Rk=Math.max(0,s(b))*.8;p.Lt=p.Rt=-Math.max(0,s(b))*.35;f='cuoi';break}
  }
  if(a.talk){const me=(a.talk.lead?1:0)===(Math.floor(a.age/2.8)%2?0:1),g=a.talk.c[2]==='gian'&&a.age>2.6,stand=!a.spot||a.act==='chat';if(stand)p.La=-.15;if(me&&a.act!=='buon'){p.Ra=-1.2+s(t*6)*.3;p.Re=-1.1+s(t*4.3)*.3;p.Rz=.25;p.r=s(t*3)*.05}p.hx=me?-.05:.08+Math.max(0,s(t*4))*.1;p.prop=null;const b=a.talk.w,d=Math.atan2(b.x-a.x,b.z-a.z)-a.ry;p.hy=Math.max(-1,Math.min(1,Math.atan2(Math.sin(d),Math.cos(d))));f=g?'gian':a.age>2.8?(me?'vui':'cuoi'):a.act==='buon'?'buon':'vui'}
  if(a.joy>0){f='cuoi';p.Ra=-2.6;p.Rz=.4+s(t*12)*.25;p.Re=-.3}
  return[p,f]}
const K=['y','bx','l','r','hx','hy','hz','La','Ra','Lz','Rz','Le','Re','Lt','Rt','Lk','Rk'];
A.forEach((a,i)=>{Object.assign(a,{x:0,z:0,ry:0,ph:i*1.7,step:0,en:rr(35,95),vui:rr(38,92),cur:J(),on:false,age:0,t:0,joy:0,blink:rr(1,4)})});
if(still)A.forEach(a=>go(a,'lam',world.spots.find(s=>s.own===a.id),true));
else{// cảnh mở đầu: mỗi người một việc
  const st0={'ngan-hang':'ngu','hoa-don':'game','cham-soc-khach':'live','kich-ban':'luoi','viet-noi-dung':'co','thi-truong':'nhay','xu-huong':'dt','hach-toan':'game'};A.forEach(a=>{const k=st0[a.id],s=k&&spot(AT[k]||k,a);if(k==='ngu')a.en=20;if(k==='nhay')a.vui=90;s?go(a,k,s,true):decide(a,true)})}
function step(a,dt,t){a.age+=dt;if(a.joy>0)a.joy-=dt;if(a.sayT>0)a.sayT-=dt;
  if(a.path){let q=a.path[a.pi],dx=q[0]-a.x,dz=q[1]-a.z,d=Math.hypot(dx,dz),sp=a.busy?3.1:a.vui<30?.8:a.vui>75?1.55:1.25,m=sp*dt;a.step+=m*(a.busy?4.6:6.2);while(d<=m){a.x=q[0];a.z=q[1];m-=d;if(++a.pi>=a.path.length){a.path=null;break}q=a.path[a.pi];dx=q[0]-a.x;dz=q[1]-a.z;d=Math.hypot(dx,dz)}
    if(a.path){a.x+=dx/d*m;a.z+=dz/d*m;turn(a,Math.atan2(dx,dz),dt*9)}else{if(a.act==='chat'){a.on=true;meet(a)}else begin(a)}}
  else{if(a.act==='chat'&&a.talk){const b=a.talk.w;turn(a,Math.atan2(b.x-a.x,b.z-a.z),dt*7)}else if(a.spot)turn(a,a.spot.r,dt*7);
    a.t-=dt;const f={lam:[-.55,-.12],ngu:[3.4,.35],dt:[.5,.5],cafe:[3,1],luoi:[2,.6],game:[-.3,1],hop:[-.5,.1],buon:[.4,1.1],nhay:[-1.2,1.4],ngam:[.9,1],co:[2.2,1.1],ghe:[1.5,.9],live:[-.7,.7],van:[1,.4]}[a.act];if(f&&!a.busy){a.en=clamp(a.en+f[0]*dt);a.vui=clamp(a.vui+(f[1]*.6-(a.vui-46)*.016)*dt)}
    if(a.talk){if(a.talk.lead&&a.age>2.8&&!a.talk.n){a.talk.n=1;say(a.talk.w,a.talk.c[1],3)}if(a.talk.lead&&a.t<=0)endTalk(a)}
    else if(a.t<=0&&!still){if(a.act==='game'){const w=Math.random()<.5;a.vui=clamp(a.vui+(w?18:-20));emo(a,w?'sao':'bat',3);say(a,w?'Thắng rồi!':'Thua mất rồi…');}
      else if(a.act==='lam'&&!a.busy){const r=Math.random();if(r<.2){a.vui=clamp(a.vui-34);emo(a,'bat',3);say(a,'Ôi, nhập nhầm rồi…')}else if(r<.42){a.vui=clamp(a.vui+20);emo(a,'sao',3);say(a,'Xong một việc!')}}decide(a)}
    else if(!a.talk&&!a.busy&&Math.random()<dt*.028)speak(a)}
}
const turn=(a,r,k)=>{const d=Math.atan2(Math.sin(r-a.ry),Math.cos(r-a.ry));a.ry+=d*Math.min(1,k)};
function rig(a,dt,t){const[p,f]=pose(a,t),c=a.cur,k=1-Math.exp(-dt*13);K.forEach(n=>c[n]+=(p[n]-c[n])*k);a.blink-=dt;if(a.blink<-.13)a.blink=rr(1.8,5);const op=f==='thuong'||f==='tap'||f==='met';a.setFace(op&&a.blink<0?'ngu':f);
  const fy=world.floorY(a.x,a.z);a.fy=(a.fy??fy)+(fy-(a.fy??fy))*Math.min(1,dt*9);a.g.position.set(a.x,a.fy,a.z);a.g.rotation.y=a.ry+(p.spin||0);
  a.body.rotation.x=c.bx;a.body.position.y=c.y;a.torso.rotation.set(c.l,0,c.r);a.neck.rotation.set(c.hx,c.hy,c.hz);a.arm[0][0].rotation.set(c.La,0,c.Lz);a.arm[1][0].rotation.set(c.Ra,0,c.Rz);a.arm[0][1].rotation.x=c.Le;a.arm[1][1].rotation.x=c.Re;a.leg[0][0].rotation.x=c.Lt;a.leg[1][0].rotation.x=c.Rt;a.leg[0][1].rotation.x=c.Lk;a.leg[1][1].rotation.x=c.Rk;
  for(const n in a.prop)a.prop[n].visible=n===p.prop;a.sh.scale.setScalar(1-Math.min(.4,c.y));
  a.et=(a.et||0)-dt;const z=a.et>0?.42+Math.sin(t*4)*.02:.001,q=a.sp.scale.x+(z-a.sp.scale.x)*Math.min(1,dt*10);a.sp.scale.setScalar(Math.max(.001,q));a.sp.visible=q>.02;a.top=c.bx<-.5?.75:1.42*a.sk+c.y+(a.cur.l>.3?-.2:0);a.sp.position.set(a.x+.34,a.fy+a.top+.12,a.z)}
/* ---- Máy quay ---- */
const oc=new T.OrbitControls(cam,R.domElement);oc.enableDamping=!still;oc.maxPolarAngle=1.5;oc.minDistance=2.2;oc.maxDistance=48;oc.addEventListener('change',()=>{if(cam.position.y<.6)cam.position.y=.6});
let W=0,HH=0,fly=null,wide=true,fol=null,shift=.2;const home=()=>{const k=Math.max(.92,1.62/(W/HH));return{t:new T.Vector3(0,.3,.4),p:new T.Vector3(0,.3+11.4*k,.4+24.6*k),s:Math.min(.2,.2/k+.02)}};
const proj=()=>cam.setViewOffset(W,HH,0,-HH*shift,W,HH);
const to=d=>{if(still){oc.target.copy(d.t);cam.position.copy(d.p);shift=d.s;proj();oc.update()}else fly={...d,k:0,a:oc.target.clone(),b:cam.position.clone(),s0:shift}};
const goHome=()=>{wide=true;fol=null;to(home())};
const focus=id=>{const a=by[id];wide=false;fol=a;const f=new T.Vector3(a.x,a.fy+.75,a.z),yaw=a.act==='live'&&!a.path?-1.15:a.path?0:Math.max(-.8,Math.min(.8,Math.atan2(Math.sin(a.ry),Math.cos(a.ry))));a.fx0=[a.x,a.z];to({t:f,p:f.clone().add(new T.Vector3(Math.sin(yaw*.6+.12)*3.9,1.55,Math.cos(yaw*.6+.12)*3.9)),s:.04})};
oc.addEventListener('start',()=>{fly=null;wide=false});
const size=()=>{W=st.clientWidth;HH=st.clientHeight;if(!W||!HH)return;R.setSize(W,HH);cam.aspect=W/HH;if(wide){const h=home();oc.target.copy(h.t);cam.position.copy(h.p);shift=h.s;fly=null}proj();oc.update()};const ro=new ResizeObserver(size);ro.observe(st);
/* ---- Bấm chọn ---- */
const ray=new T.Raycaster(),cv=R.domElement;let dn=null,mv=0;const groups=A.map(a=>a.g),hit=e=>{const r=cv.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/W*2-1,y:1-(e.clientY-r.top)/HH*2},cam);return ray.intersectObjects(groups,true).find(h=>h.object.userData.a)?.object.userData.a};let hov=null;
cv.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);addEventListener('pointerup',e=>{if(dn&&e.target===cv&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<6){const i=hit(e);if(i)onPick(i)}dn=null});cv.addEventListener('pointermove',e=>{const n=performance.now();if(!dn&&e.pointerType==='mouse'&&n-mv>70){mv=n;hov=hit(e)||null;cv.style.cursor=hov?'pointer':'grab'}});cv.addEventListener('pointerleave',()=>hov=null);
/* ---- Bảng tên, câu nói ---- */
A.forEach(a=>{const b=document.createElement('button');b.type='button';b.dataset.id=a.id;b.className=a.b;b.textContent=a.n;b.onclick=()=>onPick(a.id);tagHost.append(b);a.tag=b;a.tx=a.n});
let sel=null;const v=new T.Vector3(),fl=[];
function tags(){const L=A.map(a=>{v.set(a.x,a.fy+a.top+.16,a.z).project(cam);const talk=a.sayT>0&&!still,pr=(a.id===sel?8:0)+(a.busy?6:0)+(a.id===hov?7:0)+(talk?3:0),x=(v.x+1)*W/2,y=(1-v.y)*HH/2,s=talk?a.say:a.n;if(s!==a.tx){a.tx=s;a.tag.textContent=s;a.tw=0;a.tag.classList.toggle('say',talk)}return{a,x,y,pr,ok:v.z<1&&x>-30&&x<W+30&&y>20&&y<HH+20}});
  L.sort((p,q)=>q.pr-p.pr||q.y-p.y);const done=[];L.forEach(p=>{const{a}=p,b=a.tag;if(!a.tw){a.tw=b.offsetWidth;a.th=b.offsetHeight}const w=a.tw,h=a.th;p.x=Math.max(w/2+4,Math.min(W-w/2-4,p.x));if(p.ok&&(p.pr||W>560)&&!done.some(q=>Math.abs(p.x-q.x)<(w+q.w)/2+2&&Math.abs(p.y-q.y)<(h+q.h)/2+2)){done.push({x:p.x,y:p.y,w,h});b.style.visibility='visible';b.style.transform=`translate(${p.x-w/2}px,${p.y-h}px)`}else b.style.visibility='hidden'})}
const paper=(f,t)=>{if(still)return;const b=new Bag();b.box('#fff',0,0,0,.34,.015,.44);b.box('#7fb9c0',0,.016,-.1,.22,.004,.03);b.box('#7fb9c0',0,.016,0,.22,.004,.03);const o=b.mesh(new T.MeshBasicMaterial({vertexColors:true}),false,false);sc.add(o);fl.push({o,f:by[f],t:by[t],k:0})};
/* ---- Vòng lặp ---- */
const ck=new T.Clock();let fr=0,it=0,slow=0,low=0;
const frame=()=>{const dt=Math.min(ck.getDelta(),.06),t=ck.elapsedTime;if(!W)return;fr++;if(fr>40&&low<3){slow=slow*.97+(dt>.034?.03:0);if(slow>.6){low++;slow=0;if(low===1)R.setPixelRatio(1);else if(low===2){R.shadowMap.enabled=false;sc.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>m.needsUpdate=true)})}else R.setPixelRatio(.75)}}if(modeT>0&&(modeT-=dt)<=0)mode='tu';
  A.forEach(a=>{const x=a.x,z=a.z;if(!still)step(a,dt,t);rig(a,still?1:dt,still?0:t);if(a===fol){const X=a.x-x,Z=a.z-z;if(fly){fly.t.x+=X;fly.t.z+=Z;fly.p.x+=X;fly.p.z+=Z}else{oc.target.x+=X;oc.target.z+=Z;cam.position.x+=X;cam.position.z+=Z}}});
  if(fly){fly.k=Math.min(1,fly.k+dt/1.1);const e=1-Math.pow(1-fly.k,3);oc.target.lerpVectors(fly.a,fly.t,e);cam.position.lerpVectors(fly.b,fly.p,e);shift=fly.s0+(fly.s-fly.s0)*e;proj();if(fly.k===1)fly=null}
  oc.update();for(let i=fl.length;i--;){const p=fl[i];p.k+=dt/1.6;if(p.k>=1){sc.remove(p.o);p.o.geometry.dispose();fl.splice(i,1);continue}p.o.position.set(p.f.x+(p.t.x-p.f.x)*p.k,1.4+Math.sin(p.k*Math.PI)*2.4,p.f.z+(p.t.z-p.f.z)*p.k);p.o.rotation.set(.4,p.k*7,0)}
  if(!still)world.tick(t);if(fr<3||!lite&&fr%2===0||lite&&fr%12===0)R.shadowMap.needsUpdate=true;R.render(sc,cam);tags();if((it+=dt)>.4){it=0;onInfo()}};
R.setAnimationLoop(frame);
const info=id=>{const a=by[id],v=a.vui;return{lam:a.busy?LAB.viec:a.path?(a.act==='chat'?'Đang đi tìm bạn tám chuyện':'Đang đi '+({lam:'về bàn làm việc',cafe:'pha cà phê',game:'chơi game',luoi:'tìm ghế nằm lười',buon:'trốn một góc cho đỡ buồn',co:'ra bãi cỏ nằm',ghe:'ra ghế hóng gió',nhay:'tìm chỗ nhảy',ngam:'ngắm cảnh',hop:'vào phòng họp',live:'quay video',ngu:'về bàn ngủ gật',dt:'về bàn lướt điện thoại'}[a.act]||'dạo')):a.talk?LAB.chat:LAB[a.act],vui:Math.round(v),en:Math.round(a.en),tt:v>75?'Rất vui':v>50?'Vui vẻ':v>30?'Bình thường':v>15?'Buồn':'Rất buồn'}};
return{focus:id=>{sel=id;focus(id)},select:id=>{sel=id},home:goHome,info,paper,
 busy(id,b,ok=true){const a=by[id];a.busy=b;a.tag.classList.toggle('busy',b);if(still)return;if(a.talk){a.talk.w.talk=null;a.talk=null}if(b){emo(a,'cam',2);const s=world.spots.find(s=>s.own===id);go(a,'lam',s)}else{a.path=null;a.act='mung';a.t=ok?3:.1;a.age=0;a.vui=clamp(a.vui+(ok?25:-25));if(ok){a.spot&&a.on&&a.spot.h&&(a.x=a.spot.ax,a.z=a.spot.az);if(a.spot)a.spot.use=null;a.spot=null;a.on=true;emo(a,'sao',3);say(a,'Xong rồi!')}else{emo(a,'mua',3)}}},
 khen(id){const a=by[id];a.vui=clamp(a.vui+35);a.joy=2.2;emo(a,'tim',3);say(a,pick(['Cảm ơn sếp!','Hihi, vui quá!','Tôi sẽ cố hơn nữa!']));if(a.act==='buon')a.t=1.5},
 thuc(id){const a=by[id];if(a.busy||still)return;a.vui=clamp(a.vui-9);emo(a,'cam',2);say(a,pick(['Dạ, làm ngay đây!','Ối, sếp thấy rồi!','Vâng, về bàn liền']));if(a.talk){a.talk.w.talk=null;a.talk=null}a.en=Math.max(a.en,35);go(a,'lam',world.spots.find(s=>s.own===id));},
 nghi(id){const a=by[id];if(a.busy||still)return;a.vui=clamp(a.vui+12);emo(a,'nhac',2);say(a,pick(['Yeah, được nghỉ!','Đi chơi thôi!']));if(a.talk){a.talk.w.talk=null;a.talk=null}for(const k of['co','game','ghe','luoi','nhay','cafe'].sort(()=>Math.random()-.5)){const s=spot(k,a);if(s){go(a,k,s);return}}},
 all(m){if(still)return;mode=m==='hop'?'tu':m;modeT=75;A.forEach((a,i)=>{if(a.busy)return;if(a.talk)a.talk=null;if(m==='hop'){if(a.truong||i%3===0){const s=spot('hop',a);if(s){go(a,'hop',s);return}}return}a.t=rr(.1,2.2);if(a.path){decide(a)}})},_:{A,step,sc,wallk,cell,world}}}
