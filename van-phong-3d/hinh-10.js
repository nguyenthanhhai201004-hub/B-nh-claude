/* Đợt 6: Evangelion. Bộ đồ phi công làm kiểu áo giáp rộng, kín */
HINH.push(X=>{const{T,U,lathe,loft,cut,grow,el,P,gai,mai,ria,gay,dai,duoi,ao,quan,gang,ung,PI,sin,cos,toi}=X;
const phiCong=(c,c2,c3,so)=>[ao(c,{k:.024}),quan(c,.018),{body:(t,R)=>{t.add(loft(grow(cut(R,.14,.48),.05),{n:24}),c2);t.add(loft(grow(cut(R,.13,.155),.056),{n:24}),c3);t.add(U.pil,c3,0,.33,.176,.05,.05,.012);t.add(U.mid,'#8af0c8',0,.33,.19,.022,.022,.008);t.add(U.pil,'#f4f4f4',-.1,.4,.158,.034,.022,.01);for(let i=0;i<so;i++)t.add(U.box,'#23222a',-.1+(i-(so-1)/2)*.016,.388,.168,.007,.026,.004);
 t.add(lathe([[.1,0],[.122,.03],[.118,.085],[.098,.09]],0,6.284,22),c3,0,.49,.004,1.08,1,1);
 for(const s of[-1,1]){t.add(U.mid,c2,s*.225,.475,0,.095,.06,.105,0,0,s*-.3);t.add(U.mid,c3,s*.25,.5,0,.05,.034,.06,0,0,s*-.3)}
 t.add(U.pil,c2,0,.32,-.17,.1,.13,.035);t.add(U.cyl,c3,0,.2,-.2,.03,.24,.03);
 t.hem.add(loft([[.05,.166,.136,.15],[-.02,.18,.148,.162],[-.13,.198,.164,.178]],{n:24}),c2);t.hem.add(loft([[-.115,.2,.166,.18],[-.14,.2,.166,.18]],{n:24}),c3)}},
 {uarm:b=>b.add(loft([[-.1,.085,.088],[-.19,.082,.086]],{n:14}),c3),farm:b=>b.add(loft([[.0,.07,.074],[-.13,.074,.076],[-.2,.066,.066]],{n:14}),c2),lleg:b=>{b.add(loft([[.05,.09,.094],[-.04,.094,.098],[-.09,.086,.09]],{n:16}),c2);b.add(U.mid,c3,0,0,.085,.04,.045,.02)}},gang(c3,-.14),ung(c2,-.14,c3)];
P('x-shinji',{h:1.57,hr:6.7,skin:'#f6d8c0',hc:'#3a2a26',hc2:'#6a4c40',iris:'#3a5a9a',f:{h:42,sm:2,ba:2},toc:q=>{q.cap(1.05,1.7,-.58);gai(q,{n:22,L:.05,w:.07,up:0});mai(q,{n:8,e:.07,w:.056,so:.025,lech:.03});ria(q,.08,.045);gay(q,.07)},do:phiCong('#2f62c0','#f2f2f4','#23315a',2),t:'Phi công Eva-01: sợ nhưng vẫn bước lên'});
P('x-rei',{h:1.54,hr:6.7,mat:'nu',skin:'#fbf0ea',hc:'#8ac0e8',hc2:'#c8e8fa',may:'#7aa8cc',iris:'#d8344a',f:{h:46,sm:0,ba:1,blush:0},toc:q=>{q.cap(1.05,1.74,-.55);gai(q,{n:20,L:.06,w:.07,up:0});mai(q,{n:9,e:.06,w:.054,so:.03});ria(q,.16,.055,1.05);gay(q,.1)},do:phiCong('#f0f0f4','#dfe4ee','#3a3f52',1),body:(t)=>{for(const s of[-1,1])t.add(U.pil,'#4ab88a',s*.09,.24,.166,.02,.03,.01)},t:'Phi công Eva-00: ít nói, hay nhìn ra cửa sổ'});
P('x-asuka',{h:1.57,hr:6.7,mat:'nu',skin:'#fbe2d0',hc:'#e0682a',hc2:'#ffa45a',iris:'#3a7ad8',f:{h:47,sm:9,ba:8},toc:(q,h)=>{q.cap(1.05,1.74,-.55);mai(q,{n:8,e:.07,w:.056,so:.03});ria(q,.22,.055,1.06);dai(q,.72,{n:13,w:.09});for(const s of[-1,1]){h.add(U.cone,'#d8283a',s*.17,.2,.02,.05,.13,.06,-.2,0,-s*.6);h.add(U.mid,'#ff7a6a',s*.17,.21,.045,.022,.03,.022)}},do:phiCong('#c8242f','#e8383a','#2a2226',2),t:'Phi công Eva-02: lúc nào cũng muốn đứng nhất'});
P('x-toji-suzuhara',{h:1.66,hr:6.9,m:.3,skin:'#e8bc96',hc:'#231f22',hc2:'#4a4248',iris:'#4a3a2a',f:{h:32,sm:5,ba:11},toc:q=>{q.cap(1.04,1.5,-.62);gai(q,{n:26,L:.06,w:.066,up:.05});ria(q,.05,.04)},do:phiCong('#23304e','#33466e','#17161e',3),t:'Phi công Eva-03: nóng tính mà tốt bụng'});
});
/* Dạng Titan của Eren (theo ảnh người dùng gửi): chỉ hiện khi tung tuyệt chiêu, không nằm trong danh sách chọn */
HINH.push(X=>{const{T,U,loft,cut,grow,el,P,gai,dai,quan,PI,sin,cos,toi}=X;const da='#e2b483',ra='#a06f48',ra2='#7d5236';
P('x-eren-titan',{h:1.84,hr:8.3,m:1.65,wk:1.02,mat:'sac',skin:da,hc:'#2c211d',hc2:'#5a443a',may:'#2c211d',iris:'#5af0b0',f:{h:23,sm:-10,ba:20,mw:30,bw:11},hd:{w:.94,ln:1.08},
 toc:(q,h)=>{q.cap(1.06,1.7,-.52);gai(q,{n:26,L:.09,w:.08,up:-.02,lui:.02});dai(q,.34,{n:15,w:.1,xoe:.36,cung:3.5,song:1.2});
  for(const[x,ex,ey,ez,w]of[[-.13,-.235,-.16,.2,.075],[-.08,-.15,-.05,.262,.06],[-.02,-.055,-.03,.28,.052],[.05,.085,-.1,.275,.06],[.1,.17,-.2,.235,.07],[.15,.25,-.22,.15,.075]])q.L([x,.23,.1],[x*1.9,.2,.27],[ex,ey,ez],w,{flat:.6});
  /* tai nhọn */for(const s of[-1,1])h.add(U.cone,da,s*.24,-.02,-.01,.04,.24,.03,-.35,0,-s*1.05);
  /* hàm răng lộ, không có môi */h.add(U.mid,'#3a1c1a',0,-.135,.182,.092,.042,.05);for(let i=0;i<9;i++){const u=(i-4)/4,z=.236-Math.abs(u)*.03;h.add(U.pil,'#f2ead6',u*.074,-.121,z,.0088,.014,.008,0,u*.5);h.add(U.pil,'#e6dcc4',u*.07,-.15,z-.004,.0084,.013,.008,0,u*.5)}
  for(const s of[-1,1]){h.add(U.pil,ra,s*.1,-.1,.196,.008,.05,.01,-.2,s*.5,s*.5);h.add(U.mid,ra,s*.12,-.06,.196,.03,.012,.012,0,0,s*.5)}},
 do:[{top:'da',sleeve:'da',fore:'da',body:(t,R)=>{const m=(x,y,z,a,b,c,r=0)=>{for(const s of[-1,1]){t.add(U.mid,ra2,s*x,y-.006,z-.008,a+.009,b+.009,c,0,0,s*r);t.add(U.mid,da,s*x,y,z,a,b,c,0,0,s*r)}};
  /* cơ ngực, cơ bụng, sườn: mảng da nổi trên nền rãnh sẫm */for(const s of[-1,1])t.add(U.mid,ra2,s*.09,.368,.108,.104,.058,.064,0,0,s*.14);m(.09,.388,.116,.092,.05,.064,.12);m(.082,.325,.106,.08,.03,.05,.2);for(let i=0;i<4;i++)m(.036,.262-i*.056,.128-i*.004,.031,.024,.028,.05);for(let i=0;i<4;i++)m(.105,.268-i*.05,.09-i*.002,.03,.02,.034,.5);m(.19,.47,.02,.08,.045,.075,-.35);
  for(const s of[-1,1]){t.add(U.pil,ra,s*.05,.5,.085,.05,.007,.012,0,s*.3,s*.22)}t.add(U.pil,ra2,0,.32,.142,.005,.14,.01)}},
  {uarm:(b,m,s)=>{b.add(U.mid,ra2,0,-.02,.012,.094,.108,.098);b.add(U.mid,da,0,-.016,.018,.092,.1,.094);b.add(U.mid,ra2,0,-.17,.05,.05,.086,.05);b.add(U.mid,da,0,-.168,.056,.048,.078,.048)},farm:b=>{b.add(U.mid,ra2,.02,-.08,.034,.054,.09,.05);b.add(U.mid,da,.02,-.078,.04,.05,.082,.048)}},
  quan('#8a5f42',.012),{lleg:b=>{b.add(U.mid,'#9a6c4a',0,-.12,-.03,.075,.12,.07)}},X.chan()],t:'Titan Tiến Công'});
});
