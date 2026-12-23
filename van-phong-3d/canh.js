/* Phong cảnh và văn phòng. Mọi vật tĩnh được gộp lại để chạy nhẹ. */
const G3=(()=>{const T=THREE;T.ColorManagement.legacyMode=false;
const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(11);
const hash=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=sm(x-i),v=sm(y-j);return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v)};
const fbm=(x,y,n=4)=>{let s=0,a=.5;for(let i=0;i<n;i++){s+=a*noise(x,y);x*=2.03;y*=2.03;a*=.5}return s/(1-Math.pow(.5,n))};
const base=(g,y=.5)=>(g.translate(0,y,0),g);
const blobG=(seed,k=.16,d=3)=>{const g=new T.IcosahedronGeometry(1,d),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+k*(Math.sin(x*4+seed)*Math.cos(y*5+seed*2)+Math.sin(z*6-seed)*.7);p.setXYZ(i,x*n,y*n,z*n)}return g};
const U={box:base(new T.BoxGeometry(1,1,1)),cyl:base(new T.CylinderGeometry(1,1,1,22)),cone:base(new T.ConeGeometry(1,1,18)),ball:new T.SphereGeometry(1,22,16),
  pil:(()=>{const g=new T.SphereGeometry(1,20,14),p=g.attributes.position,f=v=>Math.sign(v)*Math.pow(Math.abs(v),.45);for(let i=0;i<p.count;i++)p.setXYZ(i,f(p.getX(i)),f(p.getY(i)),f(p.getZ(i)));g.computeVertexNormals();return g})(),
  roof:(()=>{const s=new T.Shape();s.moveTo(-.5,0);s.lineTo(0,1);s.lineTo(.5,0);const g=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);return g})(),blob:[1,2.3,4.1].map(s=>blobG(s)),leaf:[1,2.3,4.1].map(s=>blobG(s,.16,2)),dot:new T.SphereGeometry(1,8,6)};
const V=new T.Vector3(),N=new T.Vector3(),E=new T.Euler(),Q=new T.Quaternion();
class Bag{constructor(){this.l=[];this.m=new T.Matrix4();this.s=[]}
  push(x,y,z,ry=0,k=1){this.s.push(this.m.clone());this.m.multiply(new T.Matrix4().compose(new T.Vector3(x,y,z),Q.setFromEuler(E.set(0,ry,0)),new T.Vector3(k,k,k)));return this}
  pop(){this.m=this.s.pop();return this}
  // c2: màu phía dưới (chuyển màu theo chiều cao)
  add(g,c,x=0,y=0,z=0,a=1,b=a,d=a,rx=0,ry=0,rz=0,c2){this.l.push([g,this.m.clone().multiply(new T.Matrix4().compose(new T.Vector3(x,y,z),Q.setFromEuler(E.set(rx,ry,rz)),new T.Vector3(a,b,d))),new T.Color(c),c2&&new T.Color(c2)]);return this}
  box(c,x,y,z,w,h,d,ry=0,c2){return this.add(U.box,c,x,y,z,w,h,d,0,ry,0,c2)}
  cyl(c,x,y,z,r,h,r2=r){return this.add(U.cyl,c,x,y,z,r,h,r2)}
  ball(c,x,y,z,a,b=a,d=a,c2){return this.add(Math.max(a,b,d)<.09&&!this.fine?U.dot:U.ball,c,x,y,z,a,b,d,0,0,0,c2)}
  pil(c,x,y,z,w,h,d,rx=0,ry=0){return this.add(U.pil,c,x,y,z,w/2,h/2,d/2,rx,ry)}
  geo(){let nv=0,ni=0;for(const[g]of this.l){nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
    const P=new Float32Array(nv*3),R=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint32Array(ni);let v=0,q=0;const n3=new T.Matrix3(),k=new T.Color();
    for(const[g,m,c,c2]of this.l){const p=g.attributes.position,n=g.attributes.normal,gc=g.attributes.color,w=p.count;n3.getNormalMatrix(m);if(!g.boundingBox)g.computeBoundingBox();const y0=g.boundingBox.min.y,yh=g.boundingBox.max.y-y0||1;
      for(let i=0;i<w;i++){V.fromBufferAttribute(p,i).applyMatrix4(m);N.fromBufferAttribute(n,i).applyMatrix3(n3).normalize();const o=(v+i)*3;P[o]=V.x;P[o+1]=V.y;P[o+2]=V.z;R[o]=N.x;R[o+1]=N.y;R[o+2]=N.z;
        k.copy(c);if(c2)k.lerp(c2,1-(p.getY(i)-y0)/yh);if(gc){k.r*=gc.getX(i);k.g*=gc.getY(i);k.b*=gc.getZ(i)}C[o]=k.r;C[o+1]=k.g;C[o+2]=k.b}
      if(g.index)for(let i=0;i<g.index.count;i++)I[q++]=v+g.index.getX(i);else for(let i=0;i<w;i++)I[q++]=v+i;v+=w}
    const o=new T.BufferGeometry();o.setAttribute('position',new T.BufferAttribute(P,3));o.setAttribute('normal',new T.BufferAttribute(R,3));o.setAttribute('color',new T.BufferAttribute(C,3));o.setIndex(new T.BufferAttribute(I,1));this.l=[];return o}
  mesh(mat,cast=true,rec=true){const o=new T.Mesh(this.geo(),mat);o.castShadow=cast;o.receiveShadow=rec;return o}}
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
return{T,rnd,noise,fbm,sm,mix,U,Bag,tex}})();

function buildWorld(sc,lite){
const{T,rnd,noise,fbm,sm,mix,U,Bag,tex}=G3;
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.85}),soft=new T.MeshLambertMaterial({vertexColors:true}),flat=new T.MeshLambertMaterial({vertexColors:true,flatShading:true}),lit=new T.MeshBasicMaterial({vertexColors:true});
const glass=new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.26,roughness:.1,depthWrite:false});
const solid=[],spots=[],anim=[];
const block=(x,z,w,d)=>solid.push([x-w/2,z-d/2,x+w/2,z+d/2]);
/* ---- Trời, mây ---- */
const sky=new T.Mesh(new T.SphereGeometry(400,32,20),new T.MeshBasicMaterial({side:T.BackSide,fog:false,depthWrite:false,map:tex(8,512,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);[[0,'#3f8fc4'],[.3,'#6fb6d6'],[.42,'#a9d8df'],[.475,'#f7dfc4'],[.505,'#f9c9b0'],[.55,'#cfe0d4'],[1,'#a9c9a0']].forEach(([a,c])=>l.addColorStop(a,c));g.fillStyle=l;g.fillRect(0,0,w,h)})}));sc.add(sky);
sc.fog=new T.Fog('#cfe3e4',70,330);
const cloudM=new T.MeshBasicMaterial({vertexColors:true,fog:false});
const puff=(b,x,y,z,r)=>{const c=new T.Color();const g=U.blob[Math.floor(rnd()*3)].clone(),p=g.attributes.position,C=new Float32Array(p.count*3),lo=new T.Color('#a99cc4'),md=new T.Color('#f6b9a8'),hi=new T.Color('#fffaf0');
  for(let i=0;i<p.count;i++){const t=Math.max(0,Math.min(1,(p.getY(i)*.6-p.getX(i)*.35+.75)/1.5));t<.45?c.copy(lo).lerp(md,t/.45):c.copy(md).lerp(hi,(t-.45)/.55);C.set([c.r,c.g,c.b],i*3)}g.setAttribute('color',new T.BufferAttribute(C,3));b.add(g,'#fff',x,y,z,r,r*.85,r*.8,0,rnd()*6,0)};
