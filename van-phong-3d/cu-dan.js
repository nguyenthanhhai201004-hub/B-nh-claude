/* Cư dân của cả thành phố: mỗi nhân vật có một chỗ ở, rải khắp bản đồ theo bộ truyện.
   Ở xa vẽ bằng ảnh nhỏ (một lần vẽ cho tất cả), tới gần thì hanh-vi.js thay bằng người thật biết đi, biết đánh. */
const CUDAN=({T,sc,bad,rr,world,still})=>{const L=[],o=new Map();let so=0;
 const oTrong=(v,moc)=>{for(let i=0;i<120;i++){let x,z;if(moc){x=moc[0]+rr(-9,9);z=moc[1]+rr(-7,7)}else{x=rr(v[0]+2,v[2]-2);z=rr(v[1]+2,v[3]-2)}if(bad(x,z)||bad(x+.5,z)||bad(x-.5,z)||bad(x,z+.5)||bad(x,z-.5))continue;const g=i<70?3.4:1.4;let ok=true;for(const q of L)if(Math.abs(q.x-x)<g&&Math.abs(q.z-z)<g){ok=false;break}if(ok)return[x,z]}return null};
 const CU=[[0,31],[-29,23],[29,17],[36.6,46.6],[-26.4,49],[-3,49],[23.8,49],[47,49],[-50,49],[-26.4,70.5],[-50,70.5],[-26.4,97],[-50,97.6],[23.8,77.4],[23.8,97.6],[-3,95],[-2,82.4],[-51,12.2],[-51,-8.4],[-40,36],[0,23]];
 for(const[n,ks]of NHOM){const w=KHU.moi.find(q=>q.nhom.includes(n));for(const k of ks){if(typeof anDang==='function'&&anDang(k))continue;/* Cứ bảy người có một người sống ở phố cũ */const cu=!w||so%7===3,p=cu?oTrong(0,CU[so%CU.length]):oTrong(w.o);so++;if(!p)continue;const a={k,x:p[0],z:p[1],r:rr(-3,3),i:L.length,vung:cu?'Phố cũ':w.ten,a:null,an:0};L.push(a);o.set(k,a)}}
 /* Ảnh nhỏ quay mặt về máy quay */
 let ve=null;const N=L.length,co=typeof ANHDAN!=='undefined'&&N;
 if(co){const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,1);q.translate(0,.5,0);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);const P=new Float32Array(N*4),O=new Float32Array(N*2);L.forEach((v,i)=>{const d=ANHDAN.F[v.k]||[0,0],y=world.floorY(v.x,v.z);v.y=y;v.f=d[1];P.set([v.x,y,v.z,d[1]],i*4);O.set([d[0]%ANHDAN.cot,Math.floor(d[0]/ANHDAN.cot)],i*2)});
  const A=new T.InstancedBufferAttribute(P,4);A.setUsage(T.DynamicDrawUsage);g.setAttribute('vt',A);g.setAttribute('oo',new T.InstancedBufferAttribute(O,2));g.instanceCount=N;
  const tx=new T.Texture();tx.encoding=T.sRGBEncoding;tx.generateMipmaps=true;tx.minFilter=T.LinearMipmapLinearFilter;tx.anisotropy=4;const U0=T.UniformsUtils.merge([T.UniformsLib.fog,{m:{value:null},sang:{value:new T.Color('#fff')},t:{value:0},luoi:{value:new T.Vector2(ANHDAN.cot,ANHDAN.hang)},ti:{value:ANHDAN.w/ANHDAN.h}}]);U0.m.value=tx;
  const M=new T.ShaderMaterial({uniforms:U0,fog:true,side:T.DoubleSide,vertexShader:`attribute vec4 vt;attribute vec2 oo;uniform vec2 luoi;uniform float ti,t;varying vec2 u;
#include <fog_pars_vertex>
void main(){u=vec2((oo.x+uv.x)/luoi.x,1.-(oo.y+1.-uv.y)/luoi.y);vec3 d=cameraPosition-vt.xyz;vec2 n=normalize(d.xz+vec2(1e-4));float h=vt.w*(1.+.012*sin(t*2.1+vt.x*3.));vec3 p=vt.xyz+vec3(n.y,0.,-n.x)*position.x*vt.w*ti+vec3(0.,position.y*h,0.);vec4 mvPosition=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform sampler2D m;uniform vec3 sang;varying vec2 u;
#include <fog_pars_fragment>
void main(){vec4 c=texture2D(m,u);if(c.a<.5)discard;gl_FragColor=vec4(c.rgb/max(c.a,.5)*sang,1.);
#include <encodings_fragment>
#include <fog_fragment>
}`});tx.premultiplyAlpha=true;const m=new T.Mesh(g,M);m.frustumCulled=false;m.raycast=()=>{};m.visible=false;sc.add(m);
  const bg=new T.CircleGeometry(.36,12);bg.rotateX(-Math.PI/2);const bong=new T.InstancedMesh(bg,new T.MeshBasicMaterial({color:'#2a2030',transparent:true,opacity:.2,depthWrite:false}),N),X=new T.Matrix4();bong.frustumCulled=false;bong.raycast=()=>{};bong.visible=false;sc.add(bong);
  const im=new Image();im.onload=()=>{tx.image=im;tx.needsUpdate=true;m.visible=bong.visible=true};im.src=ANHDAN.url;
  ve={dat(v){const s=v.a||v.an?0:v.f;P.set([v.x,v.y,v.z,s],v.i*4);A.needsUpdate=true;X.makeScale(s?1:0,1,s?1:0);X.setPosition(v.x,v.y+.03,v.z);bong.setMatrixAt(v.i,X);bong.instanceMatrix.needsUpdate=true},nhip(t){U0.t.value=still?0:t},sang(h,s,k){U0.sang.value.copy(h.color).multiplyScalar(h.intensity*1.05).add(new T.Color(s.color).multiplyScalar(s.intensity*.75)).multiplyScalar(1-.38*world.cur.den)}};L.forEach(ve.dat)}
 return{L,theo:k=>o.get(k),dat(v){v.y=world.floorY(v.x,v.z);ve&&ve.dat(v)},nhip:t=>ve&&ve.nhip(t),sang:(h,s)=>ve&&ve.sang(h,s),doiMa(v,k){const w=o.get(k);if(w&&w!==v){const c=v.k;v.k=k;w.k=c;o.set(k,v);o.set(c,w);const p=ANHDAN&&ANHDAN.F;if(ve){const t=v.f;v.f=w.f;w.f=t}}}}};
