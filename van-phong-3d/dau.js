/* Đấu tập ở võ đài: máu, năng lượng, đỡ, né, ngã, tự đánh hoặc người dùng điều khiển. Thua thì ngồi thở, không ai bị thương. */
function DAU(C){const{T,U,tex,sc,A,P,CH,rr,pick,cl,sin,cos,wrap,mix,sm,emo,say,release,ngat,go,world,HS,gait,ranh,spot,G,VC,keys,F,still}=C,X=CH.fx;
const V=KHU.vo,X1=V[0]+.5,Z1=V[1]+.5,X2=V[2]-.5,Z2=V[3]-.5,CXX=(V[0]+V[2])/2,CZZ=(V[1]+V[3])/2,Y=KHU.voY,HP=170,TG=90;
const KIEM={'ho-so-cong-ty':1,'tien-quy':1,'cong-no':1,'luong-bhxh':1,'xu-huong':1,'don-hang':1,'kho-gia-thanh':1,'k-khan-sung':1,'k-quy-co':1},PHEP={'hoa-don':'#ffb8e0','to-khai-thue':'#ff9ad0','quyet-toan':'#ff4a6a','viet-noi-dung':'#ff9a4a','gia-lai-lo':'#c07aff','cham-soc-khach':'#4affe0','luat-giai-trinh':'#7affc0','kiem-tien':'#a8e070','tai-san':'#ffb13a','ho-kinh-doanh':'#ffe84a','k-co-gai-no':'#ff9ad0','k-long-vu':'#8ae8ff'};
/* Hệ số cân sức, chỉnh theo kết quả đấu thử nhiều trận */
const CB={'to-khai-thue':0.93,'k-mu-ca-ro':1.02,'k-long-vu':0.95,'cham-soc-khach':0.97,'kiem-duyet':1.02,'k-hoang-kim':1.03,'ho-kinh-doanh':1.02,'k-ao-dai':0.98,'kiem-soat':1.07,'hach-toan':0.96,'hoa-don':1.02,'quyet-toan':1.17,'hoa-don-sao-ke':1.03,'tien-quy':1.04,'gia-lai-lo':0.89,'cong-no':1.05,'k-ao-lam':0.97,'tai-san':0.92,'truong':1.04,'kiem-tien':0.92,'k-co-gai-no':1.02,'kho-gia-thanh':0.98,'ho-so-cong-ty':1.07,'don-hang':1.05,'ngan-hang':1.05,'k-khan-sung':1.05,'k-quy-co':0.96};
const loai=k=>KIEM[k]?'kiem':PHEP[k]?'phep':'tay';
let M=null,tk={};try{tk=JSON.parse(localStorage.getItem('vp3d-dau'))||{}}catch(e){}
/* ---- Vũ khí cầm tay, chỉ hiện khi đấu ---- */
const lv=(b,l,w,c,c2='#5a4632',g='#d9b04e',x=0)=>{b.box(c2,x,-.13,0,.035,.2,.045);b.box(g,x,.07,0,.16,.03,.07);b.box(c,x,.1,0,w,l,.022);b.add(U.cone,c,x,.1+l,0,w*.5,w*1.3,.014)};
const VK={'ho-so-cong-ty':b=>lv(b,.95,.19,'#dfe4ea','#6a4a34','#f4efe2'),'tien-quy':b=>lv(b,.5,.075,'#cfd8e0','#3f8a5a','#3f8a5a'),'cong-no':b=>{lv(b,1.05,.17,'#20222c','#e8e4dc','#20222c');b.box('#dfe6ee',.075,.1,0,.025,1.05,.026)},'luong-bhxh':b=>lv(b,.82,.085,'#fff0b8','#2f58b8','#e8c24a'),'xu-huong':b=>lv(b,.84,.07,'#20242c','#20242c','#8a98a8'),'don-hang':b=>lv(b,.72,.05,'#e4e8ec','#4a4a50','#6a6a72'),'kho-gia-thanh':b=>lv(b,.4,.07,'#c8d0d8','#9aa4b0','#9aa4b0'),'k-khan-sung':b=>lv(b,.6,.07,'#ffd0a0'),'viet-noi-dung':b=>{b.cyl('#6a4630',0,-.5,0,.022,1.35);b.ball('#e0483e',0,.94,0,.075)},'hoa-don':b=>{b.cyl('#ff9ad0',0,-.1,0,.018,.5);b.ball('#ffe27a',0,.46,0,.08)},'to-khai-thue':b=>{b.cyl('#ffd8ec',0,-.1,0,.016,.45);b.ball('#ff7ab4',0,.42,0,.075)}},HAI={'xu-huong':'#9ad8e8','don-hang':'#e4e8ec'};
const vk=a=>{const k=a.D?a.D.kit:(a.look||a.id),on=a.st==='dau'||a.act==='chieu'&&a.st==='o';if(!on){if(a.vk)a.vk.l.forEach(m=>m.visible=false);return}if(!VK[k]){if(a.vk){a.vk.l.forEach(m=>m.visible=false)}return}if(!a.vk||a.vk.arm!==a.arm||a.vk.k!==k){if(a.vk)a.vk.l.forEach(m=>{m.parent&&m.parent.remove(m);m.geometry.dispose()});const l=[];const f=(i,b)=>{const m=X.obj(b,VKM);m.position.set(0,-.27,.02);m.rotation.x=1.15;m.castShadow=true;m.raycast=()=>{};a.arm[i][1].add(m);l.push(m)};f(1,VK[k]);if(HAI[k])f(0,b=>lv(b,.8,.065,HAI[k],'#3a4a5a','#8a98a8'));a.vk={arm:a.arm,k,l}}a.vk.l.forEach(m=>m.visible=true)};
const VKM=new T.MeshLambertMaterial({vertexColors:true});
/* ---- Chữ bay ---- */
const CK=new Map(),SPR=Array.from({length:20},()=>{const s=new T.Sprite(new T.SpriteMaterial({depthTest:false,transparent:true,fog:false}));s.visible=false;s.renderOrder=7;s.raycast=()=>{};sc.add(s);return{s,t:9,d:1}});let si=0;
const chu=(a,t,c='#ffffff',k=1)=>{const key=t+c;let m=CK.get(key);if(!m){m=tex(256,96,g=>{g.font='800 62px "Be Vietnam Pro",sans-serif';g.textAlign='center';g.textBaseline='middle';while(g.measureText(t).width>236&&t.length>3){const z=parseInt(g.font.match(/(\d+)px/)[1])-6;g.font=`800 ${z}px "Be Vietnam Pro",sans-serif`;if(z<26)break}g.lineWidth=11;g.lineJoin='round';g.strokeStyle='#231f1f';g.strokeText(t,128,50);g.fillStyle=c;g.fillText(t,128,50)});CK.set(key,m)}const o=SPR[si=(si+1)%SPR.length];o.s.material.map=m;o.s.material.needsUpdate=true;o.t=0;o.d=.95;o.k=k;o.x=a.g.position.x+rr(-.25,.25);o.y=a.fy+(a.H||1.6)*(a.sc2||1)+.1+(a.D?a.D.y:0);o.z=a.g.position.z;o.s.visible=true};
/* ---- Phép tính ---- */
const he=(d,k)=>d.b.reduce((v,b)=>v*(b[k]||1),1),chan=d=>d.b.reduce((v,b)=>Math.min(v,b.khien||1),1),phan=d=>d.b.reduce((v,b)=>Math.max(v,b.phan||0),0),cach=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),song=a=>a.D&&a.D.hp>0,kep=a=>{a.x=Math.max(X1,Math.min(X2,a.x));a.z=Math.max(Z1,Math.min(Z2,a.z))};
const dich=a=>M?M.ds.filter(b=>song(b)&&b.D.doi!==a.D.doi):[];
const huong=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
function dat(a,s,o){const d=a.D;d.s=s;d.tt=0;Object.assign(d,o)}
const huy=a=>{if(a.ch){a.ch=null;a.hide=0;if(!a.D.titan)a.grow=1}};
function dinh(b,a,s){const d=b.D,q=a.D;if(d.inv>0){if(d.s==='ne'&&!d.hm){d.hm=1;chu(b,'Né!','#9ae8ff');d.nl=cl(d.nl+8)}return false}
  if(s.ph&&phan(d)&&!s.kx){chu(b,'Phản đòn!','#9affc0',1.2);X.ring(b.x,X.hy(b,.55),b.z,'#9affc0',1.4,.35,0);if(q.inv<=0)dinh(a,b,{...s,dm:s.dm*(phan(d)>1?1.7:1),ph:0,kx:1});return true}
  const truoc=Math.abs(wrap(huong(b,a)-b.ry))<1.75;let dm=s.dm*he(q,'manh')*(CB[q.kit]||1)*rr(.9,1.1),nhe=false;
  if(d.s==='do'&&truoc&&!s.kx){dm*=.18;nhe=true;chu(b,'Đỡ!','#c8d8ff');X.spark(...diem(b,.4),'#c8d8ff',12,2.4,.35,2,.1);d.nl=cl(d.nl+5)}else if(!s.kx&&chan(d)<1){dm*=chan(d);nhe=true;X.ring(b.x,X.hy(b,.5),b.z,'#ffffff',1.1,.25,0)}
  if(d.s==='nga'&&d.y<.1)dm*=.5;dm=Math.max(1,Math.round(dm));d.hp=Math.max(0,d.hp-dm);d.do2=.22;chu(b,'-'+dm,dm>=18?'#ffb03a':nhe?'#c8d8ff':'#ffffff',dm>=18?1.35:1);q.nl=cl(q.nl+dm*.42);d.nl=cl(d.nl+dm*.3);q.gay+=dm;if(dm>=15&&!nhe){M.hung=1.6;C.shake(.25+dm*.008);if(Math.random()<.4)hoTo()}
  if(d.hp<=0){huy(b);d.b=[];d.titan=0;b.grow=1;b.dong=0;const h=huong(a,b);dat(b,'nga',{vx:sin(h)*4,vz:cos(h)*4,vy:4,y:.05,lau:9});emo(b,'sao',4);say(b,pick(['Chịu thua!','Bạn giỏi thật!','Hết hơi rồi…']),3);return true}
  if(nhe){const h=huong(a,b);d.vx+=sin(h)*1.6;d.vz+=cos(h)*1.6;return true}
  const vung=d.titan>0||d.s==='chieu'&&d.ci===2&&dm<30;if(vung)return true;
  const h=s.day<0?huong(b,a):huong(a,b),v=Math.min(Math.abs(s.day??1.4),s.day<0?Math.max(0,cach(a,b)-1)*3.4:99);huy(b);
  if(s.ch&&d.ml<=0){dat(b,'choang',{lau:s.ch,vx:sin(h)*v,vz:cos(h)*v,nhay:s.nhay,ngu:s.ngu});d.ml=s.ch+3.2;emo(b,s.ngu?'zzz':s.nhay?'nhac':'sao',Math.min(s.ch,1.9))}
  else if(s.nay&&d.s!=='nga'){dat(b,'nga',{vx:sin(h)*v*.62,vz:cos(h)*v*.62,vy:3.6*s.nay,y:Math.max(.05,d.y),lau:.75})}
  else if(d.s!=='nga'&&!(d.s==='choang'&&!s.ch&&d.tt<d.lau&&!d.ngu))dat(b,'trung',{vx:sin(h)*v,vz:cos(h)*v,lau:dm>=12?.42:.27,ben:Math.random()<.5?1:-1});return true}