const cloud=(x,y,z,s)=>{const b=new Bag();for(let i=0;i<13;i++){const a=(i/12-.5)*2;puff(b,a*s*1.5,(1-a*a)*s*.75*(.6+rnd()*.6),(rnd()-.5)*s*.5,s*(.32+.3*(1-Math.abs(a))*(.7+rnd()*.5)))}for(let i=0;i<5;i++)puff(b,(i-2)*s*.62,s*.02,0,s*.36);
  const o=b.mesh(cloudM,false,false);o.position.set(x,y,z);sc.add(o);anim.push(t=>o.position.x=x+Math.sin(t*.012+x)*14)};
[[-112,34,-205,40],[-30,46,-235,34],[52,44,-225,44],[135,36,-200,38],[-190,40,-90,36],[190,42,-60,36],[-150,50,120,36],[150,46,130,34],[0,60,220,40],[-70,26,-180,18],[92,24,-185,18]].forEach(c=>cloud(...c));
/* ---- Địa hình ---- */
const paths=[[[0,7],[0,11],[3,14],[9,17],[17,19],[30,24],[60,30]],[[0,11],[-6,13],[-16,13],[-22,8],[-24,-2],[-21,-12],[-25,-21]],[[22,18],[24,6],[23,-8],[18,-20],[14,-27]]].map(p=>new T.CatmullRomCurve3(p.map(([x,z])=>new T.Vector3(x,0,z))).getPoints(90));
const field=(x,z)=>x>-13&&x<11&&z>-46&&z<-15;
const lake=(x,z)=>((x-29)/21)**2+((z+37)/11)**2;
const H=(x,z)=>{const d=Math.hypot(Math.max(Math.abs(x)-23,0),Math.max(-12-z,z-18,0)),m=sm(d/28);let h=-.1+m*(fbm(x*.028+3,z*.028+7)-.42)*13;
  h+=11*Math.exp(-((x-40)**2+(z+68)**2)/330);if(z<-12&&x>-17&&x<15&&z>-52)h=mix(h,-.1,sm(Math.min(x+17,15-x,z+52)/5));h=mix(h,.2,Math.exp(-((x+27)**2+(z+25)**2)/110));
  const e=lake(x,z);return mix(h,-3.2,sm((1.5-e)/.9))};
const K=10.24,px=v=>(v+100)*K;
const gtex=tex(2048,2048,(g,w)=>{g.fillStyle='#8cbb4f';g.fillRect(0,0,w,w);
  for(let i=0;i<15000;i++){const x=rnd()*w,y=rnd()*w,n=noise(x*.006,y*.006);g.fillStyle=(n>.55?['#a9cc5a','#b9d566','#9cc654']:['#74aa48','#669d45','#83b64e'])[i%3];g.globalAlpha=.28;g.beginPath();g.ellipse(x,y,10+rnd()*34,4+rnd()*9,(rnd()-.5)*.5,0,7);g.fill()}g.globalAlpha=1;
  g.save();g.beginPath();g.rect(px(-13),px(-46),24*K,31*K);g.clip();g.fillStyle='#b9cf55';g.fillRect(0,0,w,w);for(let z=-46;z<-15;z+=.55){g.fillStyle=Math.round(z/.55)%2?'#8fb83f':'#dcd66a';g.fillRect(0,px(z),w,3)}g.fillStyle='#7f9a4a';for(let z=-46;z<=-15;z+=7.75)g.fillRect(0,px(z)-3,w,6);for(let x=-13;x<=11;x+=12)g.fillRect(px(x)-3,0,6,w);g.restore();
  g.lineCap=g.lineJoin='round';[['#b98f5c',23],['#d9b27c',17],['#e8c996',8]].forEach(([c,k])=>{g.strokeStyle=c;g.lineWidth=k;paths.forEach(p=>{g.beginPath();p.forEach((v,i)=>g[i?'lineTo':'moveTo'](px(v.x),px(v.z)));g.stroke()})});
  for(let i=0;i<900;i++){const p=paths[i%3][Math.floor(rnd()*90)];g.fillStyle=i%2?'#c79e68':'#f0d6a8';g.globalAlpha=.6;g.fillRect(px(p.x)+(rnd()-.5)*14,px(p.z)+(rnd()-.5)*14,2,2)}g.globalAlpha=1;
  g.strokeStyle='#d8cf98';g.lineWidth=16;g.beginPath();g.ellipse(px(29),px(-37),21*K*1.02,11*K*1.02,0,0,7);g.stroke()});
