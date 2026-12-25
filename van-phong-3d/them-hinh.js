/* Bộ đồ nghề dựng nhân vật thêm: áo quần, tóc, mắt dùng chung; mỗi nhóm truyện nằm trong một file hinh-*.js.
   Mỗi nhân vật: P(mã, {h chiều cao, hr số đầu, m độ cơ, fem, skin, hc màu tóc/mày, mat kiểu mắt, iris, toc:(q,h)=>tóc, do:[món đồ...], body thêm...}).
   Khuôn nhân vật chỉ được dựng hình khi có người chọn, nên thêm nhiều cũng không làm trang nặng hơn. */
const HINH=[];
const HINH_THEM=C=>{const{T,U,Hair,lock,lathe,loft,cut,grow,el,sp,aU,aF,lU,lL,phU,phL,flareU,flareL,shoe,bare,strap,obi,sword,wrap,abs,chest,S0}=C,HX=.25,HY=.262,HZ=.24,PI=Math.PI,sin=Math.sin,cos=Math.cos;
const N={};
/* ---- Kiểu mắt: nam sắc, trai trẻ, nữ to, nữ sắc, lười, trẻ con, chấm tròn ---- */
const MAT={
 sac:{ty:'goc',x:91,y:234,w:42,h:29,ir:.5,ih:.95,li:9,tilt:4,bt:10,by:50,ba:13,bl:45,my:388,mw:27,sm:-3,ns:2,nd:56},
 trai:{ty:'bang',x:95,y:238,w:43,h:39,ir:.62,ih:.9,li:10,tilt:2,bt:10,by:63,ba:8,bl:43,my:390,mw:30,sm:5,ns:1},
 nu:{ty:'bang',x:97,y:242,w:46,h:52,ir:.68,ih:.87,li:10,lash:1,bt:6,by:80,ba:3,bl:41,my:395,mw:24,sm:7,ns:3,nd:62,blush:.12},
 lanh:{ty:'bang',x:94,y:238,w:45,h:38,ir:.62,ih:.95,li:11,lash:1,tilt:4,bt:6,by:64,ba:8,bl:42,my:390,mw:22,sm:0,ns:1,nd:58},
 luoi:{ty:'bang',x:94,y:238,w:44,h:36,ir:.58,ih:.95,li:9,half:.62,bt:8,by:60,ba:0,bl:42,my:390,mw:24,sm:-1,ns:1},
 be:{ty:'bang',x:103,y:250,w:46,h:56,ir:.7,ih:.86,li:10,bt:7,by:82,ba:3,bl:38,my:400,mw:28,sm:10,ns:3,nd:62,blush:.22},
 thu:{ty:'tron',x:88,y:232,w:24,h:26,dot:15,li:3,lo:0,bt:0,my:360,mw:26,sm:8,ns:0,wh:'#1a1418'}};
const DAU_={sac:{tp:.45,pw:2.1,ln:1.05,ch:.016,w:.95},trai:{tp:.45,pw:1.9,ln:1.01,ck:.03,w:.97},nu:{tp:.5,pw:1.8,ln:.97,ck:.05,w:.98},lanh:{tp:.5,pw:1.9,ln:1.01,ck:.02,w:.95},luoi:{tp:.46,pw:2,ln:1.03,w:.96},be:{tp:.5,pw:1.7,ln:.88,ck:.08,w:1.03},thu:{tp:.12,pw:2,ln:.9,ck:.1,w:1.08}};
const CH=['body','uarm','farm','uleg','lleg','after','paint'];
/* doiMau: bảng đổi màu, dùng cho các dạng chỉ khác màu */
const mauQua=(b,m)=>{const n=Object.create(b);n.add=(g,c,...r)=>{b.add(g,m[c]||c,...r);return n};for(const k of['hem','cape','tail'])if(b[k])n[k]=mauQua(b[k],m);return n};
const P=(id,o)=>{const ds=(o.do||[]).filter(Boolean),z={};for(const d of ds)for(const k in d)if(!CH.includes(k)&&d[k]!==undefined)z[k]=d[k];
 const mk=o.mat||(o.fem?'nu':'trai'),r={m:0,skin:o.fem?'#fbdcc6':'#f3cfae',hc:'#1f1b22',...z,...o};r.f={...MAT[mk],...(o.iris?{iris:o.iris,iris2:o.iris2||o.iris}:{}),bc:r.may||r.hc,...(o.f||{})};r.hd={...DAU_[mk],...(o.hd||{})};
 for(const[k,g]of[['top','da'],['sleeve',r.top],['fore',r.sleeve||r.top],['pants','#22222a'],['shin',r.pants]]){if(r[k]===undefined)r[k]=g}for(const k of['top','sleeve','fore','pants','shin','hand','handc'])if(r[k]==='da')r[k]=r.skin;
 const L=k=>[...ds.map(d=>d[k]),o[k]].flat().filter(Boolean),F=o.fem?1:0,mm=r.m,ch={};for(const k of CH)ch[k]=L(k);
 r.body=(t,R)=>ch.body.forEach(f=>f(t,R,r));
 r.uarm=(b,m,s)=>{b.add(aU(mm),r.sleeve);ch.uarm.forEach(f=>f(b,m,s,r))};r.farm=(b,m,s)=>{b.add(aF(mm),r.fore);ch.farm.forEach(f=>f(b,m,s,r))};
 r.uleg=(b,m,s)=>{b.add(lU(F?0:mm,.004),r.pants);ch.uleg.forEach(f=>f(b,m,s,r))};r.lleg=(b,m,s)=>{b.add(lL(F?0:mm,.004),r.shin);ch.lleg.forEach(f=>f(b,m,s,r))};
 if(ch.after.length)r.after=(g,e,st)=>ch.after.forEach(f=>f(g,e,st));if(ch.paint.length)r.paint=(g,e)=>ch.paint.forEach(f=>f(g,e));
{const f=r.foot;if(f)r.foot=(b,s)=>{b.daMau=r.skin;f(b,s)}}
 if(!r.head)r.head=h=>o.toc&&o.toc(new Hair(h,r.hc,r.hc2||r.hc),h);r.goc=o;if(o.doiMau){const m=o.doiMau;for(const k in r)if(typeof r[k]==='string'&&m[r[k]])r[k]=m[r[k]];for(const k of['body','uarm','farm','uleg','lleg','foot','head']){const f=r[k];if(f)r[k]=(b,...x)=>f(mauQua(b,m),...x)}}N[id]=r;return r};
/* ---- Tóc ---- */
/* gai: tóc dựng phủ kín đầu. L dài, w to, up hướng lên, tr thòng xuống gáy */
const gai=(q,{n=30,L=.17,w=.07,up=.05,lui=.02,xoe=1,tip,hs=.45,cao=.45,phang=.75,lech=0}={})=>{for(let i=0;i<n;i++){const y=1-(i+.5)/n*1.08,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.4,x=sin(a)*r,z=cos(a)*r;if(z>.38&&y<cao)continue;const l=L*(1+.28*sin(i*2.7));q.L([x*HX*.9,y*HY*.9,z*HZ*.9],[x*HX*1.28,y*HY*1.16+l*.2,z*HZ*1.26],[x*(HX+l*xoe)+lech,y*(HY+l*.8)+up,z*(HZ+l*xoe*.8)-lui],w,{flat:phang,bulge:.06,tip:tip&&i%3?tip:undefined})}return q};
/* mai: tóc mái. e chỗ đuôi mái (độ cao), lech đổ sang bên */
const mai=(q,{n=8,e=.05,w=.054,lech=0,rong=1,so=.03,cong=.27,cao=.24}={})=>{for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0;q.L([u*.11*rong,cao,.11],[u*.25*rong+lech*.5,cao-.01,cong],[u*.24*rong+lech+(i%2?so:-so)*.6,e+(i%3)*so-Math.abs(u)*.05,.268-Math.abs(u)*.07],w,{flat:.6})}return q};
/* ria: tóc mai hai bên má */
const ria=(q,l=.15,w=.05,x=1)=>{for(const s of[-1,1]){q.L([s*.2,.1,.09],[s*.29*x,.0,.13],[s*.245*x,.02-l,.14],w);q.L([s*.21,.06,.02],[s*.3*x,-.03,.05],[s*.27*x,-.02-l,.07],w)}return q};
/* gay: tóc gáy ngắn */
const gay=(q,l=.1,n=10,w=.075,x=1.18)=>q.back(l,n,w,x);
/* dai: tóc dài xõa sau lưng (đung đưa theo người) */
const dai=(q,l=.8,{n=13,w=.09,xoe=.36,tip,cung=2.7,song=0}={})=>{const b=q.b;q.b=b.tail;for(let i=0;i<n;i++){const a=PI+(i/(n-1)-.5)*cung,x=sin(a),z=cos(a);q.L([x*.2,.1,z*.2],[x*(xoe+.05),-.05-l*.38,z*(xoe*.85)-.03],[x*(xoe-.03+(i%2)*.05)+song*sin(i*2)*.06,-.05-l*(1-(i%3)*.07),z*(xoe*.8)-.05],w,{flat:.55,bulge:.5,tip})}q.b=b;return q};
/* duoi: đuôi tóc buộc từ điểm (x,y,z), dài l, hất ra */
const duoi=(q,x,y,z,l=.5,{n=5,w=.06,ra=.12,buoc='#2a2226',cong=.1,tip}={})=>{const b=q.b;q.b=b.tail;b.tail.add(U.mid,buoc,x,y,z,.035,.03,.035);for(let i=0;i<n;i++){const a=i/n*6.283,sx=Math.sign(x)||0;q.L([x,y,z],[x+sx*ra+sin(a)*.05,y+cong+cos(a)*.03,z-(sx?.02:ra)],[x+sx*ra*1.2+sin(a)*.05,y-l*(1-(i%2)*.12),z-(sx?.03:ra*1.1)+cos(a)*.04],w,{bulge:.55,flat:.8,tip})}q.b=b;return q};
/* bim: bím tết đi qua các điểm */
const bim=(q,p,{n=9,w=.036,nut,c2}={})=>{const b=q.b.tail,V=p.map(v=>new T.Vector3(...v)),K=new T.CatmullRomCurve3(V);for(let i=0;i<n;i++){const v=K.getPoint(i/(n-1)),k=w*(1-.35*i/n);b.add(U.mid,i%2?q.c:(c2||q.c2),v.x+(i%2?.008:-.008),v.y,v.z,k,k*.95,k*.9)}if(nut){const v=V[V.length-1];b.add(U.mid,nut,v.x,v.y,v.z,w*.7,w*.55,w*.7);q.b.tail.add(lock([v.x,v.y,v.z],[v.x,v.y-.05,v.z-.01],[v.x*1.05,v.y-.13,v.z],w*.9,q.c,{flat:.7}),'#fff')}return q};
/* bu: tóc phủ tròn kiểu bob dài tới l */
const bob=(q,l=.18,{n=17,w=.075,x=1,up=.02,cung=4.3}={})=>{for(let i=0;i<n;i++){const a=PI+(i/(n-1)-.5)*cung,X=sin(a),z=cos(a);q.L([X*.18,.17,z*.17],[X*.345*x,.04,z*.32],[X*.285*x,-l+up*(i%2),z*.285],w,{flat:.55})}return q};
const tai=(h,c,c2,s,k=1,x=.15,y=.2)=>{h.add(U.cone,c,s*x,y,-.01,.07*k,.16*k,.045*k,0,0,-s*.4);h.add(U.cone,c2,s*(x+.004),y+.006,.02,.042*k,.11*k,.03*k,0,0,-s*.4)};
const kinh=(h,c='#2a2433',{r=.082,x=.098,y=-.01,k=.006,det=1}={})=>{for(const s of[-1,1]){h.add(new T.TorusGeometry(r,k,8,30),c,s*x,y,.246,1.06,det,1,0,s*.32);h.add(U.cyl,c,s*.182,y+.03,.19,.006,.2,.006,-PI/2)}h.add(U.box,c,0,y+.01,.262,.04,.009,.009)};
/* ---- Áo quần: mỗi hàm trả về một món ---- */
/* Ống tay, ống quần có nếp dồn ở khuỷu, cổ tay, gối, cổ chân; hai đoạn khớp cỡ nhau để không gãy bậc */
const tayU=(w,r=.062,o=.07)=>loft([[.06,.044+w,.05+w],[0,o+w,o+.004+w],[-.08,(o+r)/2+.001+w,(o+r)/2+.005+w],[-.17,r+w,r+.003+w],[-.215,r+.005+w,r+.007+w],[-.245,r-.003+w,r-.001+w],[-.28,r+.003+w,r+.005+w],[-.315,r-.006+w,r-.004+w]],{n:16}),
tayF=(w,r=.062,c=.05)=>loft([[.05,r-.008+w,r-.006+w],[.02,r+.002+w,r+.005+w],[-.015,r-.004+w,r-.002+w],[-.05,r+w,r+.002+w],[-.13,(r+c)/2+w*.6,(r+c)/2+.001+w*.6],[-.19,c+.003+w*.3,c+.003+w*.3],[-.213,c-.002+w*.3,c-.002+w*.3],[-.242,c+.002+w*.3,c+.002+w*.3]],{n:16}),
ongF=(w)=>loft([[.06,.064+w,.07+w],[.025,.071+w,.077+w],[-.015,.064+w,.07+w],[-.055,.069+w,.076+w],[-.18,.062+w,.067+w],[-.3,.055+w,.06+w],[-.335,.061+w,.067+w],[-.362,.054+w,.059+w],[-.392,.06+w,.066+w],[-.412,.05+w,.055+w]],{n:16});
const wM=m=>.018*Math.min(1,m);
const V3=(y,r,z=r)=>[y,r,z];
/* Áo bó hoặc áo thun. tay: 2 dài, 1 ngắn, 0 không tay */
const ao=(c,{k=.012,y0=0,y1=.515,mo=0,tay=2,vien,rong=0}={})=>({top:mo?'da':c,sleeve:tay?c:'da',fore:tay===2?c:'da',body:(t,R)=>{t.add(loft(grow(cut(R,y0,y1),k),{n:24,open:mo||0}),c);if(rong)t.hem.add(loft(grow(cut(R,-.12,.04),k+rong),{n:22}),c);if(vien)obi(t,R,y0,.02,vien,k+.006)},uarm:tay?(b,m)=>{const w=wM(m);b.add(tay===1?loft([[.055,.044+w,.05+w],[0,.066+w,.07+w],[-.08,.066+w,.07+w],[-.15,.071+w,.075+w],[-.152,.06+w,.064+w]],{n:16}):tayU(w,.06,.067),c);if(vien&&tay===1)b.add(loft([[-.13,.066+w,.07+w],[-.152,.067+w,.071+w]],{n:14}),vien)}:0,farm:tay===2?(b,m)=>b.add(tayF(wM(m),.06,.047),c):0});
/* Tay áo xắn: phủ bắp tay, xắn ngay khuỷu */
const xan=c=>({fore:'da',farm:b=>b.add(loft([[.05,.066,.07],[-.03,.07,.074],[-.05,.066,.07]],{n:14}),c)});
/* Cổ sơ mi, cà vạt, nơ */
const co=(c='#ffffff',mo=0)=>({body:t=>{for(const s of[-1,1])t.add(U.pil,c,s*(.042+mo),.525,.082,.036,.024,.012,-.3,s*.4,s*-.38)}});
const cavat=(c,l=.24,z=.126,w=1)=>({body:t=>{t.add(U.pil,c,0,.492,z-.012,.02*w,.02,.014);t.add(loft([[0,.012*w,.008],[-l*.75,.026*w,.009],[-l,.002,.006]],{n:8}),c,0,.48,z,1,1,1,.02)}});
const no=(c,y=.485,k=1,z=.13)=>({body:t=>{for(const s of[-1,1]){t.add(U.mid,c,s*.045*k,y+.004,z,.044*k,.028*k,.018*k,0,0,s*.3);t.add(U.mid,c,s*.024*k,y-.05*k,z,.015*k,.045*k,.01*k,0,0,s*.25)}el(t,c,0,y,z+.008,.018*k,.02*k,.016*k)}});
/* Áo vest: so áo trong, l độ dài tà, mo độ hở ngực */
const vest=(c,{so='#ffffff',l=.14,cv,ve,nut='#1a1a1e',k=.018,mo=.25,tay=1}={})=>({top:so,sleeve:tay?c:so,fore:tay?c:so,body:(t,R)=>{t.add(loft(grow(cut(R,0,.51),k),{n:24,open:.1}),c);t.hem.add(loft([[.03,.15,.12,.135],[-.08,.168,.136,.152],[-l,.176,.142,.158]],{n:24,open:.24}),c);t.add(U.cone,so,0,.515,.106,.07,mo,.034,.08,0,PI);for(const s of[-1,1]){t.add(U.pil,ve||c,s*.06,.37,.126,.022,mo*.46,.01,-.1,s*.2,s*-.34);el(t,nut,0,.17-(s>0?.07:0),.127,.011,.011,.008);t.add(U.pil,so,s*.042,.525,.08,.034,.022,.012,-.3,s*.4,s*-.36)}if(cv){el(t,cv,0,.49,.122,.02,.02,.014);t.add(loft([[0,.012,.008],[-mo*.7,.024,.009]],{n:8}),cv,0,.48,.13)}},uarm:tay?(b,m)=>b.add(tayU(wM(m)),c):0,farm:tay?(b,m)=>{b.add(tayF(wM(m),.062,.05),c);b.add(loft([[-.215,.048,.048],[-.245,.047,.047]],{n:14}),so)}:0});
/* Áo đồng phục cổ đứng. cao độ cao cổ, nut màu nút, l tà */
const dongphuc=(c,{cao=.05,nut='#d9b04e',l=.15,vien,rong=.1,gai:g=5,cr=.09}={})=>({top:c,sleeve:c,fore:c,body:(t,R)=>{t.add(loft(grow(cut(R,0,.515),.018),{n:24}),c);t.hem.add(loft([[.03,.15,.12,.135],[-l,.172,.14,.156]],{n:24}),c);t.add(lathe([[cr-.004,0],[cr+.018,.025],[cr+.014,.03+cao],[cr,.03+cao]],.2,PI*2-.4,22),vien||c,0,.5,.004,1.08,1,1);t.add(U.box,'#14141a',0,.02,.126,.006,.46,.006,-.02);for(let i=0;i<g;i++)el(t,nut,.0,.45-i*.085,.129+(i<2?.004:0),.011,.011,.008)},uarm:(b,m)=>b.add(tayU(wM(m)),c),farm:(b,m)=>{b.add(tayF(wM(m),.062,.05),c);if(vien)b.add(loft([[-.22,.058,.058],[-.245,.057,.057]],{n:14}),vien)}});
/* Áo khoác dài: mo độ hở, l dài, co cổ dựng */
const khoac=(c,{l=.62,mo=.55,trong,vien,co:cd=0,tay=1,xoe=1,k=.028,y1=.505,ve=1}={})=>({sleeve:tay?c:undefined,fore:tay?c:undefined,body:(t,R)=>{t.add(loft(grow(cut(R,.02,y1),k),{n:24,open:mo}),c);t.hem.add(loft([[.04,.158,.128,.138],[-l*.4,.2*xoe,.16,.185*xoe],[-l,.25*xoe,.19,.25*xoe]],{n:26,open:mo+.05}),c,0,0,0,1,1,1,0,0,0,trong||c);if(vien)t.hem.add(loft([[-l+.05,.248*xoe,.192,.25*xoe],[-l-.003,.254*xoe,.194,.254*xoe]],{n:26,open:mo+.05}),vien);if(cd)t.add(lathe([[.086,0],[.12,.03],[.128,.03+cd],[.116,.032+cd]],.5,PI*2-1,20),vien||c,0,.5,-.005,1.1,1,1);else if(ve)for(const s of[-1,1])t.add(U.pil,vien||c,s*.088,.42,.112,.026,.11,.012,-.12,s*.4,s*-.32)},uarm:tay?(b,m)=>b.add(tayU(wM(m),.068,.076),c):0,farm:tay?(b,m)=>{b.add(tayF(wM(m),.068,.059),c);if(vien)b.add(loft([[-.2,.066,.066],[-.235,.066,.066]],{n:14}),vien)}:0});
/* Áo haori: khoác hờ, tay rộng. ve(t|b, vùng) để vẽ thêm họa tiết */
const haori=(c,{l=.52,mo=.75,lot,vien,c2,tay=1}={})=>({body:(t,R)=>{t.add(loft(grow(cut(R,.02,.5),.036),{n:26,open:mo}),c);t.hem.add(loft([[.04,.176,.142,.15],[-l*.4,.215,.17,.186],[-l,.228,.187,.212]],{n:26,open:mo}),c,0,0,0,1,1,1,0,0,0,lot||c);if(vien)t.hem.add(loft([[-l+.1,.222,.182,.206],[-l-.002,.23,.19,.215]],{n:26,open:mo}),vien);if(c2){const g=[[.04,.17,.14,.148],[-l,.228,.188,.213]];t.hem.add(loft(g,{n:26,open:mo}),c2,0,0,0,1,1,1)}for(const s of[-1,1])t.add(U.pil,vien||lot||c,s*.1,.3,.134,.016,.2,.012,-.04,s*.35,s*-.1)},uarm:tay?(b,m,s)=>{const k=typeof tay==='function'?tay(s):c;b.add(loft([[.066,.052,.06],[0,.088,.092],[-.16,.1,.106],[-.31,.108,.125]],{n:15}),k)}:0,farm:tay?(b,m,s)=>{const k=typeof tay==='function'?tay(s):c;b.add(loft([[.05,.105,.12],[-.08,.112,.15,.15,-.01],[-.17,.118,.18,.18,-.02],[-.171,.09,.15,.15,-.02]],{n:16,e:2.4}),k,0,0,0,1,1,1,0,0,0,lot||k);if(vien)b.add(loft([[-.145,.119,.173,.173,-.018],[-.173,.121,.183,.183,-.02]],{n:16,e:2.4}),vien)}:0});
/* Kimono thân: vạt chéo, đai */
const kimono=(c,{co:c2='#ffffff',dai:cd='#2a2a30',da=0,tay=1,l=0,cao=.07}={})=>({top:c,sleeve:tay?c:undefined,fore:tay?'da':undefined,body:(t,R,r)=>{t.add(loft(grow(cut(R,0,.51),.016),{n:24}),c);t.add(U.cone,da?r.skin:c2,0,.515,.09,.05,.17+da*.12,.03,.1,0,PI);for(const s of[-1,1])t.add(U.pil,c2,s*.045,.43,.114,.014,.11,.012,-.2,0,s*-.42);t.add(U.pil,c2,.012,.28,.124,.014,.14,.008,-.03,0,.5);obi(t,R,-.02,cao,cd,.024);if(l)t.hem.add(loft([[.03,.15,.12,.135],[-l*.5,.165,.14,.16],[-l,.17,.15,.17]],{n:22}),c)},uarm:tay?b=>b.add(loft([[.062,.05,.056],[0,.082,.086],[-.15,.094,.1],[-.31,.104,.118]],{n:15}),c):0,farm:tay?b=>b.add(loft([[.05,.1,.115],[-.08,.112,.145,.145,-.01],[-.16,.118,.17,.17,-.02],[-.161,.09,.14,.14,-.02]],{n:16,e:2.4}),c):0});
/* Quần: thun thường, suông, hakama, túm gối quấn xà cạp, đùi */
const quan=(c,w=.012)=>({pants:c,shin:c,uleg:(b,m)=>b.add(lU(Math.min(.6,m),w),c),lleg:(b,m)=>b.add(ongF(w),c),body:(t,R)=>t.add(loft(grow(cut(R,-.13,.02),w*.6),{n:22}),c)});
const suong=c=>({pants:c,shin:c,uleg:b=>b.add(flareU(.92),c),lleg:b=>b.add(flareL(.88,-.39),c)});
const hakama=c=>({pants:c,shin:'da',uleg:b=>b.add(flareU(1.1),c),lleg:b=>b.add(flareL(1.12,-.34),c)});
const tum=(c,xa,k=1)=>({pants:c,shin:xa||c,uleg:b=>b.add(phU(k),c),lleg:(b,m)=>{b.add(phL(k,-.2),c);if(xa){b.add(loft([[-.12,.064,.07],[-.4,.046,.05]],{n:14}),xa);for(let i=0;i<4;i++)strap(b,C.toi(xa,.82),-.19-i*.055,.061-i*.004)}}});
const phong=(c,k=1.1,b0=-.33)=>({pants:c,shin:c,uleg:b=>b.add(phU(k),c),lleg:b=>b.add(phL(k,b0),c)});
const dui=(c,l=.3)=>({pants:'da',shin:'da',body:(t,R)=>t.add(loft(grow(cut(R,-.13,.02),.008),{n:22}),c),uleg:b=>b.add(loft([[.06,.095,.118],[-.04,.11,.134],[-.13,.114,.132],[-l,.116,.124],[-l-.005,.095,.1]],{n:15}),c)});
/* Váy: l dài, r xòe, nep số nếp gấp đậm nhạt */
const vay=(c,{l=.24,r=.25,nep=0,vien,quan:q}={})=>({pants:q||'da',shin:'da',body:(t,R)=>{t.add(loft(grow(cut(R,-.13,.02),.006),{n:22}),C.toi(c,.8));t.hem.add(loft([[.05,.13,.105,.112],[-.05,.165,.135,.158],[-l,r,r*.84,r*.94]],{n:28}),c,0,0,0,1,1,1,0,0,0,C.toi(c,.7));if(vien)t.hem.add(loft([[-l+.045,r*.975,r*.82,r*.92],[-l-.003,r*1.012,r*.852,r*.952]],{n:28}),vien);for(let i=0;i<nep;i++){const a=i/nep*6.283;t.hem.add(U.box,C.toi(c,.74),(r+.13)*.5*sin(a),-l*.95,(r*.84+.105)*.5*cos(a),.006,l*.9,.01,0,a,0)}}});
/* Giày, tất, ủng */
const giay=(c,de='#2a2226',k=1)=>({foot:b=>shoe(b,c,de,k)}),chan=()=>({foot:b=>bare(b,b.daMau)});
const ung=(c,y=-.1,de='#1a1a1e',w=.016)=>({lleg:(b,m,s,r)=>{const e=r&&!r.fem?Math.min(.012,m*.012):0,v=w+e;b.add(loft([[y+.03,.066+v,.074+v],[y,.074+v,.084+v],[y-.05,.07+v,.08+v],[-.42,.056+v,.062+v]],{n:15}),c)},foot:b=>shoe(b,c,de)});
const tat=(c,y=-.1,w=0,soc)=>({lleg:b=>{b.add(loft([[y,.06+w,.066+w],[y-.03,.064+w,.072+w],[-.3,.05+w,.054+w],[-.42,.044+w,.048+w]],{n:14}),c);if(soc)for(let i=0;i<5;i++)strap(b,soc,y-.05-i*.06,.066+w-i*.005)}});
const dep=(c='#d9b98a',quai='#2a2226')=>({foot:(b,s)=>{const t=b.daMau||'#f0cfb4';bare(b,t);b.add(loft([[-.1,.05,.17,.07,.01],[-.08,.05,.17,.07,.01]],{n:14}),c);for(const q of[-1,1])b.add(U.pil,quai,q*.02,-.04,.085,.012,.012,.08,.18,q*.35)}});
const gang=(c,y=-.17)=>({hand:c,handc:c,farm:b=>b.add(loft([[y,.05,.05],[-.262,.042,.04]],{n:14}),c)});
const dai_=(c,khoa,y=0,h=.04,k=.022)=>({body:(t,R)=>{obi(t,R,y,h,c,k);if(khoa)t.add(U.pil,khoa,0,y+h/2,.118+k,.03,.022,.01)}});
const bang=(c,y0=-.05,y1=-.25,o='farm')=>({[o]:b=>{for(let i=0;i<5;i++)b.add(loft([[y0+(y1-y0)*i/5,.054-i*.004,.054-i*.004],[y0+(y1-y0)*(i+.86)/5,.053-i*.004,.053-i*.004]],{n:12}),i%2?C.toi(c,.88):c)}});
const choang=(c,{l=.9,r=.34,trong,mo=1.35,co:cc,y=.5}={})=>({body:t=>{t.cape.add(loft([[.05,.14,.05,.125],[-.06,.215,.0,.16,-.02],[-l*.5,.9*r,-.02,.8*r,-.04],[-l,r,-.03,r*.95,-.05]],{n:22,open:mo}),c,0,y,-.02,1,1,1,0,0,0,trong||c);if(cc)t.add(lathe([[.09,0],[.14,.03],[.15,.09],[.135,.095]],.5,PI*2-1,20),cc,0,y-.005,-.005,1.08,1,1)}});
/* Hình xăm, sẹo, họa tiết trên người: các vạch mảnh [x,y,z,sx,sy,rz] đối xứng */
const vach=(c,L,o='body')=>({[o]:(t,R,s)=>{const S=o==='body'?[-1,1]:[1];for(const q of S)for(const[x,y,z,a,b2,r=0,ry=0]of L)t.add(U.mid,c,q*x,y,z,a,b2,.006,0,q*ry,q*r)}});
/* Đồng phục đội diệt quỷ */
const dietquy=(c='#2c2a35',{xa='#e9e6e0',dai:d='#efece4',k=1.02,tay=1}={})=>[dongphuc(c,{cao:.03,nut:'#d9b04e',l:.1}),tum(c,xa,k),dai_(d,'#d9d6cc',0,.045,.026),dep('#d9b98a','#c23a2a')];
/* Giáp Lực lượng Phòng vệ: đồ bó đen, vai trắng, tấm lót xanh rêu */
const giap=(x='#5a6048')=>({top:'#1d2024',sleeve:'#1d2024',fore:'#24282c',pants:'#1d2024',shin:'#24282c',hand:'#1a1c20',handc:'#1a1c20',body:(t,R)=>{t.add(loft(grow(cut(R,.26,.48),.02),{n:24}),x);t.add(loft(grow(cut(R,-.13,.0),.013),{n:24}),'#1d2024');t.add(U.box,'#16181b',0,.02,.126,.05,.46,.012,-.02);t.add(U.box,'#c9ccc8',0,.02,.133,.008,.46,.006,-.02);t.add(loft([[.5,.1,.082,.09],[.56,.074,.074,.076],[.6,.074,.074,.076]],{n:18}),'#15171a');obi(t,R,-.01,.05,'#2c3034',.02);for(const s of[-1,1]){t.add(U.pil,'#e9ebe6',s*.115,.475,.035,.07,.022,.085,.14,s*.1,s*-.4);t.add(U.pil,'#e9ebe6',s*.1,.41,.105,.05,.032,.016,-.2,s*.5,s*-.3);t.add(U.pil,'#15171a',s*.09,.14,.108,.03,.07,.014,0,s*.4,s*.1);t.add(U.pil,'#32373a',s*.13,-.03,.07,.04,.06,.03,0,s*.7)}},uarm:(b,m,s)=>{b.add(loft([[.075,.05,.06],[.02,.09,.094],[-.05,.092,.094],[-.07,.078,.08]],{n:15}),'#e9ebe6');b.add(loft([[-.1,.066,.07],[-.24,.06,.062]],{n:14}),x)},farm:b=>{b.add(loft([[0,.06,.06],[-.1,.062,.06],[-.18,.052,.05]],{n:14}),'#e4e6e2');for(const y of[-.05,-.11])strap(b,'#8a8f90',y,.063);b.add(loft([[-.18,.05,.048],[-.262,.044,.042]],{n:14}),'#1a1c20')},uleg:(b,m,s,r)=>{b.add(lU(r.fem?0:m,.013),'#1d2024');b.add(U.pil,x,s*.07,-.17,.03,.03,.2,.09)},lleg:(b,m,s,r)=>{const w=r.fem?0:m*.013;b.add(loft([[.05,.074+w,.08+w],[-.05,.076+w,.084+w],[-.09,.068+w,.076+w]],{n:14}),'#e4e6e2');b.add(loft([[-.16,.068+w,.078+w],[-.3,.06+w,.066+w],[-.42,.054+w,.06+w]],{n:14}),'#e4e6e2');for(const y of[-.2,-.28,-.35])strap(b,'#8a8f90',y,.07+w)},foot:b=>shoe(b,'#1a1c20','#3a3e40')});
/* Dây đai bộ cơ động ba chiều và hộp kiếm hai hông */
const codong=(c='#5a3c2a')=>({body:(t,R)=>{for(const s of[-1,1]){t.add(U.box,c,s*.075,.05,.121,.022,.44,.01,-.03,0,s*.03);t.add(U.pil,c,s*.105,.46,.08,.03,.05,.012,-.5,s*.4,0);t.hem.add(U.box,'#8a8f96',s*.24,-.21,-.03,.06,.1,.42,.35,0,0);t.hem.add(U.box,'#b9bec4',s*.272,-.195,-.03,.008,.07,.36,.35,0,0);t.hem.add(U.cyl,'#9aa0a6',s*.17,-.02,-.17,.04,.16,.04,PI/2)}t.add(U.box,c,0,.35,.124,.2,.02,.01,-.02);obi(t,R,.0,.036,c,.02);t.add(U.pil,'#c9b27a',0,.018,.146,.026,.022,.008)},uleg:b=>{for(const y of[-.12,-.22,-.32])strap(b,c,y,.102-(-y-.12)*.09)}});
/* Áo đấu bóng chuyền: c thân, c2 sườn và cổ, so số áo */
const SO_={0:[1,1,1,0,1,1,1],1:[0,0,1,0,0,1,0],2:[1,0,1,1,1,0,1],3:[1,0,1,1,0,1,1],4:[0,1,1,1,0,1,0],5:[1,1,0,1,0,1,1],6:[1,1,0,1,1,1,1],7:[1,0,1,0,0,1,0],8:[1,1,1,1,1,1,1],9:[1,1,1,1,0,1,1]};
const soao=(t,n,c,z,k=1,y=.27,q=1)=>{const w=.03*k,h=.045*k;[...String(n)].forEach((d,i,a)=>{const x=(i-(a.length-1)/2)*.085*k*q;SO_[d].forEach((o,j)=>{if(!o)return;const[X,Y,W,H]=[[0,h*2,w,0],[-w,h,0,h],[w,h,0,h],[0,0,w,0],[-w,-h,0,h],[w,-h,0,h],[0,-h*2,w,0]][j];t.add(U.box,c,x+X*q,y+Y-((H||.004)+.008*k)/2,z,(W||.004)*2+.008*k,(H||.004)+.008*k,.008)})})};
const bongchuyen=(c,c2,n,{so='#ffffff',dui:d=c,vai}={})=>[{...ao(c,{tay:1,k:.018,rong:.012}),sleeve:vai||c},{body:(t,R)=>{for(const s of[-1,1]){t.add(loft([[.0,.03,.075],[.2,.028,.07],[.42,.03,.06]],{n:12}),c2,s*.128,0,.0);t.add(U.pil,c2,s*.042,.505,.095,.014,.05,.012,-.35,0,s*-.65)}soao(t,n,so,.134,.72,.3);soao(t,n,so,-.128,1.15,.3,-1)}},dui(d,.27),{uleg:(b,m,s)=>b.add(U.pil,c2,s*.105,-.1,0,.014,.15,.045),lleg:b=>{b.add(loft([[.06,.07,.078],[0,.076,.086],[-.09,.068,.076]],{n:14}),'#1c1c22');b.add(loft([[-.3,.05,.056],[-.42,.046,.05]],{n:14}),'#f4f4f4')}},giay('#f4f4f4',c2)];
HINH.forEach(f=>f({...C,P,N,MAT,gai,mai,ria,gay,dai,duoi,bim,bob,tai,kinh,ao,xan,co,cavat,no,vest,dongphuc,khoac,haori,kimono,quan,suong,hakama,tum,phong,dui,vay,giay,chan,ung,tat,dep,gang,dai_,bang,choang,vach,dietquy,giap,codong,bongchuyen,soao,HX,HY,HZ,PI,sin,cos}));return N};