const diem=(b,f)=>{const[x,z]=X.at(b,f);return[x,X.hy(b,.6),z]};
const xa=(a,d)=>a.D&&a.D.tg?Math.max(1.2,Math.min(d*1.4,cach(a,a.D.tg))):d;
Object.assign(F,{xa,gan:(a,R)=>{if(a.D)return a.D.tg&&cach(a,a.D.tg)<R?a.D.tg:null;return P.filter(b=>b!==a&&b.st!=='dau'&&b.st!=='keo').map(b=>[Math.hypot(b.g.position.x-a.x,b.g.position.z-a.z),b]).filter(x=>x[0]<R).sort((x,y)=>x[0]-y[0])[0]?.[1]||null},
 trung(a,s){if(!M||M.gd!=='danh'||!a.D)return 0;const d=typeof s.d==='string'?xa(a,+s.d.slice(1)):s.d||0,K=((a.sc2||1)-1)*.7;let n=0;for(const b of dich(a)){const dx=b.x-a.x,dz=b.z-a.z,D=Math.hypot(dx,dz),f=dx*sin(a.ry)+dz*cos(a.ry),c=Math.abs(dx*cos(a.ry)-dz*sin(a.ry)),R=.3*(b.sc2||1);const ok=s.k==='quanh'?D<s.r+R+K:s.k==='tia'?f>-.3&&f<s.L+K&&c<s.w+R:Math.hypot(f-d,c)<s.r+R+K||D<.75&&f>-.1;if(ok&&dinh(b,a,s))n++}return n},
 cham(a,x,z,r,s){if(!M||M.gd!=='danh'||!a.D)return false;for(const b of dich(a))if(Math.hypot(b.x-x,b.z-z)<r+.28*(b.sc2||1)&&(b.D.inv<=0||b.D.s==='ne')){const o=dinh(b,a,s);if(o)return true}return false},
 buf(a,b,s){if(a.D)a.D.b.push({...b,t:s})},hoi(a,n,R){if(!M)return;for(const b of M.ds)if(song(b)&&b.D.doi===a.D.doi&&(b===a||cach(a,b)<R)){const v=Math.min(n,b.D.max-b.D.hp);b.D.hp+=v;if(v>=1)chu(b,'+'+Math.round(v),'#7affa0')}},
 luot(a,L,s){const d=a.D;if(!d)return;if(d.tg)L=Math.min(L,Math.max(0,cach(a,d.tg)-.8));d.lx=L/s;d.lt=s},
 sau(a){if(a.D){const b=a.D.tg;if(!b)return;a.x=b.x-sin(b.ry)*.95;a.z=b.z-cos(b.ry)*.95;kep(a);a.ry=huong(a,b);X.ring(a.x,Y+1,a.z,'#c8ecff',1,.3,0);return}const b=F.gan(a,12);if(b){F.tele(a,b.x-sin(b.ry)*.95,b.z-cos(b.ry)*.95,b.ry);b.fl=2;b.fx2='ngac';say(b,'Ơ, ở đâu ra vậy?',1.8)}}});