const gg=new T.PlaneGeometry(200,200,150,150);gg.rotateX(-Math.PI/2);{const p=gg.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i),p.getZ(i)));gg.computeVertexNormals()}
const ground=new T.Mesh(gg,new T.MeshLambertMaterial({map:gtex}));ground.receiveShadow=true;sc.add(ground);
const far=new T.Mesh(new T.RingGeometry(60,390,60,1),new T.MeshLambertMaterial({color:'#8fb860'}));far.rotation.x=-Math.PI/2;far.position.y=-4;sc.add(far);
const water=new T.Mesh(new T.CircleGeometry(1,60),new T.MeshStandardMaterial({color:'#5fb7d4',roughness:.18,metalness:.1,emissive:'#2f86ad',emissiveIntensity:.35}));water.rotation.x=-Math.PI/2;water.scale.set(24,13.5,1);water.position.set(29,-1.15,-37);sc.add(water);
{const b=new Bag();for(let i=0;i<46;i++){const a=rnd()*6.3,r=Math.sqrt(rnd())*.8;b.box('#e6fbff',29+Math.cos(a)*r*20,-1.13,-37+Math.sin(a)*r*10,1+rnd()*2.4,.01,.07)}const s=b.mesh(new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.6}),false,false);sc.add(s);anim.push(t=>{s.position.x=Math.sin(t*.5)*.6;s.material.opacity=.45+.25*Math.sin(t*1.3)})}
/* ---- Núi ---- */
const ridge=(x0,x1,z0,z1,hh,seed,snow,ry=0)=>{const g=new T.PlaneGeometry(x1-x0,z1-z0,120,26);g.rotateX(-Math.PI/2);const p=g.attributes.position,C=new Float32Array(p.count*3),c=new T.Color();
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),u=z/(z1-z0)+.5,e=Math.max(0,Math.sin(Math.PI*u))**.9,q=x/(x1-x0);let r=1-Math.abs(2*fbm(x*.021+seed,z*.03+seed,4)-1);r=Math.pow(r,2.1)*(1-.5*Math.abs(q)*2);const h=hh*e*(r*1.05+.12*noise(x*.2,z*.2));p.setY(i,h-5);
    const s=h/hh+(noise(x*.11,z*.16+seed)-.5)*.3;c.set(s>snow?'#fbf6f7':s>snow-.1?'#c9bccb':s>snow-.22?'#8f8a9c':s>.16?'#7d9a6c':'#86b15c');C.set([c.r,c.g,c.b],i*3)}
  g.setAttribute('color',new T.BufferAttribute(C,3));g.computeVertexNormals();const o=new T.Mesh(g,flat);o.position.set((x0+x1)/2,0,(z0+z1)/2);const k=new T.Group();k.rotation.y=ry;k.add(o);sc.add(k)};
