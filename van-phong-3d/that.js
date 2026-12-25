/* Phong cảnh gần với thật. Màu gốc của từng khối giữ nguyên trong mã; ở đây mỗi điểm ảnh tự nhận ra mình là cỏ, gỗ, gạch, ngói, bê tông, nhựa đường, cát hay nước
   rồi thêm vân, độ gồ ghề, vết bẩn, độ ướt. Vân nằm trong một ảnh lặp 512 điểm tạo lúc mở trang, không tải gì từ mạng. */
const THAT=(()=>{const T=THREE,NH={v:0},U={uVan:{value:null},uNet:{value:1},uUot:{value:0},uTroi:DOHOA.NEN.uTroi,uNang:DOHOA.NEN.uNang,uTG:{value:0},uSang:{value:1},uPx:{value:1},uNguoi:{value:[0,1,2,3].map(()=>new T.Vector3(0,-999,0))}};
/* ---- Vân lặp: R hạt mịn, G thớ gỗ, B đốm lớn (mây, vết ố), A sỏi, đá dăm ---- */
const taoVan=()=>{const N=512,D=new Uint8Array(N*N*4),h=(x,y,s)=>{let n=Math.imul(x*374761393+y*668265263+s*1274126177|0,1);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967295},L={};
 const luoi=(m,s)=>{const k=m+'_'+s;if(L[k])return L[k];const a=new Float32Array(m*m);for(let y=0;y<m;y++)for(let x=0;x<m;x++)a[y*m+x]=h(x,y,s);return L[k]=a},ng=(x,y,mx,my,s)=>{const a=luoi(Math.max(mx,my),s),m=Math.max(mx,my),u=x/N*mx,v=y/N*my,i=Math.floor(u),j=Math.floor(v);let p=u-i,q=v-j;p=p*p*(3-2*p);q=q*q*(3-2*q);const A=a[(j%my)*m+i%mx],B=a[(j%my)*m+(i+1)%mx],C=a[((j+1)%my)*m+i%mx],E=a[((j+1)%my)*m+(i+1)%mx];return(A+(B-A)*p)*(1-q)+(C+(E-C)*p)*q};
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const o=(y*N+x)*4;const may=ng(x,y,4,4,1)*.5+ng(x,y,9,9,2)*.27+ng(x,y,20,20,3)*.15+ng(x,y,44,44,4)*.08;
  D[o]=255*(ng(x,y,64,64,5)*.35+ng(x,y,128,128,6)*.35+h(x,y,7)*.3);
  const w=y+ (ng(x,y,6,6,8)-.5)*34;const wy=((w%N)+N)%N;D[o+1]=255*Math.min(1,Math.max(0,ng(x,wy,4,48,9)*.5+ng(x,wy,7,128,10)*.35+ng(x,wy,16,256,11)*.25-.05));
  D[o+2]=255*Math.min(1,Math.max(0,(may-.5)*1.7+.5));const s=ng(x,y,90,90,12);D[o+3]=255*Math.min(1,Math.max(0,(s-.35)*1.9))}
 const t=new T.DataTexture(D,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t};
const dau=()=>{if(!U.uVan.value)U.uVan.value=taoVan()};
const KHAI=`uniform sampler2D uVan;uniform float uNet,uUot,uTG,uSang;uniform vec3 uTroi,uNang;varying vec3 vPw,vNw;
float ngoi;float uotMat;float laNuoc;
bool la(vec3 c,vec3 m){vec3 d=abs(c-m);return d.r+d.g+d.b<.004;}
float cao(vec2 u){vec4 t=texture2D(uVan,u);return t.r*.45+t.a*.55;}
/* độ dốc của vân tại một điểm, đo bằng hai lần đọc lệch */
vec2 doc(vec2 u,float k){float h0=cao(u);return vec2(cao(u+vec2(.0035,0.))-h0,cao(u+vec2(0.,.0035))-h0)*k;}
vec3 tuNhien(vec3 c){float g=dot(c,vec3(.3,.59,.11));float s=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));return mix(vec3(g),c,1.-.42*smoothstep(.05,.6,s))*(1.-.12*s);}
/* trả về màu mới, h là độ cao vân để tạo gồ ghề */
vec3 beMat(vec3 c,vec3 p,vec3 n,out float h){vec3 a=abs(n);vec2 uv=a.y>.72?p.xz:a.x>a.z?p.zy:p.xy;bool dung=a.y<.72;float xa=1.-smoothstep(26.,70.,length(vViewPosition));vec4 t1=texture2D(uVan,uv*.22),t2=texture2D(uVan,uv*.031+.37);float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),s=mx>0.?(mx-mn)/mx:0.;vec3 k=tuNhien(c);h=0.;ngoi=0.;laNuoc=0.;float vet=t2.b;
 if(c.b>c.r*1.55&&c.g>c.r*1.3&&n.y>.95&&p.y<.35&&s>.34&&c.b>.4){laNuoc=1.;return vec3(.05,.17,.19);}
 if(la(c,vec3(.2582,.2271,.1878))){/* đá núi */vec4 q=texture2D(uVan,uv*vec2(.07,.045)+.2);float v=q.b*.5+t1.a*.3+q.g*.35;k=mix(vec3(.09,.083,.075),vec3(.36,.33,.29),smoothstep(.25,.85,v));k=mix(k,vec3(.13,.18,.06),smoothstep(.55,.9,n.y)*smoothstep(.35,.7,vet)*.8);h=1.;}
 else if(la(c,vec3(.3712,.0844,.0497))){/* tường gạch */vec2 g=vec2(uv.x*2.1,uv.y*6.2);float row=floor(g.y);g.x+=mod(row,2.)*.5;vec2 f=fract(g);float m=max(smoothstep(.45,.485,abs(f.x-.5)),smoothstep(.41,.46,abs(f.y-.5))),l=fract(sin(row*13.1+floor(g.x)*5.7)*43.7);k=mix(vec3(.3,.11,.075)*(.7+.5*l)*(.85+.3*t1.r),vec3(.3,.27,.23),m*.8*xa);h=.35;}
 else if(la(c,vec3(.7157,.4678,.1651))){/* khối sa thạch */vec2 g=vec2(uv.x*.62,uv.y*(dung?1.55:.62));float row=floor(g.y);g.x+=mod(row,2.)*.5;vec2 f=abs(fract(g)-.5);float m=max(smoothstep(.47,.492,f.x),smoothstep(.44,.48,f.y))*xa,l=fract(sin(row*13.1+floor(g.x)*5.7)*43.7);k=vec3(.55,.40,.225)*(.78+.26*l)*(.74+.5*t1.r)*(.85+.25*vet)*(1.-.4*m);h=.5;}
 else if(s>.3&&n.y>.25&&n.y<(c.g>c.r*1.12&&c.g>c.b*1.35?.96:.992)&&p.y>1.7&&abs(p.x)<150.&&p.z>-20.&&p.z<222.&&!(p.z<47.&&p.x>77.)){/* mái ngói màu */bool nx=a.x>a.z;float d=nx?p.z:p.x,r=p.y*3.1,row=floor(r),f=fract(r),q=fract(d*2.6+mod(row,2.)*.5),lech=fract(sin(row*17.3+floor(d*2.6+mod(row,2.)*.5)*7.1)*91.7);k*=mix(.86,(.74+.34*lech)*(.6+.44*smoothstep(1.,.7,f))*(1.-.35*smoothstep(.42,.5,abs(q-.5))),max(xa,.3));k*=.85+.25*vet;h=.08;ngoi=1.;}
 else if(c.g>c.r*1.12&&c.g>c.b*1.35&&!(dung&&p.y>.7)){/* cỏ, lá */float q=t1.r*.6+t1.a*.4;k=mix(k*vec3(.6,.66,.46),k*vec3(1.08,1.,.74),q);k=mix(k,k*vec3(1.22,1.05,.68),smoothstep(.45,.8,vet)*.5);h=n.y>.7?.5:.12;}
 else if(s<.2){bool duong=n.y>.9&&la(c,vec3(.1746,.1878,.2270));if(mx<.16||duong){/* nhựa đường, sơn đen */float q=t1.a*.6+t1.r*.4;k=duong?vec3(.085,.087,.092)*(.72+q*.56):vec3(.055,.056,.06)*(.65+q*.85)+mx*.2;if(duong)k*=1.-.3*smoothstep(.62,.8,texture2D(uVan,uv*.06+.61).b);k*=.82+.36*vet;h=.12;}
  else{/* bê tông, vữa, đá */k*=mix(.76,1.04,vet*.65+t1.b*.35);k*=.94+.12*t1.r;k=mix(k,k*vec3(.94,.91,.84),.6);h=.09;if(!dung&&mx<.88&&p.y<.4&&mx>.5){vec2 g=abs(fract(uv/1.2)-.5);float kh=smoothstep(.485,.495,max(g.x,g.y))*xa;k*=1.-.34*kh;}}}
 else if(c.r>c.g*1.9&&c.r>c.b*1.6&&n.y>.25&&n.y<.97){/* ngói */float d=a.x>a.z?p.z:p.x,r=(a.x>a.z?p.x:p.z)*2.6,row=floor(r),f=fract(r),q=fract(d*3.2+mod(row,2.)*.5),lech=fract(sin(row*17.3+floor(d*3.2+mod(row,2.)*.5)*7.1)*91.7);k*=mix(1.,(.72+.4*lech)*(.62+.42*smoothstep(0.,.25,f))*(1.-.35*smoothstep(.42,.5,abs(q-.5))),max(xa,.25));h=.1;ngoi=1.;}
 else if(c.r>c.b*1.35&&mx<.72&&s>.36){/* gỗ */float gx=dung?uv.x:uv.y,gd=dung?uv.y:uv.x,tam=floor(gx*3.4),kh=smoothstep(.45,.49,abs(fract(gx*3.4)-.5));vec4 w=texture2D(uVan,vec2(gd*.12+tam*.37,gx*.55+tam*.21));k*=(.62+.68*w.g)*(.88+.24*fract(sin(tam*31.7)*17.3));k*=1.-.45*kh*xa;h=.05;}
 else if(c.r>c.b*1.25&&!dung){/* cát, đất, rơm */float son=texture2D(uVan,vec2(uv.x*.05+vet*.12,uv.y*.42)).b;k*=vec3(.96,.92,.86)*(.72+.22*t1.r+.18*vet+.14*son);h=.55;}
 else{/* sơn, vải, nhựa */k*=mix(.86,1.03,vet*.6+t1.b*.4);h=.03;}
 if(dung){float b=smoothstep(1.3,-.1,p.y+t1.b*.5-.25);k*=1.-.32*b;k*=1.-.12*smoothstep(.55,.85,texture2D(uVan,vec2(uv.x*.19,uv.y*.018)).b);}
 return k;}
vec3 troiPhan(vec3 r){float y=clamp(r.y,0.,1.);return mix(uTroi*1.05,uTroi*vec3(.42,.6,.86),sqrt(y));}
`;
/* Gắn bề mặt thật vào một chất liệu Lambert dùng màu đỉnh hoặc ảnh. goc: đoạn thay màu đã có (tuyết, mùa) chạy trước hay sau */
const gan=(m,{la=0,co=0,dat=0}={})=>{dau();const cu=m.onBeforeCompile,key0=m.customProgramCacheKey&&m.customProgramCacheKey!==T.Material.prototype.customProgramCacheKey?m.customProgramCacheKey():'';m.onBeforeCompile=(s,r)=>{cu&&cu.call(m,s,r);Object.assign(s.uniforms,U);
 s.vertexShader='varying vec3 vPw,vNw;uniform vec3 uNguoi[4];\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+(co?'for(int i=0;i<4;i++){vec2 dn=instanceMatrix[3].xz-uNguoi[i].xy;float fn=1.-smoothstep(.15,.95,length(dn));transformed.y*=1.-.72*fn;transformed.xz+=normalize(position.xz+.001)*fn*.22*position.y;}\n':'')+'vPw=position;vNw=normal;\n#ifdef USE_INSTANCING\nvPw=(instanceMatrix*vec4(position,1.)).xyz;\n#endif\n');
 let f=s.fragmentShader;f=f.replace('#include <common>','#include <common>\n#define THAT_'+(la?'LA':co?'CO':dat?'DAT':'KHOI')+'\n');f=f.replace('void main() {',(NH.v?'#define NHE\n'+KHAI.replace('uniform float uNet,uUot','const float uNet=0.;uniform float uUot'):KHAI)+'void main() {');
 /* Màu bề mặt: đứng ngay sau màu đỉnh, trước tuyết */
 f=f.replace('#include <color_fragment>',`#include <color_fragment>
 float hV=0.;uotMat=0.;vec3 nW=normalize(vNw);
 #ifdef THAT_LA
 {vec3 c=diffuseColor.rgb;if(uNet>.5){vec3 q=vPw;vec3 a=abs(nW);vec2 uv=a.y>.6?q.xz:a.x>a.z?q.zy:q.xy;vec4 t=texture2D(uVan,uv*.34),t0=texture2D(uVan,uv*.11+.2);float d=abs(dot(normalize(vNormal),normalize(vViewPosition))),l=t.a*.62+t.r*.38;float gan_=1.-smoothstep(40.,95.,length(vViewPosition));float gn=length(vViewPosition);if(l<mix(.0,.56,(1.-smoothstep(.05,.62,d))*gan_)||gn<6.&&l+t0.r*.2>gn/6.+.12)discard;c=tuNhien(c);c*=mix(mix(.42,.72,smoothstep(.25,.6,dot(c,vec3(.33)))),1.24,smoothstep(.18,.78,l))*(.8+.4*t0.b);c=mix(c,c*vec3(1.25,1.12,.7),smoothstep(.6,.95,l)*.5);hV=1.;}else c=tuNhien(c);diffuseColor.rgb=c;}
 #elif defined(THAT_CO)
 {vec3 c=tuNhien(diffuseColor.rgb);diffuseColor.rgb=c*vec3(.86,.86,.7);}
 #elif defined(THAT_DAT)&&defined(NHE)
 {vec4 t=texture2D(uVan,vPw.xz*.12);vec3 c=diffuseColor.rgb;diffuseColor.rgb=c*mix(vec3(.62),vec3(1.),t.b*.5+t.r*.5)*vec3(1.02,.96,.8);}
 #elif defined(THAT_DAT)
 {vec4 t=texture2D(uVan,vPw.xz*.27),t1=texture2D(uVan,vPw.xz*.043),t2=texture2D(uVan,vPw.xz*.009+.4);vec3 c=tuNhien(diffuseColor.rgb);float co_=smoothstep(.0,.06,c.g-c.r*.98);float q=t.a*.55+t.r*.45;vec3 g=c*mix(vec3(.42,.5,.34),vec3(1.02,.98,.68),q);g=mix(g,g*vec3(1.28,1.08,.66),smoothstep(.4,.8,t1.b)*.6);g*=.74+.5*t2.b;vec3 d=c*(.62+.55*q)*(.85+.3*t1.b);vec4 g3=texture2D(uVan,vPw.xz*1.15);float gan_=1.-smoothstep(5.,17.,length(vViewPosition));g*=mix(1.,.7+.6*g3.a,gan_);d*=mix(1.,.8+.4*g3.a,gan_);diffuseColor.rgb=mix(d,g,co_);hV=.7;}
 #else
 {vec3 c=diffuseColor.rgb;if(uNet>.5)diffuseColor.rgb=beMat(c,vPw,nW,hV);else{laNuoc=0.;ngoi=0.;diffuseColor.rgb=tuNhien(c);if(la(c,vec3(.1746,.1878,.2270)))diffuseColor.rgb*=.55;if(c.b>c.r*1.55&&c.g>c.r*1.3&&nW.y>.95&&vPw.y<.35&&c.b>.4)laNuoc=1.;}}
 #endif
 `);
 /* Gồ ghề: nghiêng pháp tuyến theo độ cao vân */
 f=f.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 #ifdef THAT_CO
 normal=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.12));
 #else
 if(uNet>.5&&hV>.02){float x1=1.-smoothstep(14.,46.,length(vViewPosition));if(x1>0.){vec3 a=abs(nW),A,B;vec2 u;if(a.y>.72){A=vec3(1.,0.,0.);B=vec3(0.,0.,1.);u=vPw.xz;}else if(a.x>a.z){A=vec3(0.,0.,1.);B=vec3(0.,1.,0.);u=vPw.zy;}else{A=vec3(1.,0.,0.);B=vec3(0.,1.,0.);u=vPw.xy;}
 #ifdef THAT_LA
 u*=1.5;
 #endif
 vec2 g=clamp(doc(u*.24,3.2*hV*x1),-.75,.75);normal=normalize(normal-(viewMatrix*vec4(A*g.x+B*g.y,0.)).xyz);}}
 #endif`);
 /* Ánh sáng: nắng gắt hơn, bóng ngả xanh trời, phản chiếu khi ướt, mặt nước */
 f=f.replace('#include <output_fragment>',`
 {vec3 trucTiep=reflectedLight.directDiffuse,gianTiep=reflectedLight.indirectDiffuse;vec3 bongMau=mix(vec3(1.),uTroi*1.12,.55);outgoingLight=trucTiep*1.42+gianTiep*bongMau*(.84+.1*nW.y);
 #ifdef THAT_LA
 {vec3 V=normalize(vViewPosition);
 #if NUM_DIR_LIGHTS > 0
 float xuyen=pow(clamp(dot(-V,directionalLights[0].direction),0.,1.),3.);outgoingLight+=diffuseColor.rgb*directionalLights[0].color*(.06+xuyen*.5);
 #endif
 }
 #endif
 #ifdef THAT_KHOI
 if(uNet>.5||laNuoc>.5){vec3 V=normalize(vViewPosition);vec3 vW=normalize((vec4(V,0.)*viewMatrix).xyz);float fr=pow(1.-clamp(dot(V,normal),0.,1.),5.);
 if(laNuoc>.5){vec2 q=vPw.xz*.085;vec4 a=texture2D(uVan,q+uTG*vec2(.012,.007)),b=texture2D(uVan,q*1.9-uTG*vec2(.009,.014));vec2 g=(vec2(a.b,b.b)-.5)*.34+(vec2(b.r,a.r)-.5)*.08;vec3 n=normalize(vec3(g.x,1.,g.y));float F=.05+.95*pow(1.-clamp(dot(vW,n),0.,1.),4.2);vec3 R=reflect(-vW,n);R.y=abs(R.y);vec3 sau=mix(vec3(.03,.13,.15),vec3(.09,.3,.3),a.b)*dot(uTroi,vec3(.33))*1.25;outgoingLight=mix(sau,troiPhan(R),F);
 #if NUM_DIR_LIGHTS > 0
 vec3 L=normalize((vec4(directionalLights[0].direction,0.)*viewMatrix).xyz);outgoingLight+=directionalLights[0].color*pow(max(dot(R,L),0.),180.)*2.2;
 #endif
 }else if(uNet>.5){float u=uUot*smoothstep(.3,.95,nW.y);float vung=smoothstep(.5,.66,texture2D(uVan,vPw.xz*.045+.13).b)*step(vPw.y,.6);float bong=u*mix(.35,1.,vung);outgoingLight*=1.-.38*uUot*max(.35,nW.y);outgoingLight=mix(outgoingLight,troiPhan(reflect(-vW,vec3(0.,1.,0.))),bong*(.1+.75*pow(1.-clamp(vW.y,0.,1.),3.)));if(ngoi<.5)outgoingLight+=uTroi*fr*.1;}}
 #endif
 #ifdef THAT_DAT
 outgoingLight*=1.-.3*uUot;
 #endif
 outgoingLight*=uSang;/* nén vùng chói cho mềm như ảnh chụp */outgoingLight=mix(outgoingLight,outgoingLight*(1.+outgoingLight*.18)/(1.+outgoingLight*.42)*1.16,.8);}
 #include <output_fragment>`);
 s.fragmentShader=f};m.customProgramCacheKey=()=>'that11'+(NH.v?'n':'')+la+co+dat+key0;return m};