const hoTo=()=>{const l=A.filter(b=>b.act==='covu'&&b.st==='o');if(l.length)say(pick(l),pick(['Đẹp quá!','Ồ!','Cố lên!','Đỉnh!','Hay lắm!','Né đi!']),1.6)};
/* ---- Ra đòn ---- */
const kit=(a)=>[0,1,2].map(i=>CH.def(a.D.kit,i));
function lam(a,k){const d=a.D,b=d.tg;if(!M||M.gd!=='danh'||!song(a))return false;const ranh=d.s==='san'||d.s==='do'||d.s==='danh'&&d.da&&d.tt>.24;if(!ranh)return false;
  if(k==='do'){if(d.s==='danh')return false;if(d.s!=='do')dat(a,'do',{giu:.65});return true}
  if(k==='ne'){if(d.cn>0)return false;let x=d.mx,z=d.mz;if(!x&&!z){const q=a.ry+(Math.random()<.5?1.9:-1.9);x=sin(q);z=cos(q)}const L=Math.hypot(x,z)||1;dat(a,'ne',{nx:x/L,nz:z/L,inv:.32,hm:0,cn:1});return true}
  if(b&&k!=='do')a.ry=huong(a,b);
  if(k==='danh'){d.n=d.tn>0?(d.n+1)%3:0;dat(a,'danh',{da:0});return true}
  const i=+k[1],o=d.k[i];if(d.nl<o.ai.g||o.ai.mot&&d.dung){if(M.tay&&a===toi())C.tin(o.ai.mot&&d.dung?'Chiêu này mỗi trận chỉ dùng được một lần.':'Chưa đủ năng lượng cho '+o.n+'.',1400);return false}
  d.nl-=o.ai.g;if(o.ai.mot)d.dung=1;dat(a,'chieu',{ci:i,h:(i===2?o.ai.h||[]:[]).slice(),hh:0});CH.start(a,d.kit,i);say(a,o.n+'!',1.7);if(i===2){d.b.push({t:.6,khien:.5});if(o.ai.buf)d.b.push({...o.ai.buf[0],t:o.ai.buf[1]});if(o.ai.tu){d.hp=Math.max(1,d.hp-o.ai.tu)}M.hung=2;X.ring(a.x,Y+.05,a.z,'#ffe27a',2.2,.6);hoTo()}return true}