ridge(-150,170,-165,-95,17,2.2,.42);ridge(-200,200,-250,-160,33,6.4,.34);ridge(-150,150,-170,-105,22,9,.7,1.5);ridge(-150,150,-170,-105,22,4,.7,-1.5);ridge(-170,170,-190,-120,18,5,.8,Math.PI);
/* ---- Cây, nhà, lâu đài, tàn tích ---- */
const land=new Bag(),glow=new Bag(),leaf=(b,x,y,z,r,hi,lo)=>b.add(U.leaf[Math.floor(rnd()*3)],hi,x,y,z,r,r*.86,r,0,rnd()*6,0,lo);
const tree=(x,z,s=1,hi='#a9cf55',lo='#3f7a3c',y=H(x,z))=>{land.add(U.cyl,'#7a5638',x,y-.2,z,.17*s,2*s,.17*s,0,0,.04);land.add(U.cyl,'#7a5638',x,y+1.2*s,z,.09*s,1.1*s,.09*s,0,0,.6);[[0,2.7,0,1.15],[.85,2.3,.2,.8],[-.85,2.35,-.1,.85],[.2,2.2,.8,.8],[-.2,3.35,-.1,.8],[.1,2.4,-.8,.8]].forEach(([a,b,c,r])=>leaf(land,x+a*s,y+b*s,z+c*s,r*s,hi,lo))};
const pine=(x,z,s=1,y=H(x,z))=>{land.cyl('#6a4a30',x,y-.2,z,.12*s,.8*s);for(let i=0;i<4;i++)land.add(U.cone,'#5f9a58',x,y+(.45+i*.62)*s,z,(1-.2*i)*s,1.15*s,(1-.2*i)*s,0,i,0,'#23573f')};
const free=(x,z)=>!(z>11&&Math.abs(x)<36)&&!(Math.abs(x)<22&&z>-13&&z<19)&&!field(x,z)&&lake(x,z)>1.5&&!paths.some(p=>p.some(v=>Math.hypot(v.x-x,v.z-z)<2.2))&&Math.hypot(x+27,z+25)>8&&Math.hypot(x-40,z+68)>12;
for(let i=0,n=0;n<(lite?55:95)&&i<900;i++){const x=(rnd()-.5)*170,z=(rnd()-.5)*170;if(!free(x,z))continue;n++;const s=1.1+rnd()*1.3;x>12&&z<0||noise(x*.05,z*.05)>.62?pine(x,z,s*1.1):tree(x,z,s,rnd()>.7?'#d9cf58':'#9fca54',rnd()>.7?'#6f8a34':'#3f7a3c')}
tree(-32,-22,3.3,'#dccb52','#5d7f35');tree(-20.5,-28,2.4,'#8fc255','#33693a');
{const y=.1;land.push(-27,y,-25,.35,1.55);land.box('#a59382',0,0,0,5,2.1,3.4,0,'#7d6c60');land.add(U.roof,'#8a5a43',0,2.05,0,4.1,1.9,5.7,0,Math.PI/2,0,'#5f3c30');land.box('#94806f',1.3,2.6,-.4,.5,1.7,.5);land.box('#5b3a28',.2,0,1.72,.75,1.4,.08);[[-1.5,.8],[1.5,.8]].forEach(([a,b])=>{land.box('#5b3a28',a,b-.06,1.72,.92,.86,.06);glow.push(-27,y,-25,.35,1.55).box('#ffb648',a,b,1.77,.76,.72,.04).pop();land.box('#5b3a28',a,b,1.8,.05,.74,.03);land.box('#5b3a28',a,b+.34,1.8,.78,.05,.03)});[-1.3,.2,1.6].forEach(z=>{glow.push(-27,y,-25,.35,1.55).box('#ffb648',2.52,.8,z*.7,.04,.7,.6).pop()});land.pop()}
[[-9,-50],[-3,-53],[4,-51],[9,-54],[-16,-48],[15,-50]].forEach(([x,z],i)=>{const y=H(x,z);land.push(x,y,z,i*.5-1,1);land.box(i%2?'#efe3cd':'#d9c3a3',0,-.4,0,3.2,2,2.4);land.add(U.roof,i%2?'#4f5f74':'#8a4f3d',0,1.6,0,3,1.3,3.8,0,Math.PI/2);land.pop();tree(x+2.8,z+.5,.9)});
{const x=40,z=-68,y=H(x,z)-.6,w='#f1e6ea',l='#c9b6c6',r='#6a7fa8';land.push(x,y,z,-.45,.95);land.box(w,0,0,0,8,4,5,0,l);land.box(w,0,4,-.5,4.6,3,3.4,0,l);land.add(U.roof,r,0,7,-.5,3.8,2.4,5,0,Math.PI/2);[[-4,2.5,1.1,6.5],[4,2.5,1.1,6.5],[-4,-2.5,1.1,8.5],[4,-2.5,1.2,10],[0,-1.4,1.05,13],[-2.2,2.2,.6,8],[2.2,2.2,.6,8]].forEach(([a,b,q,h])=>{land.cyl(w,a,0,b,q,h);land.cyl(l,a,h-.2,b,q*1.18,.4);land.add(U.cone,r,a,h+.2,b,q*1.3,q*3,q*1.3);for(let i=1;i<h/2.2;i++)land.box('#6f6480',a,i*2,b+q*.97,.28,.7,.1)});land.box('#6f6480',0,0,2.55,1.3,2.2,.1);land.pop()}
{const s='#d6d3cc',d='#9d9c98';land.push(16.5,H(16.5,-23)-.2,-23,-.35,1.25);[-3,0,3].forEach((x,i)=>{for(let k=0;k<(i==2?3:5);k++)land.box(k%2?s:'#c4c1ba',x+(rnd()-.5)*.06,k*.95,0,.95,.93,.95,(rnd()-.5)*.06,d);});[-1.5].forEach(x=>{for(let i=0;i<9;i++){const a=Math.PI*i/8;land.box(i%2?s:'#c4c1ba',x-Math.cos(a)*1.5,4.6+Math.sin(a)*1.15,0,.62,.66,.9,0,d)}});land.box(s,-1.5,6.1,0,4.5,.4,1.1,0,d);land.box(s,2.1,.0,1.8,1.7,.7,.8,.5,d);land.box(s,4.6,0,.8,.8,.5,.8,.9,d);land.pop()}
for(let i=0;i<60;i++){const x=(rnd()-.5)*120,z=(rnd()-.5)*110-8;if(free(x,z))land.add(U.leaf[i%3],'#cfcdc6',x,H(x,z),z,.3+rnd()*.7,.25+rnd()*.4,.35+rnd()*.5,0,rnd()*6,0,'#8b8f86')}
/* ---- Sân vườn ---- */
tree(-18.2,.6,1.65,'#e2cf57','#6f8f38');block(-18.2,.6,.8,.8);tree(18.8,-3.4,1.35,'#f4b3c4','#c26a90');block(18.8,-3.4,.7,.7);tree(-19,-8,1.2,'#f4b3c4','#c26a90');tree(20,9,1.2);
const bench=(x,z,ry,kind='ghe')=>{land.push(x,-.1,z,ry);land.box('#a9713f',0,.36,0,1.7,.07,.5);land.box('#a9713f',0,.55,-.24,1.7,.16,.05);land.box('#a9713f',0,.78,-.24,1.7,.12,.05);[-.72,.72].forEach(s=>{land.box('#4d4a4a',s,0,0,.07,.36,.44);land.box('#4d4a4a',s,.36,-.25,.07,.55,.05)});land.pop();block(x,z,Math.abs(Math.cos(ry))>.7?1.7:.6,Math.abs(Math.cos(ry))>.7?.6:1.7);const s=Math.sin(ry),c=Math.cos(ry);[-.42,.42].forEach(k=>spots.push({t:kind,x:x+c*k+s*.04,z:z-s*k+c*.04,r:ry,ax:x+c*k+s*.75,az:z-s*k+c*.75,h:.4}))};
bench(-4.6,9.6,0);bench(5.2,9.4,0);bench(-15.9,.4,1.2);
land.box('#e85d5d',-16.8,-.09,7.4,3,.03,2.3);for(let i=0;i<6;i++)for(let j=0;j<5;j++)if((i+j)%2)land.box('#fff2e2',-18.05+i*.5,-.085,6.48+j*.46,.5,.032,.46);land.cyl('#c98d4f',-15.7,-.06,6.6,.26,.3);land.ball('#e24b3d',-15.75,.27,6.6,.1);land.ball('#f2b93b',-15.6,.27,6.66,.09);
spots.push({t:'co',x:-17.4,z:8.2,r:.15,ax:-17.2,az:8.9,h:0},{t:'co',x:-16.4,z:8.2,r:-.1,ax:-16.2,az:8.9,h:0},{t:'co',x:12.6,z:11.4,r:-.3,ax:12.7,az:12.1,h:0});
{const x=17.4,z=4.2;land.cyl('#f3ede2',x,-.1,z,.06,2.5);land.add(U.cone,'#f0705a',x,2.05,z,1.7,.6,1.7,0,0,0,'#fff0dc');land.cyl('#fbf5ea',x,.62,z,.72,.05);land.cyl('#fbf5ea',x,-.1,z,.35,.05);block(x,z,1.3,1.3);[[-1,0,Math.PI/2],[.25,-1,0]].forEach(([a,b,r])=>{land.cyl('#a9713f',x+a,.3,z+b,.26,.06);land.cyl('#a9713f',x+a,-.1,z+b,.04,.4);spots.push({t:'ghe',x:x+a,z:z+b,r,ax:x+a*1.55,az:z+b*1.55,h:.42})});land.cyl('#ffffff',x-.3,.67,z,.07,.1);land.cyl('#ffffff',x+.2,.67,z-.3,.07,.1)}
{const F=['#ff8fa8','#fff3f0','#ffd35c','#b79cf0','#ff6f61'];[[-14.6,-3,.7,6],[14.6,-3,.7,6],[-9,8.7,6,.7],[9.6,8.5,5.4,.7]].forEach(([x,z,w,d])=>{land.box('#c99b6a',x,-.1,z,w+.2,.28,d+.2);land.box('#6b4b34',x,.15,z,w,.05,d);block(x,z,w+.2,d+.2);for(let i=0;i<w*d*13;i++){const a=x+(rnd()-.5)*w,b=z+(rnd()-.5)*d,h=.16+rnd()*.2;land.add(U.cone,'#6fae4b',a,.16,b,.07,h+.1,.07);land.ball(F[i%5],a,.2+h,b,.075,.06,.075)}})}
for(let i=0;i<9;i++)land.pil(i%2?'#d9d2c2':'#c9c0ae',(i%2?-.4:.42),-.07,7.9+i*.42,.8,.08,.42,0,i);
// cỏ và hoa
{const g=new T.BufferGeometry(),P=[],C=[];for(let k=0;k<5;k++){const a=k*1.26,x=Math.cos(a)*.07,z=Math.sin(a)*.07,dx=Math.cos(a)*.13,dz=Math.sin(a)*.13;P.push(x-.03,0,z,x+.03,0,z,x+dx,.34,z+dz);C.push(.85,.85,.85,.85,.85,.85,1.2,1.2,1.2)}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));const nr=new Float32Array(P.length);for(let i=1;i<nr.length;i+=3)nr[i]=1;g.setAttribute('normal',new T.BufferAttribute(nr,3));
  const n=lite?1800:4600,m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),u={value:0};m.onBeforeCompile=s=>{s.uniforms.uT=u;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\ntransformed.x+=sin(uT*1.6+instanceMatrix[3].x*.5+instanceMatrix[3].z*.35)*.09*position.y*3.;\n#endif')};anim.push(t=>u.value=t);
  const im=new T.InstancedMesh(g,m,n),o=new T.Object3D(),c=new T.Color(),cs=['#8fc24f','#a9d05a','#78b04a','#c4d865'];let k=0;for(let i=0;i<n*6&&k<n;i++){let x,z,s;if(k<n*.36){x=-13+rnd()*24;z=-15.3-Math.floor(rnd()*28)*1.1;s=.8;if(Math.abs((z+15)%7.75)<.4)continue;c.set(rnd()>.5?'#c9d34f':'#9fc546')}else{x=(rnd()-.5)*62;z=(rnd()-.5)*62-6;if(Math.abs(x)<13.8&&Math.abs(z)<7.8||field(x,z)||lake(x,z)<1.35||(Math.abs(x+16.8)<1.7&&Math.abs(z-7.4)<1.4)||paths.some(p=>p.some(v=>Math.hypot(v.x-x,v.z-z)<1.1)))continue;s=.45+rnd()*.6;c.set(cs[i%4])}
    o.position.set(x,H(x,z),z);o.rotation.y=rnd()*6;o.scale.setScalar(s);o.updateMatrix();im.setMatrixAt(k,o.matrix);im.setColorAt(k,c);k++}im.count=k;im.receiveShadow=true;im.frustumCulled=false;sc.add(im)}
