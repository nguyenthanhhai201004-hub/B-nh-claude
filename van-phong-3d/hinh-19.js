/* Phong Diên, người thả diều: nhân vật gốc, dựng theo bản vẽ mẫu 2 người dùng chọn ngày 25/12/2026 */
HINH.push(X=>{const{T,U,lock,lathe,loft,cut,grow,el,obi,strap,vet,P,ria,gay,ao,quan,ung,dai_,PI,sin,cos}=X;
const S=(b,c,p,q,r,w,o={flat:.7})=>b.add(lock(p,q,r,w,c,o),'#fff'),net=u=>.011*Math.pow(sin(PI*Math.min(1,u*.9+.08)),.7);
const A='#7c2238',A2='#a8405a',A3='#561426',L='#f3e8d4',B='#c8ced8',Q='#43464f';
P('k-phong-dien',{h:1.84,hr:7.2,m:.3,mat:'sac',skin:'#efc6a2',hc:'#17505c',hc2:'#3a9aa4',may:'#123c46',iris:'#3fc27a',hd:{ln:1.05},f:{h:29,sm:10,ba:9,bt:9},
 after:[g=>{g.fillStyle='rgba(176,96,66,.55)';for(const[x,y]of[[150,318],[168,330],[186,316],[326,316],[344,330],[362,318]]){g.beginPath();g.arc(x,y,4,0,7);g.fill()}}],
 toc:(q,h)=>{q.cap(1.04,1.62,-.58);
  /* tóc ngắn nhiều lớp, mái hất sang phải */for(let i=0;i<9;i++){const u=i/8;q.L([-.1+u*.06,.26,.07],[-.06+u*.24,.36-u*.06,.23-u*.06],[-.06+u*.32,.13-u*.07+(i%2)*.025,.275-u*.13],.055,{flat:.55})}
  for(let i=0;i<4;i++)q.L([-.1,.26,.04],[-.2-i*.02,.27-i*.03,.16-i*.05],[-.235-i*.01,.08-i*.03,.15-i*.06],.05,{flat:.5});
  for(let i=0;i<9;i++){const u=i/8*2-1;q.L([u*.08,.27,.02],[u*.24,.33-u*u*.05,-.12],[u*.25,.06+(i%2)*.03,-.25+u*u*.1],.07,{flat:.45,bulge:.4})}
  gay(q,.04,9,.07);ria(q,.03,.04);
  /* bím nhỏ cạnh tai, chuỗi hạt bạc */for(let i=0;i<5;i++){const y=.0-i*.075,e=i%2?.014:-.014;q.L([-.235+e,y,.1],[-.27-e,y-.04,.115],[-.24+e,y-.095,.105],.026,{flat:.9,bulge:.6})}h.add(U.mid,B,-.245,-.37,.105,.022,.018,.022);h.add(U.mid,'#3fc27a',-.245,-.4,.105,.016,.02,.016)},
 do:[ao('#a9adb6',{k:.008,tay:0}),quan(Q,.004),ung(A,-.22,'#2a1418',.004),dai_('#2c2a30',B,-.03,.035,.02)],top:'#a9adb6',sleeve:A,fore:A,
 body:(t,R)=>{/* áo khoác lửng, khóa kéo lệch, ve lót kem */t.add(loft(grow(cut(R,.1,.505),.03),{n:26,open:.52}),A);t.add(loft(grow(cut(R,.085,.125),.036),{n:26,open:.5}),A3);
  t.add(lathe([[.082,0],[.125,.02],[.14,.05],[.12,.066]],.62,PI*2-1.24,22),L,0,.52,-.005,1.04,1.1,1);
  for(const s of[-1,1]){vet(t,R,[[s*.06,.53],[s*.1,.46],[s*.075,.37]],u=>.01+.034*sin(PI*Math.min(1,u*.8+.12)),L,{k:.038,day:.008});vet(t,R,[[s*.125,.24],[s*.095,.2]],.006,B,{k:.036,det:1})}
  vet(t,R,[[-.066,.4],[-.05,.26],[-.058,.1]],.006,B,{k:.04,day:.005});
  for(const[p,c]of[[[[.13,.4],[.105,.33],[.115,.25]],A2],[[[-.14,.38],[-.115,.3]],A2],[[[.14,.2],[.11,.15]],A3]])vet(t,R,p,net,c,{k:.034,det:1});
  /* dây đeo chéo giữ cuộn dây diều sau lưng */vet(t,R,[[-.12,.5],[0,.3],[.12,.08]],.009,'#2c2a30',{k:.034,day:.005});t.add(U.cyl,'#c89a5a',-.07,.3,-.17,.075,.05,.075,PI/2);t.add(U.cyl,'#3fc27a',-.07,.3,-.175,.055,.06,.055,PI/2)},
 uarm:(b,m,s)=>{b.add(loft([[.062,.03,.036],[.04,.062,.068],[0,.074,.078],[-.12,.066,.07],[-.3,.06,.064]],{n:15}),A);for(const[y,r]of[[-.1,.4],[-.19,-.5]])b.add(U.mid,A2,s*.02,y,.073,.009,.045,.005,0,0,r)},
 farm:(b,m,s)=>{b.add(loft([[.04,.06,.064],[-.08,.058,.06],[-.22,.05,.052]],{n:14}),A);b.add(loft([[-.205,.057,.059],[-.24,.057,.059]],{n:14}),L);b.add(U.mid,A2,s*.015,-.1,.058,.008,.042,.005,0,0,-.4)},
 uleg:(b,m,s)=>{for(const[y,r]of[[-.12,.5],[-.3,-.4]])b.add(U.mid,'#656975',s*.02,y,.088+y*.04,.007,.04,.005,0,0,r);if(s<0){strap(b,'#2c2a30',-.18,.094,.02);b.add(U.pil,'#2c2a30',-.09,-.24,.02,.022,.05,.045)}},
 lleg:b=>{for(let i=0;i<4;i++)b.add(U.box,L,0,-.25-i*.045,.078,.05,.007,.006)},t:'Người thả diều: gió đổi hướng nào cũng nghe thấy'})});