const DM=[4,4,7];
function vung(a){const d=a.D,l=loai(d.kit),n=d.n;if(l==='phep'){const c=PHEP[d.kit],m=new T.Mesh(X.ball,X.gl(c)),q=a.ry;let[x,z]=X.at(a,.5),xong=0;const y=X.hy(a,.66);X.add(m,.62,(m,u,dt)=>{if(xong){m.visible=false;return}x+=sin(q)*11*dt;z+=cos(q)*11*dt;m.position.set(x,y,z);m.scale.setScalar(n===2?.2:.13);if(F.cham(a,x,z,.35,{dm:n===2?4.6:3,day:n===2?4:1.2,ph:1})){xong=1;X.spark(x,y,z,c,14,2.4,.4,3,.12)}});return}
  const kim=l==='kiem',s={k:'tron',d:kim?.95:.8,r:kim?1.05:.85,dm:DM[n]+(kim?.6:0),day:n===2?6.5:1.3,nay:n===2&&Math.random()<.4?.7:0};if(kim)X.slash(a,X.hy(a,n===2?.55:.6),'#e8f0ff',n===2?1.35:1.1,.26,{tilt:[.35,-.35,1.1][n]});if(F.trung(a,s)){const[p,y,q]=diem(a,.95);X.orb(p,y,q,'#ffffff',.08,.34,.18,.8);X.spark(p,y,q,'#ffe9b0',10,2.6,.35,3,.11)}}
/* ---- Tự đánh ---- */
function nghi(a){const d=a.D,b=d.tg;d.mx=d.mz=0;if(!b)return;const D=cach(a,b),h=huong(a,b),l=loai(d.kit),q=b.D,R=Math.random,k=d.k,di=(g,s=1)=>{d.mx=sin(h+g)*s;d.mz=cos(h+g)*s},nguy=q.tg===a&&(q.s==='chieu'&&b.ch&&b.ch.t/b.ch.d.dur<.55&&D<(k&&q.k[q.ci].ai.r||4)+1||q.s==='danh'&&!q.da&&D<1.8);
  if(nguy&&R()<.32){if(R()<.55&&d.cn<=0){di(R()<.5?1.7:-1.7);if(lam(a,'ne'))return}if(lam(a,'do'))return}
  if(q.s==='nga'&&D<2&&R()<.6){di(Math.PI,.6);return}
  if(d.ke===undefined){const x=R();d.ke=x<.36?0:x<.64?1:2;if(d.ke===2&&k[2].ai.mot&&d.dung)d.ke=0}const o=k[d.ke].ai;
  if(o.l==='hoi'&&d.hp>d.max*.72||o.l==='buf'&&d.b.length)d.ke=undefined;
  else if(d.nl>=o.g){const ok=o.l==='danh'?D<=o.r*.92&&(q.s!=='nga'||o.r>8)&&R()<.7:o.l==='buf'?D>1.6&&R()<.6:o.l==='khien'?(nguy||D<3)&&R()<.4:R()<.7;if(ok&&lam(a,'c'+d.ke)){d.ke=undefined;return}if(o.l==='danh'&&D>o.r*.92){di(rr(-.25,.25));return}}
  if(l==='phep'){if(D<2&&R()<.5)di(Math.PI+rr(-.8,.8));else if(D>5.4)di(rr(-.3,.3));else{di(R()<.5?1.57:-1.57,.6);if(R()<.7){d.mx=d.mz=0;lam(a,'danh')}}return}
  if(D<1.35){if(R()<.86){lam(a,'danh');return}di(R()<.5?2.4:-2.4,.8);return}
  di(D>3?rr(-.35,.35):rr(-.15,.15))}