/* ---- Văn phòng ---- */
const b=new Bag(),gl=new Bag(),wd='#b98253',wd2='#8f5f3b',wl='#fbf6ee',tl='#2f8587',co='#ee7a5f',W=13.2,D=7.2;
const plank=(c,l)=>new T.MeshStandardMaterial({roughness:.6,map:(()=>{const t=tex(512,512,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<3;x++){g.fillStyle=l[Math.floor(rnd()*l.length)];const o=(y%2)*85;g.fillRect(x*171-o+1,y*64+1,169,62);g.fillRect(x*171-o+512,y*64+1,169,62);g.strokeStyle='#00000012';for(let i=0;i<5;i++){const q=y*64+8+rnd()*50;g.beginPath();g.moveTo(x*171-o,q);g.lineTo(x*171-o+168,q+rnd()*4);g.stroke()}}});t.wrapS=t.wrapT=T.RepeatWrapping;return t})()});
const floor=(m,x1,x2,z1,z2,k)=>{m.map.repeat.set((x2-x1)/k,(z2-z1)/k);const o=new T.Mesh(new T.PlaneGeometry(x2-x1,z2-z1),m);o.rotation.x=-Math.PI/2;o.position.set((x1+x2)/2,.003,(z1+z2)/2);o.receiveShadow=true;sc.add(o)};
b.box('#d8cdbb',0,-.4,0,2*W+.7,.4,2*D+.7);b.box('#b9ab97',0,-.42,0,2*W+1.1,.3,2*D+1.1);b.box('#d8cdbb',0,-.25,D+.8,3.4,.17,.9);
floor(plank('#c99b68',['#dcb283','#d3a674','#e2bb8e','#d8ad7c']),-W,-3.7,-D,D,4);floor(plank('#c99b68',['#e8c79f','#e2be92','#edd0ac','#e5c398']),3.7,W,-D,D,4);
{const m=new T.MeshStandardMaterial({roughness:.45,map:tex(256,256,(g,w)=>{g.fillStyle='#efe6d8';g.fillRect(0,0,w,w);g.fillStyle='#dccdb6';g.fillRect(0,0,128,128);g.fillRect(128,128,128,128);g.strokeStyle='#cbbb9f';g.lineWidth=3;g.strokeRect(0,0,128,128);g.strokeRect(128,128,128,128)})});m.map.wrapS=m.map.wrapT=T.RepeatWrapping;floor(m,-3.7,3.7,-1.6,D,1.7)}
{const m=plank('#8a6f86',['#7d6a94','#85729b']);floor(m,-3.7,3.7,-D,-1.6,3)}
const rug=(c,c2,x,z,w,d)=>{b.box(c2,x,.004,z,w,.02,d);b.box(c,x,.008,z,w-.24,.022,d-.24)};
rug('#8fc4c0',tl,-8.6,-4.5,5,3);rug('#f8c3ae',co,8.6,-4.5,5,3);rug('#f4dcae','#e0a94f',-.7,.7,4.6,3.1);
// tường: x1,z1,x2,z2, cao
const wall=(x1,z1,x2,z2,h,c=wl)=>{const v=x1===x2,L=v?Math.abs(z2-z1):Math.abs(x2-x1);b.box(c,(x1+x2)/2,0,(z1+z2)/2,v?.18:L,h,v?L:.18);b.box(wd,(x1+x2)/2,h,(z1+z2)/2,v?.26:L+.08,.07,v?L+.08:.26);block((x1+x2)/2,(z1+z2)/2,v?.2:L,v?L:.2)};
const win=(x1,z1,x2,z2,y0,y1)=>{const v=x1===x2,L=v?Math.abs(z2-z1):Math.abs(x2-x1),x=(x1+x2)/2,z=(z1+z2)/2;gl.box('#bfe8f2',x,y0,z,v?.04:L,y1-y0,v?L:.04);const n=Math.max(1,Math.round(L/1.5));for(let i=0;i<=n;i++){const q=-L/2+L*i/n;b.box(wd,v?x:x+q,y0,v?z+q:z,.09,y1-y0,.09)}[y0,y1-.06,(y0+y1)/2+.25].forEach(y=>b.box(wd,x,y,z,v?.08:L,.06,v?L:.08));block(x,z,v?.2:L,v?L:.2)};
const TOP=2.75;[[-W,-10.9],[-6.3,-3.7],[3.7,6.3],[10.9,W]].forEach(([p,q])=>wall(p,-D,q,-D,TOP));[[-10.9,-6.3],[6.3,10.9]].forEach(([p,q])=>{b.box(wl,(p+q)/2,0,-D,q-p,.75,.18);win(p,-D,q,-D,.75,TOP)});win(-3.7,-D,3.7,-D,.35,TOP);b.box(wl,0,0,-D,7.4,.35,.18);
[-1,1].forEach(s=>{const x=s*W;wall(x,-D,x,-6.2,TOP);b.box(wl,x,0,-3.2,.18,.6,6);win(x,-6.2,x,-.2,.6,TOP);wall(x,-.2,x,4.6,1.15);wall(x,6.2,x,D,.62);
  wall(s*1.5,D,x,D,.62);wall(s*3.7,-D,s*3.7,-6.4,TOP);win(s*3.7,-6.4,s*3.7,-1.6,.05,2.1);
  b.box(wd2,s*3.7,0,-1.6,.2,2.95,.2);b.box(wd2,s*3.7,0,D-.1,.2,2.95,.2);b.box(wd2,s*1.5,0,D,.18,2.95,.18);
  // kệ cây ngăn hai phòng với sảnh
  b.box(wd,s*3.7,0,2.6,.42,.78,2.7);b.box('#6b4b34',s*3.7,.74,2.6,.32,.06,2.6);block(s*3.7,2.6,.5,2.7);for(let i=0;i<11;i++)b.add(U.leaf[i%3],'#8cc65a',s*3.7,.9+rnd()*.1,1.42+i*.236,.2,.24,.18,0,i,0,'#3b7a41')});
