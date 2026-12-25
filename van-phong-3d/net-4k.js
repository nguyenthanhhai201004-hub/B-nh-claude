/* Hình 4K: cảnh được vẽ vào một khung ở độ nét máy kham nổi, rồi phóng lên đủ 4K bằng bộ lọc bám theo nét
   (lấy 12 điểm quanh mỗi điểm, đo hướng của cạnh, kéo dài bộ lọc dọc cạnh nên đường xiên không răng cưa) và làm sắc lại.
   Khử răng cưa 4 mẫu nằm ở khung trong nên khung ngoài chỉ tốn một lần quét. */
const NET4K=(R,lay)=>{const T=THREE;let rt=null,mau=4,p=0,ra=0,on=false,bon=1,W=0,H=0;const w0=3840,h0=2160;
const m=new T.RawShaderMaterial({glslVersion:T.GLSL3,depthTest:false,depthWrite:false,toneMapped:false,uniforms:{a:{value:null},sac:{value:.55},ti:{value:new T.Vector2(1,1)}},
 vertexShader:'in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`precision highp float;precision highp sampler2D;uniform sampler2D a;uniform float sac;uniform vec2 ti;out vec4 o;ivec2 mx;
vec3 L(ivec2 q){return texelFetch(a,clamp(q,ivec2(0),mx),0).rgb;}
float l(vec3 c){return dot(c,vec3(.299,.587,.114));}
void huong(inout vec2 d,inout float n,float w,float A,float B,float C,float D,float E){float x=D-B,y=E-A;d+=vec2(x,y)*w;float u=clamp(abs(x)/max(max(abs(D-C),abs(C-B)),1e-4),0.,1.),v=clamp(abs(y)/max(max(abs(E-C),abs(C-A)),1e-4),0.,1.);n+=(u*u+v*v)*w;}
vec2 dr,ln;float lob,clp;
void lay(inout vec3 s,inout float t,vec2 f,vec3 c){vec2 v=vec2(dot(f,dr),dot(f,vec2(-dr.y,dr.x)))*ln;float d=min(dot(v,v),clp),b=.4*d-1.,e=lob*d-1.;b*=b;e*=e;b=1.5625*b-.5625;float w=b*e;s+=c*w;t+=w;}
void main(){mx=textureSize(a,0)-1;vec2 pp=gl_FragCoord.xy*ti-.5,fl=floor(pp);ivec2 q=ivec2(fl);pp-=fl;
vec3 b=L(q+ivec2(0,-1)),c=L(q+ivec2(1,-1)),e=L(q+ivec2(-1,0)),f=L(q),g=L(q+ivec2(1,0)),h=L(q+ivec2(2,0)),i=L(q+ivec2(-1,1)),j=L(q+ivec2(0,1)),k=L(q+ivec2(1,1)),r=L(q+ivec2(2,1)),n=L(q+ivec2(0,2)),u=L(q+ivec2(1,2));
float lb=l(b),lc=l(c),le=l(e),lf=l(f),lg=l(g),lh=l(h),li=l(i),lj=l(j),lk=l(k),lr=l(r),la=l(n),lu=l(u);
vec2 d=vec2(0.);float N=0.;huong(d,N,(1.-pp.x)*(1.-pp.y),lb,le,lf,lg,lj);huong(d,N,pp.x*(1.-pp.y),lc,lf,lg,lh,lk);huong(d,N,(1.-pp.x)*pp.y,lf,li,lj,lk,la);huong(d,N,pp.x*pp.y,lg,lj,lk,lr,lu);
float dd=dot(d,d);dr=dd<3.05e-5?vec2(1.,0.):d*inversesqrt(dd);N*=.5;N*=N;float st=1./max(abs(dr.x),abs(dr.y));ln=vec2(1.+(st-1.)*N,1.-.5*N);lob=.5-.29*N;clp=1./lob;
vec3 s=vec3(0.);float t=0.;lay(s,t,vec2(0.,-1.)-pp,b);lay(s,t,vec2(1.,-1.)-pp,c);lay(s,t,vec2(-1.,0.)-pp,e);lay(s,t,-pp,f);lay(s,t,vec2(1.,0.)-pp,g);lay(s,t,vec2(2.,0.)-pp,h);lay(s,t,vec2(-1.,1.)-pp,i);lay(s,t,vec2(0.,1.)-pp,j);lay(s,t,vec2(1.,1.)-pp,k);lay(s,t,vec2(2.,1.)-pp,r);lay(s,t,vec2(0.,2.)-pp,n);lay(s,t,vec2(1.,2.)-pp,u);
vec3 lo=min(min(f,g),min(j,k)),hi=max(max(f,g),max(j,k)),x=clamp(s/t,lo,hi);
/* làm sắc: đẩy khỏi trung bình xung quanh, vùng đã gắt thì đẩy ít để không viền trắng */
vec3 tb=(b+c+e+h+i+r+n+u)*.125,bien=(hi-lo)*.22+.004;float gat=1.-smoothstep(.12,.6,l(hi)-l(lo));x=clamp(x+(x-tb)*sac*(.35+.65*gat),lo-bien,hi+bien);
o=vec4(x,1.);}`}),S2=new T.Scene(),c2=new T.Camera(),q=new T.Mesh(new T.PlaneGeometry(2,2),m);q.frustumCulled=false;S2.add(q);S2.matrixWorldAutoUpdate=false;
const co=()=>[Math.max(1,Math.round(W*p)),Math.max(1,Math.round(H*p))];
const lam=()=>{if(!on||!W)return;const[x,y]=co();if(!rt||rt.samples!==mau){rt&&rt.dispose();rt=new T.WebGLRenderTarget(x,y,{samples:mau,stencilBuffer:true,minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false});rt.texture.encoding=T.sRGBEncoding;rt.texture.internalFormat='RGBA8';rt.isXRRenderTarget=true/* để three ghi thẳng màu sRGB như khi vẽ ra màn hình */;m.uniforms.a.value=rt.texture}else rt.setSize(x,y);cham()};
/* Hạt dùng PointsMaterial tính cỡ theo khung ngoài, nên thu lại theo khung trong */
const cham=()=>{if(!W)return;const sc=lay(),k=on?p/ra:1;sc.traverse(o=>{const a=o.isPoints&&o.material;if(a&&a.isPointsMaterial){if(a.userData.c0===undefined)a.userData.c0=a.size;a.size=a.userData.c0*k}});THAT.U.uPx.value=H*(on?p:R.getPixelRatio())/900};
return{get on(){return on},get ra(){return ra},get p(){return p},get rt(){return rt},
 /* số điểm ảnh ra cho mỗi điểm CSS để khung hình vừa 3840 x 2160 */
 ra4k(){const d=self.devicePixelRatio||1;return W?Math.min(4,Math.max(Math.min(d,3),Math.min(w0/W,h0/H))):d},
 lam(){lam()},ra4k0(){return bon?this.ra4k():Math.max(1,self.devicePixelRatio||1)},
 co(w,h){W=w;H=h;on?0:cham()},bat(v){if(on===v)return;on=v;if(!v){rt&&rt.dispose();rt=null}cham()},
 datRa(v){if(!W)return;bon=Math.abs(v-this.ra4k())<.01;if(Math.abs(v-R.getPixelRatio())>.004)R.setPixelRatio(v);ra=R.getPixelRatio();if(on)m.uniforms.ti.value.set(1,1)},
 dat(v,s){p=v;mau=s;lam()},cham,
 sac(v){m.uniforms.sac.value=v},
 ve(cam){if(!on||!rt){R.render(lay(),cam);return}R.setRenderTarget(rt);R.render(lay(),cam);R.setRenderTarget(null);const c=R.domElement;m.uniforms.ti.value.set(rt.width/c.width,rt.height/c.height);R.render(S2,c2)}}};