const toi=()=>M&&(M.ds.find(a=>a.id===M.toi&&song(a))||null);
function buoc(a,dt,t){const d=a.D;if(!M){return}d.tt+=dt;for(const k of['inv','ml','cn','do2','tn','titan'])if(d[k]>0)d[k]-=dt;for(let i=d.b.length;i--;)if((d.b[i].t-=dt)<=0)d.b.splice(i,1);if(a.grow>2.3)a.grow=2.3;if(d.titanC&&d.titan<=0){d.titanC=0;a.grow=1;X.smoke(a.x,Y+.8,a.z,'#f2ece0',10,1.4)}
  const dn=M.gd==='danh',sp=he(d,'nhanh');if(!d.tg||!song(d.tg)||d.tg.D.doi===d.doi||(d.dm-=dt)<=0){d.dm=rr(1.5,3);d.tg=dich(a).sort((p,q)=>cach(a,p)-cach(a,q))[0]||d.tg}const b=d.tg,toiA=M.tay&&a===toi();
  if(dn&&d.hp>0)d.nl=cl(d.nl+dt*6);let wx=0,wz=0;
  if(d.s==='san'||d.s==='do'){if(b)a.ry+=wrap(huong(a,b)-a.ry)*Math.min(1,dt*10);
    if(dn){if(toiA){const K=keys,x=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0),y=(K.w||K.arrowup?1:0)-(K.s||K.arrowdown?1:0),c=cos(VC.yaw),s=sin(VC.yaw);d.mx=x*c-y*s;d.mz=-x*s-y*c;const L=Math.hypot(d.mx,d.mz);if(L>1){d.mx/=L;d.mz/=L}if(M.hang&&(M.hang.t-=dt)>0){if(lam(a,M.hang.k))M.hang=null}else M.hang=null}
      else if(d.s==='san'&&(d.ai-=dt)<=0){d.ai=rr(.16,.4)/M.kho;nghi(a)}}else d.mx=d.mz=0;
    if(d.s==='san'){const v=(toiA?3.1:2.7)*sp;wx=d.mx*v;wz=d.mz*v}else if(!(toiA&&M.giu)&&(d.giu-=dt)<=0)dat(a,'san')}
  else if(d.s==='danh'){if(d.tt>.13/sp&&!d.da){d.da=1;vung(a);const g=b?Math.min(2.2,Math.max(0,cach(a,b)-.8)*6):1;d.vx+=sin(a.ry)*g;d.vz+=cos(a.ry)*g}if(toiA&&M.hang){M.hang.t-=dt;if(M.hang.t<=0)M.hang=null;else if(lam(a,M.hang.k))M.hang=null}if(d.s==='danh'&&d.tt>(d.n===2?.5:.33)/sp){d.tn=.5;dat(a,'san');if(!toiA&&d.n<2&&b&&cach(a,b)<1.6&&Math.random()<.75)lam(a,'danh')}}
  else if(d.s==='chieu'){const c=a.ch,o=d.k[d.ci].ai;if(!c)dat(a,'san');else{const u=c.t/c.d.dur;if(b&&u<.4)a.ry+=wrap(huong(a,b)-a.ry)*Math.min(1,dt*5);CH.run(a,dt*1.3);while(d.h.length&&d.h[0][0]<=u)F.trung(a,d.h.shift()[1]);if(d.ci===2&&!d.hh&&u>.42){d.hh=1;if(o.hoi)F.hoi(a,o.hoi,o.hr||0);if(o.titan){d.titan=o.titan;d.titanC=1;d.b.push({manh:1.35,t:o.titan})}}
      if(u>=1){a.ch=null;a.hide=0;a.guc=0;if(!d.titanC)a.grow=1;if(o.guc)dat(a,'nga',{lau:1.6,vy:0,y:0});else if(o.met){dat(a,'choang',{lau:o.met});emo(a,'sao',o.met)}else dat(a,'san')}}}
  else if(d.s==='ne'){const v=6.4*(1-d.tt/.42);wx=d.nx*Math.max(0,v);wz=d.nz*Math.max(0,v);if(d.tt>.38)dat(a,'san')}
  else if(d.s==='trung'){if(d.tt>d.lau)dat(a,'san')}
  else if(d.s==='choang'){if(d.tt>d.lau){a.et=0;dat(a,'san')}}
  else if(d.s==='nga'){if(d.y>0||d.vy>0){d.vy-=13*dt;d.y=Math.max(0,d.y+d.vy*dt);if(d.y<=0){d.vy=0;d.tt=0;X.smoke(a.x,Y+.05,a.z,'#e8e0d0',5,.5,.6)}}else if(d.hp<=0){if(d.tt>.7)dat(a,'thua')}else if(d.tt>d.lau+.45)dat(a,'san',{inv:.6})}
  if(d.lt>0){d.lt-=dt;a.x+=sin(a.ry)*d.lx*dt;a.z+=cos(a.ry)*d.lx*dt}
  const fr=Math.exp(-dt*(d.y>0?1.2:5));a.x+=(d.vx+wx)*dt;a.z+=(d.vz+wz)*dt;d.vx*=fr;d.vz*=fr;kep(a);for(const c of M.ds){if(c===a||!c.D||c.D.s==='thua'||d.s==='thua'||d.s==='ne'||c.D.y>.5||d.y>.5)continue;const R=.62*Math.max(1,((a.sc2||1)+(c.sc2||1))/2*.8),D=cach(a,c);if(D<R&&D>1e-3){const k=(R-D)*.5/D;a.x+=(a.x-c.x)*k;a.z+=(a.z-c.z)*k;kep(a)}}
  const f=wx*sin(a.ry)+wz*cos(a.ry),v=Math.hypot(wx,wz);a.v+=((d.s==='san'?v:0)-a.v)*Math.min(1,dt*12);a.ph2=(((a.ph2+(f<-.2?-1:1)*v*dt/(a.adv||.8)/(a.sk*a.lr))%1)+1)%1}