win(-3.7,-1.6,1.9,-1.6,.05,2.1);win(3.1,-1.6,3.7,-1.6,.05,2.1);b.box(wd,2.5,2.1,-1.6,1.2,.08,.1);
// giàn gỗ trước cửa, dây đèn
[[-3.7],[3.7]].forEach(([x])=>b.box(wd2,x,2.95,2.75,.16,.16,8.9));b.box(wd2,0,2.95,D-.05,7.8,.18,.2);b.box(wd2,0,2.95,-1.6,7.8,.18,.2);
for(let k=0;k<3;k++)for(let i=0;i<=16;i++){const t=i/16,z=.6+k*2.3;glow.ball('#ffd98a',-3.7+7.4*t,2.92-Math.sin(Math.PI*t)*.42,z+Math.sin(i)*.03,.055)}
for(let i=0;i<30;i++){const x=-3.8+rnd()*7.6,h=.25+rnd()*.55;b.add(U.leaf[i%3],i%3?'#c9a5ee':'#f1b9dc',x,3.02-h*.45,D-.02+(rnd()-.5)*.3,.12,h*.6,.12,0,i,0,'#8f6bc4');b.add(U.leaf[i%3],'#8cc65a',x,3.12,D+(rnd()-.5)*.3,.18,.1,.18)}
// mái hiên phía sau
for(let i=0;i<54;i++){const x=-13.4+i*.505;b.add(U.box,i%2?'#4e8f93':'#438387',x,TOP+.1,-D-.35,.5,.1,1.7,.42,0,0)}b.box(wd2,0,TOP+.07,-D,2*W+.5,.12,.24);
// biển tên phòng
[['Phòng Kế toán','#1f6668',-8.6],['Phòng Bán hàng','#c9513a',8.6]].forEach(([s,c,x])=>{const m=new T.Mesh(new T.PlaneGeometry(3.4,.62),new T.MeshBasicMaterial({map:tex(680,124,(g,w,h)=>{g.fillStyle=c;g.beginPath();g.roundRect?g.roundRect(0,0,w,h,40):g.rect(0,0,w,h);g.fill();g.fillStyle='#fff';g.font='700 68px "Be Vietnam Pro",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,h/2+5)}),transparent:true}));m.position.set(x,TOP+.5,-D+.62);m.rotation.x=-.12;sc.add(m)});
// nội thất
const books=(x,y,z,w,ry=0)=>{b.push(x,y,z,ry);let q=-w/2;while(q<w/2-.08){const t=.045+rnd()*.05,h=.2+rnd()*.12;if(rnd()>.18)b.box(['#d9604c','#2f8587','#f0c05a','#f6efe2','#6d76ad','#e79bb0'][Math.floor(rnd()*6)],q+t/2,0,0,t-.008,h,.2);q+=t}b.pop()};
const shelf=(x,z,w,h,ry=0,n=4)=>{b.push(x,0,z,ry);b.box(wd2,0,0,-.17,w,h,.04);[-1,1].forEach(s=>b.box(wd,s*w/2,0,0,.06,h+.04,.38));for(let i=0;i<=n;i++)b.box(wd,0,i*h/n,0,w,.045,.38);b.pop();b.push(x,0,z,ry);for(let i=0;i<n;i++)books(0,i*h/n+.045,.02,w-.16);b.pop();const c=Math.abs(Math.cos(ry))>.7;block(x,z,c?w:.42,c?.42:w)};
const pot=(x,z,s=1,k=0)=>{b.add(U.cyl,k?'#f6efe2':'#d9835f',x,0,z,.2*s,.36*s,.2*s);for(let i=0;i<9;i++){const a=i*.7;b.add(U.ball,'#79b854',x+Math.cos(a)*.17*s,(.62+.1*(i%3))*s,z+Math.sin(a)*.17*s,.05*s,.32*s,.12*s,Math.sin(a)*.6,-a,-Math.cos(a)*.6,'#2f7040')}block(x,z,.36*s,.36*s)};
const chair=(x,z,r,c)=>{b.push(x,0,z,r);b.pil(c,0,.4,0,.52,.13,.5);b.pil(c,0,.78,-.25,.48,.6,.12,-.1);b.cyl('#c9ced1',0,.08,0,.035,.3);for(let i=0;i<5;i++)b.box('#8a8f94',0,.05,0,.05,.035,.5,i*1.257);b.pop()};
const desk=(x,z,c,own,big=0)=>{const w=big?2.2:1.62,d=big?.95:.76;b.box('#f3e2c8',x,.62,z,w,.05,d);b.box(wd,x,.6,z,w+.02,.025,d+.02);[-1,1].forEach(s=>{b.box(wl,x+s*(w/2-.17),0,z,.3,.6,d-.12);[.12,.32].forEach(y=>b.box(wd,x+s*(w/2-.17),y,z-d/2+.05,.12,.03,.03))});b.box(c,x,.1,z+d/2-.04,w-.1,.5,.04);
  b.box('#dfe4e8',x,.67,z-.05,.44,.02,.3);b.push(x,.68,z+.1);b.add(U.box,'#dfe4e8',0,0,0,.46,.29,.018,.25,0,0);b.pop();
  b.cyl('#ffffff',x+w/2-.22,.67,z-.1,.045,.09);b.box(c,x-w/2+.26,.67,z-.05,.24,.05,.3,.1);b.box('#fff',x-w/2+.27,.72,z-.04,.22,.02,.28,-.05);
  if(big){b.cyl(wd2,x+.75,.67,z+.2,.09,.02);b.cyl('#caa44b',x+.75,.67,z+.2,.02,.34);glow.add(U.cone,'#ffdf9c',x+.75,.95,z+.2,.15,.16,.15)}else if(rnd()>.4){b.cyl('#d9835f',x+w/2-.2,.67,z+.22,.055,.09);b.ball('#79b854',x+w/2-.2,.81,z+.22,.09,.1,.09)}
  block(x,z,w,d-.1);const sz=z-(big?.86:.72);chair(x,sz,0,c);spots.push({t:'ban',own,x,z:sz+.04,r:0,ax:x+(x<0?.1:-.1),az:sz-.62,h:.45,scr:[x,z]})};
const X=[11.9,9.7,7.5,5.3];
desk(-8.6,-4.35,tl,'truong',1);['kiem-soat','luat-giai-trinh','luong-bhxh','kho-cong-no'].forEach((k,i)=>desk(-X[i],-.75,tl,k));['ngan-hang','hoa-don','hach-toan','to-khai-thue'].forEach((k,i)=>desk(-X[i],2.75,tl,k));
desk(8.6,-4.35,co,'truong-ban-hang',1);['gia-lai-lo','cham-soc-khach','xu-huong','thi-truong'].forEach((k,i)=>desk(X[i],-.75,co,k));['kiem-duyet','kich-ban','viet-noi-dung'].forEach((k,i)=>desk(X[i+1],2.75,co,k));
[[-11.9,1.9],[-5,1.9],[5,1.9]].forEach(([x,w])=>shelf(x,-6.85,w,2.2));shelf(-12.85,2.2,3,1,Math.PI/2,2);
[[-12.7,-3.2],[-4.3,-3.3],[4.3,-3.3],[12.7,-3.2],[-12.7,6.7],[12.7,6.7],[-3,6.6],[3,6.6]].forEach(([x,z],i)=>pot(x,z,1.35,i%2));
// két sắt, máy in
b.box('#5d6b78',-6.1,0,-6.75,.8,.95,.6);b.cyl('#dfe4e8',-6.1,.5,-6.44,.12,.04);b.box('#3f4a55',-6.1,.08,-6.45,.68,.8,.03);block(-6.1,-6.75,.8,.6);
b.box(wl,-10.9,0,6.35,1.1,.62,.6);b.pil('#e7ebee',-10.9,.82,6.35,.8,.42,.56);b.box('#2f8587',-10.9,.9,6.06,.4,.05,.03);b.box('#fff',-10.9,.68,5.98,.36,.02,.3);block(-10.9,6.35,1.1,.6);
[[-7.6,5.3,'#f0c05a'],[-6.1,5.6,tl]].forEach(([x,z,c])=>{b.add(U.ball,c,x,.24,z,.5,.27,.5);b.add(U.ball,c,x,.45,z-.24,.4,.34,.24);block(x,z,.8,.8);spots.push({t:'luoi',x,z:z+.06,r:0,ax:x,az:z+.85,h:.36})});
// phòng họp
{const g=new T.CylinderGeometry(1,1,1,40);g.translate(0,.5,0);b.add(g,'#c98d5b',0,.62,-4.35,1.75,.07,.78);b.cyl(wd2,-.7,0,-4.35,.12,.62);b.cyl(wd2,.7,0,-4.35,.12,.62);block(0,-4.35,3.2,1.3);[[-1.05,-5.55,0],[0,-5.65,0],[1.05,-5.55,0],[-2.25,-4.35,Math.PI/2],[2.25,-4.35,-Math.PI/2],[-.75,-3.1,Math.PI],[.75,-3.1,Math.PI]].forEach(([x,z,r])=>{chair(x,z,r,'#7a6cae');spots.push({t:'hop',x:x+Math.sin(r)*.04,z:z+Math.cos(r)*.04,r,ax:x-Math.sin(r)*.62,az:z-Math.cos(r)*.62,h:.45})});b.box('#fff',-.4,.69,-4.3,.3,.015,.4,.2);b.box('#fff',.5,.69,-4.5,.3,.015,.4,-.3);b.box('#2b2f38',0,1.15,-D+.14,2.6,1.35,.07);
 const m=new T.Mesh(new T.PlaneGeometry(2.44,1.2),new T.MeshBasicMaterial({map:tex(488,240,(g,w,h)=>{g.fillStyle='#1f5d66';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='700 30px "Be Vietnam Pro",sans-serif';g.fillText('Hai phòng, một đội',28,48);['#f0c05a','#f0c05a','#f0c05a','#ee7a5f'].forEach((c,i)=>{g.fillStyle=c;const q=[50,80,70,118][i];g.fillRect(40+i*105,212-q,62,q)})})}));m.position.set(0,1.82,-D+.185);sc.add(m)}
// sảnh: sofa, trò chơi, quầy cà phê, lễ tân
{const c='#6d86b8';b.pil(c,-.7,.27,-.72,3,.36,.95);b.pil(c,-.7,.62,-1.12,3,.78,.3);[-1,1].forEach(s=>b.pil(c,-.7+s*1.48,.42,-.72,.3,.6,.95));[-.9,0,.9].forEach(k=>b.pil('#8aa1cd',-.7+k,.45,-.66,.86,.16,.78));b.pil('#f0c05a',-1.85,.72,-.85,.42,.42,.16,-.3,.3);b.pil(co,.45,.72,-.85,.42,.42,.16,-.3,-.3);block(-.7,-.8,3.2,.95);
 [-.9,0,.9].forEach((k,i)=>spots.push({t:i<2?'game':'luoi',x:-.7+k,z:-.62,r:0,ax:-.7+k,az:.05,h:.5}));
 b.pil('#f3e2c8',-.7,.33,1,1.5,.08,.6);[-.55,.55].forEach(k=>b.box(wd,-.7+k,0,1,.06,.3,.4));block(-.7,1,1.5,.5);b.box('#e8b04a',-.95,.37,1,.5,.04,.34,.2);b.cyl('#fff',-.3,.37,1.05,.05,.08);
 b.box(wd,-.7,0,2.35,1.7,.34,.4);b.box('#2b2f38',-.7,.36,2.35,1.35,.72,.07);b.box('#fff',-.2,.34,2.25,.3,.07,.22);block(-.7,2.35,1.7,.4);const s=new T.Mesh(new T.PlaneGeometry(1.24,.62),new T.MeshBasicMaterial({color:'#8fe3ff'}));s.position.set(-.7,.73,2.31);s.rotation.y=Math.PI;sc.add(s);anim.push(t=>s.material.color.setHSL((t*.07)%1,.6,.72));
 b.box(wd2,3.12,0,.1,.62,.92,2.4);b.box('#fbf5ea',3.1,.92,.1,.74,.06,2.5);b.box('#d9503f',3.15,.98,-.45,.42,.46,.5);b.box('#2b2f38',2.95,1.02,-.45,.06,.2,.34);b.cyl('#dfe4e8',3.15,1.44,-.45,.13,.14);for(let i=0;i<5;i++)b.cyl(['#fff','#f0c05a','#8fc4c0'][i%3],3.1+(i%2)*.14,.98,.15+i*.14,.05,.09);b.cyl('#f3e2c8',3.1,.98,1.05,.2,.03);[0,1,2,3].forEach(i=>b.ball('#d99a56',3.1+Math.cos(i*1.6)*.1,1.05,1.05+Math.sin(i*1.6)*.1,.075,.05,.075));block(3.12,.1,.8,2.5);[-.45,.55].forEach(z=>spots.push({t:'cafe',x:2.38,z,r:Math.PI/2-.5,ax:2.3,az:z,h:0}));
 b.pil('#fbf5ea',0,.45,4.7,2.5,.95,.6);b.box(wd,0,.92,4.7,2.6,.06,.72);b.box(tl,-.62,.2,5.01,1.24,.1,.02);b.box(co,.62,.2,5.01,1.24,.1,.02);block(0,4.7,2.6,.7);b.cyl('#fff',.95,.98,4.7,.07,.16);[0,1,2].forEach(i=>b.ball(['#ff8fa8','#ffd35c','#fff3f0'][i],.95+Math.cos(i*2)*.08,1.22,4.7+Math.sin(i*2)*.08,.08));
 // mèo ngủ trên quầy
 const k='#f2a65a';b.ball(k,-.55,1.08,4.7,.24,.13,.17);b.ball(k,-.8,1.13,4.76,.115,.1,.1);[-1,1].forEach(s=>b.add(U.cone,k,-.82+s*.05,1.2,4.75,.035,.07,.035));b.ball('#fff3e2',-.88,1.11,4.79,.05,.035,.05);for(let i=0;i<7;i++)b.ball(i>4?'#fff3e2':k,-.34+Math.sin(i*.5)*.06,1.04,4.72+i*.045-.02,.04)}
// góc quay video, treo quần áo, bàn đóng hàng
{b.pil('#fbd3c4',11.9,.06,2.5,2.2,.1,2);b.box('#fff',11.9,.1,1.5,2.1,1.95,.06);b.box('#f8b7a3',11.9,.2,1.54,1.9,1.75,.03);b.ball('#fde4c8',11.9,1.15,1.52,.62,.62,.04);block(11.9,1.5,2.1,.2);spots.push({t:'live',x:11.9,z:2.35,r:0,ax:11.3,az:3.1,h:.1});
 b.cyl('#3d4046',11.9,0,4.15,.02,1.35);[0,2.1,4.2].forEach(a=>b.add(U.box,'#3d4046',11.9+Math.cos(a)*.16,.0,4.15+Math.sin(a)*.16,.34,.03,.03,0,-a,.0));const g=new T.TorusGeometry(.27,.035,10,36);glow.add(g,'#fff6dd',11.9,1.6,4.15);b.box('#22252b',11.9,1.46,4.13,.13,.27,.02);block(11.9,4.15,.4,.4);
 b.cyl('#caa44b',9.3,1.45,6.45,.02,.01);b.box('#caa44b',8.8,1.5,6.4,1.9,.035,.035);[-.9,.9].forEach(k=>b.box('#caa44b',8.8+k,0,6.4,.035,1.5,.035));['#ee7a5f','#f7d774','#8fc4c0','#c9a5ee','#f3e2c8','#6d86b8','#e79bb0','#fff'].forEach((c,i)=>{b.box(c,8.05+i*.21,.72,6.4,.07,.72,.42);b.box(c,8.05+i*.21,1.2,6.4,.075,.2,.6)});block(8.8,6.4,2,.5);
 b.box('#f3e2c8',5.6,.6,6.2,1.8,.06,.75);[-.8,.8].forEach(k=>b.box(wd,5.6+k,0,6.2,.07,.6,.6));block(5.6,6.2,1.8,.75);[[5.1,.66,6.2,.42,.3],[5.65,.66,6.1,.5,.36],[5.6,1.02,6.12,.34,.24],[6.2,.66,6.25,.3,.22],[4.6,0,5.4,.55,.45],[5.15,0,5.3,.42,.32]].forEach(([x,y,z,w,h],i)=>{b.box('#d6a56c',x,y,z,w,h,w*.8,i*.2);b.push(x,y,z,i*.2).box('#f3dcb8',0,h,0,.07,.004,w*.8).pop()});block(4.85,5.35,1,.5)}
// đứng ngắm cảnh, nhảy, tụ tập, trốn góc buồn
[[-9.6,-6.35,Math.PI+.4],[-7.6,-6.35,Math.PI-.3],[7.6,-6.35,Math.PI+.3],[9.6,-6.35,Math.PI-.4]].forEach(([x,z,r])=>spots.push({t:'ngam',x,z,r,ax:x,az:z+.1,h:0}));
[[1.4,3.5],[-9,4.6],[7.6,4.6],[0,12.4],[9,12.6],[-10.5,10.8]].forEach(([x,z])=>spots.push({t:'nhay',x,z,r:0,ax:x,az:z,h:0}));
[[-12.5,-5.6,.6],[12.5,-5.6,-.6],[-17.2,1.9,.3],[2.9,5.9,-.4]].forEach(([x,z,r])=>spots.push({t:'buon',x,z,r,ax:x,az:z,h:0}));
[land.mesh(soft),b.mesh(mat)].forEach(o=>sc.add(o));const gm=gl.mesh(glass,false,false);gm.renderOrder=2;sc.add(gm);sc.add(glow.mesh(lit,false,false));
/* ---- Cánh hoa, chim ---- */
{const n=lite?70:160,p=new Float32Array(n*3),s=[];for(let i=0;i<n;i++)s.push([(rnd()-.5)*50,rnd()*9,(rnd()-.5)*40-2,rnd()*6]);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const o=new T.Points(g,new T.PointsMaterial({size:.13,color:'#ffc3d3',transparent:true,opacity:.9,map:tex(32,32,g=>{g.fillStyle='#fff';g.beginPath();g.ellipse(16,16,13,7,.6,0,7);g.fill()}),depthWrite:false}));o.frustumCulled=false;sc.add(o);const f=t=>{s.forEach(([x,y,z,k],i)=>{const h=(y-t*.32+k)%9;p[i*3]=x+Math.sin(t*.6+k)*1.4+((t*.35)%4);p[i*3+1]=h<0?h+9:h;p[i*3+2]=z+Math.cos(t*.5+k)});g.attributes.position.needsUpdate=true};f(0);anim.push(f)}
{const m=new T.MeshBasicMaterial({color:'#4a4458',side:T.DoubleSide}),w=new T.BufferGeometry();w.setAttribute('position',new T.Float32BufferAttribute([0,0,-.12,0,0,.14,1,.05,-.1],3));for(let i=0;i<6;i++){const g=new T.Group(),L=new T.Mesh(w,m),R=new T.Mesh(w,m);R.scale.x=-1;g.add(L,R);sc.add(g);anim.push(t=>{const a=t*.09+i*.12;g.position.set(Math.cos(a)*46+i*1.5,15+i*.8+Math.sin(t*.4+i),-48+Math.sin(a)*22);g.rotation.y=-a;const f=Math.sin(t*7+i)*.6;L.rotation.z=f;R.rotation.z=-f})}}
return{solid,spots,tick:t=>anim.forEach(f=>f(t)),floorY:(x,z)=>Math.abs(x)<W+.3&&Math.abs(z)<D+.3?0:-.1}}