/* ---- Trời: chuyển sắc theo độ cao mặt trời, mây trôi hai lớp ---- */
const TROI=`uniform vec3 c[4];uniform float st,uTG,uMay,uUot;uniform vec3 sun,sc,mayC;uniform sampler2D uVan;varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float may(vec2 p){return texture2D(uVan,p).b*.6+texture2D(uVan,p*2.7+.31).b*.27+texture2D(uVan,p*7.3+.7).b*.13;}
void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 k=mix(c[3],c[2],smoothstep(0.,.1,y));k=mix(k,c[1],smoothstep(.05,.32,y));k=mix(k,c[0],smoothstep(.22,.85,y));vec3 s=normalize(sun);float a=max(dot(n,s),0.);k+=sc*(smoothstep(.9993,.9997,a)*3.+pow(a,420.)*.7+pow(a,28.)*.14+pow(a,5.)*.06);
if(st>0.&&n.y>0.){vec2 p=vec2(atan(n.x,n.z)*46.,n.y*60.);vec2 i=floor(p),f=fract(p)-.5;float r=h(i);float q=step(.9,r)*smoothstep(.13,.0,length(f+vec2(h(i+3.)-.5,h(i+7.)-.5)*.5));k+=st*q*(.55+.45*sin(uTG*2.+r*90.));}
if(n.y>.015){vec2 p=n.xz/(n.y+.16)*.052+uTG*vec2(.00045,.0002);float m=may(p),ng=mix(.62,.3,uMay),den=smoothstep(ng,ng+.2,m)*smoothstep(.015,.14,n.y);float m2=may(p+s.xz*.012);float sang=clamp(.62+(m-m2)*5.,0.,1.);vec3 tr=mix(mayC*vec3(.52,.57,.68),mayC*1.06,sang);tr+=sc*pow(a,9.)*.35*(1.-den*.6);tr*=mix(1.,.62,uMay*uMay);k=mix(k,tr,den*.93);}
k=mix(k,c[2]*.95,(1.-smoothstep(0.,.07,n.y))*.55);gl_FragColor=vec4(k,1.);
#include <encodings_fragment>
}`;
/* ---- Mặt nước hồ, sông ---- */
const BO='float boBien(vec2 p){float n=sin(p.y*.11)*1.6+sin(p.y*.31+1.)*.7+sin(p.x*.17+2.)*.8;return min(min(p.x-105.2-(p.y<-14.?(-14.-p.y)*.12:0.),p.y+58.),46.-p.y+9.)+n*(p.y<40.?1.:.2);}';
const nuoc=(bien=0,U2={})=>{dau();const m=new T.ShaderMaterial({fog:true,transparent:!!bien,defines:bien?{BIEN:1}:{},uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),...U,uBang:{value:0},uSun:{value:new T.Vector3(0,1,0)},uSunC:{value:new T.Color('#fff')},...U2},
 vertexShader:'varying vec3 w;varying vec2 uv2;\n#include <fog_pars_vertex>\nvoid main(){uv2=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;vec4 mvPosition=viewMatrix*p;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
 fragmentShader:`uniform sampler2D uVan;uniform float uTG,uBang,uUot;uniform vec3 uTroi,uNang,uSun,uSunC;varying vec3 w;varying vec2 uv2;
#include <fog_pars_fragment>
#ifdef BIEN
${BO}
#endif
void main(){vec2 q=w.xz*.06;vec4 a=texture2D(uVan,q+uTG*vec2(.011,.006)),b=texture2D(uVan,q*2.1-uTG*vec2(.008,.013)),e=texture2D(uVan,q*5.+uTG*.02);vec2 g=(vec2(a.b,b.b)-.5)*.3+(vec2(b.b,e.b)-.5)*.16+(e.ra-.5)*.1*uUot;vec3 n=normalize(vec3(g.x,1.,g.y)),V=normalize(cameraPosition-w);float F=.04+.96*pow(1.-max(dot(V,n),0.),4.6);vec3 R=reflect(-V,n);R.y=abs(R.y);float L=dot(uTroi,vec3(.33));float bo=smoothstep(.5,.4,length(uv2-.5));vec3 sau=mix(vec3(.11,.2,.13),vec3(.025,.11,.12),bo)*L*1.4;vec3 tr=mix(uTroi*1.05,uTroi*vec3(.4,.58,.85),sqrt(R.y));vec3 c=mix(sau,tr,F);c+=uSunC*pow(max(dot(R,uSun),0.),220.)*2.6;
#ifndef BIEN
c+=vec3(.5)*L*smoothstep(.055,.0,abs(length(uv2-.5)-.485+(a.b-.5)*.02))*.35;
#endif
float al=1.;
#ifdef BIEN
float S=boBien(w.xz)+(a.b-.5)*1.5+sin(uTG*.55+w.z*.05)*.55;if(S<0.)discard;c=mix(mix(vec3(.2,.36,.33)*L*1.5,tr,F),c,smoothstep(.5,9.,S));al=mix(.35,1.,smoothstep(0.,5.,S));float so=fract(S*.16+uTG*.09);float bot=smoothstep(.75,.0,abs(S-.35))*.9+smoothstep(.86,.97,so)*smoothstep(1.,.97,so)*(1.-smoothstep(1.5,11.,S))*.75;bot*=smoothstep(.28,.62,b.a*.6+e.r*.5);c=mix(c,vec3(.93,.96,.97)*L*1.15,bot);al=max(al,bot);
#else
c+=0.;
#endif
vec3 bang=vec3(.74,.82,.88)*L*(.82+.3*b.b);c=mix(c,bang,uBang);gl_FragColor=vec4(c,al);
#include <encodings_fragment>
#include <fog_fragment>
}`});return m};
/* ---- Cửa kính: ban ngày soi trời, tối thì sáng đèn trong nhà ---- */
const kinh=(m,uDen)=>{dau();m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uDen});s.vertexShader='varying vec3 vPw,vNw;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPw=position;vNw=normal;');
 s.fragmentShader='uniform sampler2D uVan;uniform float uDen,uTG;uniform vec3 uTroi;varying vec3 vPw,vNw;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 n=normalize(vNw);if(abs(n.y)<.3){vec3 v=normalize(vPw-cameraPosition),r=reflect(v,n);float F=.22+.7*pow(1.-abs(dot(v,n)),3.);vec2 q=vec2(atan(r.x,r.z)*.5,r.y*.6)*.35+uTG*.0006;float m=smoothstep(.42,.7,texture2D(uVan,q).b);vec3 tr=mix(uTroi*vec3(.42,.66,.98),vec3(1.05)*dot(uTroi,vec3(.36)),m*.75);if(r.y<0.)tr=vec3(.16,.19,.15);vec2 o=abs(n.x)>abs(n.z)?vPw.zy:vPw.xy;float phong=fract(sin(dot(floor(o*vec2(.62,.58)),vec2(12.9,78.2)))*437.5);vec3 toi=mix(vec3(.05,.065,.075),diffuseColor.rgb*.24,phong*.7);vec3 ng=mix(toi,tr,F);float kh=smoothstep(.47,.49,abs(fract(o.x*.93)-.5));ng*=1.-.45*kh;vec3 den=diffuseColor.rgb*(phong>.3?1.:.32)*(.86+.2*texture2D(uVan,o*.21).r);diffuseColor.rgb=mix(ng*1.25,den,smoothstep(.2,.85,uDen));}}`)};m.customProgramCacheKey=()=>'kinh3';return m};
return{NH,U,gan,TROI,nuoc,kinh,dau}})();