/* ---- Dáng ---- */
function dang(a,p,t){const d=a.D,l=loai(d.kit),u=d.tt,q=a.ph,th=()=>{const b=sin(t*4.6+q);p.hip=HS-.055+b*.012;p.fL=[.13,0];p.fR=[-.12,0];p.l=.1;p.tw=-.22;p.hy=.2;if(l==='kiem'){p.Ra=-.95;p.Re=-.75;p.Rz=-.15;p.La=-.75;p.Le=-1.05;p.Lz=.25}else if(l==='phep'){p.Ra=-.9+b*.05;p.Re=-.95;p.La=-.45;p.Le=-1.2;p.Lz=-.1}else{p.La=-1.1+b*.05;p.Le=-1.55;p.Ra=-.85-b*.05;p.Re=-1.8;p.Lz=.15;p.Rz=-.15}p.k=20};let f=d.hp<d.max*.3?'met':'tap';
  if(M&&M.gd==='chao'){const w=sm(Math.min(1,M.tt/.35))*(1-sm(Math.max(0,Math.min(1,(M.tt-.95)/.35))));p.l=.72*w;p.hx=.2*w;p.La=p.Ra=.05;p.k=18;return'vui'}
  switch(d.s){
  case'san':case'cho':if(a.v>.35){gait(a,p,Math.min(3.2,a.v));p.La=-.95;p.Le=-1.5;p.Ra=-.85;p.Re=-1.4;p.l=.18}else th();break;
  case'danh':{const n=d.n,w=.13,b=Math.min(1,Math.max(0,(u-w*.55)/.07)),c=Math.max(0,Math.min(1,(u-.24)/.12))*(n===2?.6:1);th();p.k=38;f='gian';p.fL=[.16,0];p.fR=[-.16,0];
    if(l==='kiem'){if(n===0){p.Ra=mix(-2.3,-.7,b);p.Rz=mix(.7,-.5,b);p.tw=mix(-.6,.6,b)}else if(n===1){p.Ra=mix(-1,-1.9,b);p.Rz=mix(-.6,.6,b);p.tw=mix(.6,-.5,b)}else{p.Ra=mix(-3,-.55,b);p.La=mix(-2.8,-.6,b);p.Le=-.4;p.l=mix(-.15,.42,b);p.tw=0;p.jump=sin(Math.PI*Math.min(1,u/.24))*.18}p.Re=mix(-.9,-.12,b)}
    else if(l==='phep'){p.Ra=mix(-1.2,-1.52,b);p.Re=mix(-1.9,-.06,b);p.tw=mix(-.4,.4,b);if(n===2){p.La=p.Ra;p.Le=p.Re;p.tw=0;p.l=.2*b}}
    else if(n===0){p.Ra=mix(-.6,-1.52,b);p.Re=mix(-1.9,-.04,b-c*.5);p.tw=mix(-.5,.55,b);p.l=.18*b}else if(n===1){p.La=mix(-.6,-1.52,b);p.Le=mix(-1.9,-.04,b-c*.5);p.tw=mix(.5,-.6,b);p.l=.18*b}else{p.fR=[mix(-.25,.42,b)*(1-c),mix(.05,.4,b)*(1-c)];p.fL=[0,0];p.l=-.32*b*(1-c);p.La=-1;p.Ra=.5*b;p.tw=.5*b;p.hip=HS-.02}break}
  case'chieu':if(a.ch)f=dangChieu(a.ch.d.pose,p,Math.min(1,a.ch.t/a.ch.d.dur),t,HS);break;
  case'do':p.hip=HS-.11;p.fL=[.14,0];p.fR=[-.14,0];p.La=p.Ra=-1.5;p.Le=p.Re=-1.85;p.Lz=.42;p.Rz=-.42;p.l=.16+(d.do2>0?-.12:0);p.hx=.12;p.k=34;break;
  case'ne':{const f2=d.nx*sin(a.ry)+d.nz*cos(a.ry),s=d.nx*cos(a.ry)-d.nz*sin(a.ry);p.hip=HS-.17;p.l=f2*.45;p.r=-s*.5;p.fL=[.2,.03];p.fR=[-.18,.08];p.La=-.6;p.Ra=.5;p.Le=p.Re=-1;p.jump=sin(Math.PI*Math.min(1,u/.38))*.16;p.k=34;f='tap';break}
  case'trung':p.l=-.34;p.hx=-.3;p.r=.16*d.ben;p.hip=HS-.05;p.La=-.7;p.Ra=-.6;p.Lz=-.55;p.Rz=.55;p.fR=[-.2,0];p.fL=[.08,.03];p.k=36;f='ngac';break;
  case'choang':if(d.nhay){const b=t*6.2+q;p.La=-2.3+sin(b)*.5;p.Ra=-2.3-sin(b)*.5;p.Lz=-.3;p.Rz=.3;p.r=sin(b)*.12;p.fL=[.03,Math.max(0,sin(b))*.1];p.fR=[.03,Math.max(0,-sin(b))*.1];f='cuoi'}else if(d.ngu){p.l=.35;p.hx=.45;p.hip=HS-.1;p.La=p.Ra=-.15;p.r=sin(t*1.8)*.05;f='ngu'}else{p.r=sin(t*5)*.12;p.l=.12+cos(t*5)*.08;p.hz=sin(t*5+1)*.25;p.hip=HS-.06;p.La=p.Ra=-.1;p.fL=[.08,0];p.fR=[-.08,0];f='met'}break;
  case'nga':{const up=d.y<=0&&d.hp>0?Math.max(0,Math.min(1,(u-d.lau)/.45)):0,k=d.y>0||d.vy>0?Math.min(1,u/.22):1,w=k*(1-sm(up));p.bx=-1.5*w;p.hip=mix(HS-.12*sin(Math.PI*up),.135/(a.sk*a.lr),w);if(w>.5){p.fL=null;p.Lt=-.35;p.Lk=.5;p.Rt=-.15;p.Rk=.3}p.La=p.Ra=-1.2*w;p.Lz=-.7*w;p.Rz=.7*w;p.jump=d.y;p.k=26;f=up?'tap':'met';break}
  case'thua':{const v=M&&M.gd==='het'?sm(Math.max(0,Math.min(1,(M.tt-2.6)/.8))):0;p.hip=mix(.115,HS,v);p.l=mix(.3,0,v);p.La=p.Ra=mix(-.5,0,v);p.Le=p.Re=-.5;p.fL=[mix(.42,.01,v),0];p.fR=[mix(.38,.01,v),0];p.hx=mix(.25,0,v);p.hz=sin(t*2)*.05;p.k=9;f=v>.5?'vui':'met';if(v>=1&&M)cui(p);break}
  case'thang':if(M&&M.tt>2.8){cui(p);f='vui'}else{const b=t*7;p.jump=Math.max(0,sin(b))*.26;p.La=p.Ra=-2.8;p.Lz=-.35;p.Rz=.35;p.Le=p.Re=-.2;p.hip=HS-Math.max(0,-sin(b))*.08;p.fL=[0,p.jump];p.fR=[0,p.jump];f='cuoi'}break}
  if(d.y>0&&d.s!=='nga')p.jump=(p.jump||0)+d.y;return f}
const cui=p=>{const w=sm(Math.max(0,Math.min(1,(M.tt-3.5)/.35)))*(1-sm(Math.max(0,Math.min(1,(M.tt-4.3)/.35))));p.l=.7*w;p.hx=.15*w;p.jump=0;p.fL=[.01,0];p.fR=[.01,0]};
const PO=[0,-1.7,1.7];
function vao(a,doi,x,z){if(a.act==='chieu'){a.ch=null;a.guc=0;a.lai=null}ngat(a);X.smoke(a.g.position.x,a.fy+.4,a.g.position.z,'#f4f4f4',7,.7);if(a.next){const s=a.next[1];if(s&&s.use===a)s.use=null;a.next=null}release(a);Object.assign(a,{path:null,st:'dau',act:'dau',x,z,fy:Y,v:0,age:0,et:0,of:[0,0,0,0,0],nx:0,dong:0,dance:0,joy:0,wv:0,fl:0,grow:1,hide:0,lift:0,nay:0,ry:Math.atan2(CXX-x,CZZ-z)});
  a.D={doi,hp:HP,max:HP,nl:30,s:'cho',tt:0,y:0,vy:0,vx:0,vz:0,mx:0,mz:0,ai:rr(.1,.5),b:[],n:0,tn:0,inv:0,ml:0,cn:0,do2:0,dm:0,lt:0,lx:0,gay:0,titan:0,kit:(a.look||a.id).replace(/^n-/,''),k:null};a.D.k=kit(a);setTimeout(()=>M&&X.smoke(x,Y+.4,z,'#f4f4f4',7,.7),0)}
/* ds: [[id nhân vật, đội], …] */
function bat(ds,ten){if(still)return'Máy đang bật chế độ giảm chuyển động nên không mở được võ đài.';if(M)return'Võ đài đang có trận, chờ xong hoặc bấm Dừng trận nhé.';const L=ds.map(([id,d])=>[A.find(a=>a.id===id),d]),b=L.find(([a])=>!a||a.busy);if(b)return(b[0]?b[0].n:'Nhân vật này')+' đang làm việc bạn giao, chưa đấu được.';if(L.length<2)return'Cần ít nhất hai người để đấu.';
  M={ds:[],gd:'chao',tt:0,con:TG,ten,toi:L[0][0].id,tay:false,cam:true,hung:0,kho:1,hang:null,giu:false,ry:0,zo:1,tu:L.length>2&&new Set(L.map(x=>x[1])).size>2};const dem={};L.forEach(([a,d],i)=>{let x,z;if(M.tu){const q=i/L.length*6.283;x=CXX+sin(q)*3.6;z=CZZ+cos(q)*3.6}else{const n=dem[d]=(dem[d]??-1)+1,cn=L.filter(x=>x[1]===d).length;x=CXX+(d?2.7:-2.7);z=CZZ+(cn===2?[-1,1][n]:PO[n]||0)}vao(a,d,x,z);M.ds.push(a)});
  M.ds.forEach(a=>a.D.tg=dich(a).sort((p,q)=>cach(a,p)-cach(a,q))[0]);say(M.ds[0],pick(['Xin chỉ giáo!','Nhẹ tay nha!','Đấu cho vui thôi nhé!']),2);say(M.ds[1],pick(['Mời bạn!','Tới luôn!','Thua đừng dỗi nha!']),2);
  ranh().filter(b=>!M.ds.includes(b)).sort((p,q)=>Math.hypot(p.x-CXX,p.z-CZZ)-Math.hypot(q.x-CXX,q.z-CZZ)).slice(0,11).forEach(b=>{const s=spot('covu',b);if(s){ngat(b);go(b,'covu',s);if(Math.random()<.4)say(b,'Ra xem đấu đi!')}});return''}
function het(){const w=[...new Set(M.ds.filter(song).map(a=>a.D.doi))];let th=w.length===1?w[0]:-1;if(w.length>1){const g={};M.ds.forEach(a=>g[a.D.doi]=(g[a.D.doi]||0)+a.D.hp);const l=Object.entries(g).sort((a,b)=>b[1]-a[1]);if(l[0][1]-l[1][1]>1)th=+l[0][0]}M.gd='het';M.tt=0;M.th=th;M.hung=3;
  for(const a of M.ds){const t=th<0?0:a.D.doi===th?1:-1;huy(a);a.D.b=[];a.D.titan=0;a.D.titanC=0;a.grow=1;a.dong=0;if(a.D.hp>0){dat(a,t>=0?'thang':'thua',{vx:0,vz:0,vy:0,y:0})}if(t){const k=tk[a.id]=tk[a.id]||[0,0];k[t>0?0:1]++}a.vui=cl(a.vui+(t>0?22:6));a.en=cl(a.en-14);for(const b of M.ds)if(b!==a)a.than[b.id]=(a.than[b.id]||0)+2;if(t>0)emo(a,'sao',3)}
  try{localStorage.setItem('vp3d-dau',JSON.stringify(tk))}catch(e){}const g=M.ds.filter(a=>th<0||a.D.doi===th);say(pick(g),th<0?'Hòa rồi, hay quá!':pick(['Hay lắm, hẹn trận sau!','Thắng rồi!','Cảm ơn bạn đã đấu cùng!']),3.2);M.kq=th<0?'Hòa!':M.ds.length===2?g[0].n+' thắng!':M.tu?g[0].n+' trụ lại cuối cùng!':(M.ten?.[th]||g.map(a=>a.n).join(', '))+' thắng!';A.forEach(b=>{if(b.act==='covu'&&b.st==='o'){b.vui=cl(b.vui+8)}})}
function tat(m){if(!M)return;for(const a of M.ds){huy(a);Object.assign(a,{D:null,st:'o',act:'mung',spot:null,t:rr(.2,1.4),age:0,grow:1,hide:0,guc:0,dong:0,v:0});a.tag.style.background=''}M=null;A.forEach(b=>{if(b.act==='covu'&&b.st==='o')b.t=rr(.5,6);else if(b.act==='covu')b.t=1});if(m)C.tin(m,3200)}
function nhip(dt,t){for(const o of SPR)if(o.t<o.d){o.t+=dt;const u=o.t/o.d,s=o.s;if(u>=1){s.visible=false;continue}s.position.set(o.x,o.y+u*.75,o.z);const k=.44*(o.k||1)*(u<.12?.5+u*5:1.1-u*.1);s.scale.set(k*2.4,k*.9,1);s.material.opacity=u<.7?1:1-(u-.7)/.3}for(const a of P)vk(a);
  if(!M)return;M.tt+=dt;if(M.hung>0)M.hung-=dt;if(M.gd==='chao'){if(M.tt>1.5){M.gd='dem';M.tt=0}}else if(M.gd==='dem'){if(M.tt>1.5){M.gd='danh';M.tt=0;M.ds.forEach(a=>dat(a,'san'));X.ring(CXX,Y+.05,CZZ,'#ffe27a',6,.7)}}else if(M.gd==='danh'){M.con-=dt;if(!toi()){const o=M.ds.find(a=>a.id===M.toi),n=o&&M.ds.find(a=>song(a)&&a.D.doi===o.D.doi);if(n)M.toi=n.id}if(new Set(M.ds.filter(song).map(a=>a.D.doi)).size<2||M.con<=0)het()}else if(M.tt>5.2){const k=M.kq;tat(k)}}
/* ---- Máy quay ---- */
function quay(dt){if(!M||!M.cam)return false;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,h=0;const l=M.ds.filter(a=>song(a)||M.ds.length===2||M.gd==='het');for(const a of l){x0=Math.min(x0,a.x);x1=Math.max(x1,a.x);z0=Math.min(z0,a.z);z1=Math.max(z1,a.z);h=Math.max(h,(a.H||1.6)*(a.sc2||1))}G.x=(x0+x1)/2;G.z=(z0+z1)/2;G.y=Y+Math.max(.75,h*.42);let y=0;if(l.length===2){const[a,b]=l,D=Math.max(1,cach(a,b));y=Math.atan2(-(b.z-a.z),b.x-a.x);if(Math.abs(y)>1.571)y-=Math.sign(y)*Math.PI;y=Math.max(-.7,Math.min(.7,y))*Math.min(1,D/3)}G.yaw=VC.yaw+wrap(y+M.ry-VC.yaw);G.pit=l.length>2?.42:.25;const w=Math.max(x1-x0,(z1-z0)*1.3)+(l.length>2?4.4:3.4);G.d=Math.max(5.6,h*2.6,C.fit(w))*M.zo;return true}
return{get on(){return!!M},get M(){return M},bat,tat,buoc,dang,nhip,quay,toi,lam,dinh,kep,
 lenh(k,on=true){if(!M||M.gd==='het')return;if(k==='giu'){M.giu=on;if(!on)return;k='do'}M.tay=true;if(M.gd==='danh')M.hang={k,t:.4}},tay(v){if(M){M.tay=v;M.hang=null;M.giu=false}},chon(id){if(M&&M.ds.some(a=>a.id===id)){M.toi=id;M.cam=true;return true}return false},
 tiso:id=>tk[id]||[0,0],coKhan:()=>M?M.hung:0,
 tt(){if(!M)return null;const a=toi();for(const b of M.ds)b.tag.style.background=b.sayT>0?'':`linear-gradient(90deg,${b.D.doi%2?'#1f7f82':'#c0432c'} ${Math.round(b.D.hp/b.D.max*100)}%,#3a3030 0)`;return{gd:M.gd,tt:M.tt,con:Math.max(0,Math.ceil(M.con)),tay:M.tay,kq:M.kq,tu:M.tu,ten:M.ten,ds:M.ds.map(b=>({id:b.id,n:b.n,doi:b.D.doi,hp:b.D.hp/b.D.max,nl:b.D.nl/100})),toi:a&&{id:a.id,n:a.n,nl:a.D.nl,k:a.D.k.map((o,i)=>({n:o.n,d:o.d,g:o.ai.g,ok:a.D.nl>=o.ai.g&&!(o.ai.mot&&a.D.dung)}))}}}}}
