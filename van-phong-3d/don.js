/* Bộ đòn đánh: thế thủ, chuỗi đấm đá, kiểu né và tính cách đánh riêng của từng nhân vật.
   Mỗi đòn có dáng lấy đà S và dáng trúng H; bản đảo tay chân có dấu "-" phía trước tên.
   Mỗi đòn đi đủ ba pha: lấy đà, ra đòn, thu về thế thủ. Lực đi từ chân, hông, vai rồi mới tới tay; thu xong mới có đòn kế tiếp. */
const DON=C=>{const{HS,ik,mix,sm}=C,sin=Math.sin,cos=Math.cos,PI=Math.PI,cl=v=>Math.max(0,Math.min(1,v));
/* t: thời lượng, h: lúc trúng, dm: sức, d: tầm với, day: đẩy lùi, nay: hất tung, buoc: bước vào, k: loại tiếng và vệt */
const K={
 jab:{t:.44,h:.14,dm:3,day:.9,k:'dam',S:{La:-.95,Le:-2.25,Ra:-.95,Re:-2.2,tw:.1,hong:.05,dh:-.03,hx:.12},H:{La:-1.56,Le:-.1,Lz:-.02,tw:-.5,hong:-.18,l:.14,dh:-.05,Ra:-.98,Re:-2.2,Rz:-.12,hx:.12,fL:[.24,0],fR:[-.16,0]}},
 thang:{t:.56,h:.2,dm:4.2,day:1.5,k:'dam',S:{Ra:-.6,Re:-2.25,La:-1,Le:-2.2,tw:-.5,hong:-.3,dh:-.06,hx:.12,fL:[.18,0],fR:[-.18,0]},H:{Ra:-1.58,Re:-.1,Rz:.02,tw:.85,hong:.5,l:.24,dh:-.07,La:-1,Le:-2.2,Lz:.12,hx:.12,fL:[.24,0],fR:[-.24,.03]}},
 moc:{t:.6,h:.23,dm:4.6,day:1.8,k:'dam',S:{Ra:-.85,Re:-1.75,Rz:.95,La:-1,Le:-2.2,tw:-.8,hong:-.4,dh:-.08,l:.1,hx:.1},H:{Ra:-1.5,Re:-1.57,Rz:-.1,tw:1.15,hong:.6,r:-.08,l:.12,dh:-.05,La:-1,Le:-2.2,Lz:.12,hx:.1,fL:[.2,0],fR:[-.2,.03]}},
 mocduoi:{t:.66,h:.27,dm:7,day:3.2,nay:.95,k:'dam',nhay:.12,S:{Ra:.25,Re:-1.75,Rz:.1,La:-1,Le:-2.2,dh:-.2,l:.3,tw:-.6,hong:-.35,r:-.08,hx:.05},H:{Ra:-1.75,Re:-1.5,Rz:-.12,l:-.12,dh:.02,tw:.7,hong:.45,La:-1,Le:-2.2,Lz:.12,hx:-.1,fL:[.16,0],fR:[-.18,.04]}},
 cui:{t:.54,h:.2,dm:4.6,day:1.3,k:'dam',d:.78,S:{Ra:-1,Re:-2.4,Rz:.85,La:-1,Le:-2.2,tw:-.8,hong:-.35,dh:-.05},H:{Ra:-1.75,Re:-2.55,Rz:-.35,tw:1.05,hong:.5,l:.18,dh:-.06,La:-.95,Le:-2.2,Lz:.12,fL:[.22,0],fR:[-.2,0]}},
 bua:{t:.52,h:.25,dm:7.2,day:3,k:'dam',nhay:.34,S:{La:-3,Ra:-3,Le:-.7,Re:-.7,Lz:.25,Rz:-.25,l:-.32},H:{La:-.85,Ra:-.85,Le:-.1,Re:-.1,Lz:.3,Rz:-.3,l:.55,dh:-.14}},
 chuong:{t:.46,h:.2,dm:6.6,day:6.5,k:'dam',S:{La:-.6,Ra:-.6,Le:-2.3,Re:-2.3,l:-.14,dh:-.08},H:{La:-1.52,Ra:-1.52,Le:-.03,Re:-.03,Lz:.14,Rz:-.14,l:.32,fL:[.24,0],fR:[-.24,0]}},
 xoaydam:{t:.5,h:.28,dm:6.4,day:4.4,k:'dam',xo:[5.6,6.283],S:{Ra:-1.1,Re:-1.9,Rz:-.3,tw:.4},H:{Ra:-1.52,Re:-.08,Rz:.75,tw:-.35,l:.08}},
 vuot:{t:.34,h:.14,dm:4.2,day:1.2,k:'vuot',S:{Ra:-2.8,Re:-.6,Rz:.75,tw:-.55,l:-.08},H:{Ra:-.75,Re:-.2,Rz:-.6,tw:.65,l:.34,dh:-.06}},
 tat:{t:.32,h:.13,dm:3.6,day:1.5,k:'dam',S:{Ra:-1.4,Re:-.35,Rz:1.35,tw:-.6},H:{Ra:-1.5,Re:-.15,Rz:-.6,tw:.75}},
 vai:{t:.44,h:.18,dm:5.4,day:4.2,k:'dam',d:.72,buoc:.5,S:{dh:-.12,tw:.3,l:.1,La:-.4,Le:-1.8},H:{tw:1.05,l:.46,dh:-.1,La:-.35,Le:-1.9,Ra:-.5,Re:-1.8,fL:[.26,0],fR:[-.24,0]}},
 hong:{t:.42,h:.18,dm:4.4,day:3.6,k:'dam',d:.72,buoc:.3,xo:[-1.4,0],S:{dh:-.08,lan:.12,La:-2,Ra:-2,Le:-1.2,Re:-1.2},H:{dh:-.04,lan:-.3,xR:.2,La:-2.5,Ra:-2.5,Le:-1.6,Re:-1.6,hy:1}},
 dap:{t:.44,h:.2,dm:4.8,day:1.4,k:'da',c:.12,S:{Rt:-1.9,Rk:1.9,l:-.12},H:{Rt:-.75,Rk:.35,l:.3,dh:-.1,La:-.3,Ra:.4}},
 datruoc:{t:.4,h:.17,dm:5,day:3,k:'da',d:1.05,c:.62,S:{Rt:-1.65,Rk:2.1,l:-.05},H:{Rt:-1.62,Rk:.04,l:-.36,La:-.9,Ra:.35,dh:.01}},
 dangang:{t:.46,h:.2,dm:6,day:4.4,k:'da',d:1.1,c:.66,xo:[-1.3,0],S:{Rt:-1.4,Rk:2.1,xR:.35,hy:.9},H:{Rt:-.12,Rk:.03,xR:1.42,lan:.42,hy:1.1,tw:.3,La:-.7,Le:-1.6,Ra:-.2}},
 davong:{t:.46,h:.2,dm:6,day:2.8,k:'da',d:1,c:.72,xo:[-1.05,0],S:{Rt:-.7,Rk:1.8,xR:.75,tw:-.5},H:{Rt:-.35,Rk:.1,xR:1.4,lan:.32,tw:.75,hy:.7,La:-1.2,Le:-1.6,Ra:.5}},
 xoayda:{t:.6,h:.33,dm:7.4,day:5.6,nay:.35,k:'da',d:1.05,c:.76,nhay:.3,xo:[5.1,6.283],S:{Rt:-.9,Rk:1.9,tw:.5,La:-1,Ra:-1},H:{Rt:-.15,Rk:.04,xR:1.45,lan:.3,hy:.9,La:-.8,Ra:.4}},
 dacao:{t:.54,h:.28,dm:7.2,day:1.8,k:'da',d:.95,c:.8,S:{Rt:-2.75,Rk:.05,l:-.36,dh:.01,La:-.4,Ra:.3},H:{Rt:-.95,Rk:.04,l:.16,La:-.8,Ra:-.2}},
 dathap:{t:.5,h:.27,dm:5,day:1,nay:.55,k:'da',d:1,c:.1,xo:[5,6.283],S:{dh:-.3,l:.3,Rt:-.6,Rk:1.2},H:{dh:-.34,Rt:-.2,Rk:.04,xR:1.3,l:.35,lan:.18,La:-.6,Ra:.5}},
 goi:{t:.38,h:.16,dm:5,day:1.6,k:'da',d:.75,c:.5,nhay:.12,S:{Rt:.45,Rk:.9,l:.16,La:-1.5,Ra:-1.5,Le:-.8,Re:-.8},H:{Rt:-1.95,Rk:2.3,l:-.14,La:-.6,Ra:-.6,Le:-1.5,Re:-1.5}},
 dabay:{t:.58,h:.27,dm:7.2,day:6,k:'da',d:1.1,c:.66,nhay:.55,buoc:.5,S:{Rt:-1.7,Rk:2.1,Lt:-1,Lk:1.9,l:.1},H:{Rt:-1.62,Rk:.03,Lt:-.9,Lk:2.2,l:-.42,La:-.3,Ra:.5,Lz:-.7,Rz:.5}},
 haichan:{t:.64,h:.28,dm:7.6,day:7,nay:.4,k:'da',d:1.15,c:.6,nhay:.5,buoc:.6,S:{Rt:-1.9,Rk:2.2,Lt:-1.9,Lk:2.2,l:.3},H:{Rt:-.6,Rk:.02,Lt:-.6,Lk:.02,lat:-1,l:.2,La:-2.2,Ra:-2.2}},
 londa:{t:.66,h:.22,dm:7,day:2.4,nay:1,k:'da',d:.95,c:.7,nhay:.7,lon:-6.283,S:{dh:-.2,l:.2,La:.6,Ra:.6},H:{Rt:-1.4,Rk:.05,Lt:-.4,Lk:.7,La:-2.4,Ra:-2.4}},
 truotda:{t:.52,h:.2,dm:5.4,day:1.2,nay:.5,k:'da',d:1.1,c:.12,buoc:.9,S:{dh:-.22,l:.2},H:{dh:-.42,lat:-.55,Rt:-1.05,Rk:.04,Lt:-.9,Lk:1.7,l:.25,La:.7,Ra:-.6}},
 chongda:{t:.62,h:.28,dm:6.8,day:3.6,k:'da',d:1.05,c:.7,nhay:.16,xo:[5.4,6.283],S:{dh:-.25,l:.7,La:-2.6,Ra:-2.6},H:{lat:1.7,l:.2,xR:1.1,xL:-.5,Rt:.1,Rk:.05,Lt:.4,Lk:.4,La:-2.9,Ra:-2.9,Le:-.1,Re:-.1}},
 /* Đòn vũ khí: S lấy đà, H lúc lưỡi chạm, F theo đà. B là góc lưỡi so với thân: 0 dựng đứng, 1.57 chĩa thẳng trước, âm là ngả ra sau */
 k1:{t:.5,h:.19,dm:4.6,day:1.4,k:'chem',ng:.3,buoc:.15,S:{Ra:-1.35,Re:-1.15,Rz:1.05,tw:-.95,B:-.1,l:-.02,dh:-.03,fL:[.08,0],fR:[-.2,0]},H:{Ra:-1.42,Re:-.2,Rz:.1,tw:.1,B:1.55,l:.2,dh:-.07,fL:[.26,0],fR:[-.24,0]},F:{Ra:-1.1,Re:-.55,Rz:-.85,tw:1,B:1.9,l:.24,dh:-.08,fL:[.26,0],fR:[-.24,0]}},
 k2:{t:.5,h:.19,dm:4.6,day:1.4,k:'chem',ng:-.3,buoc:.15,S:{Ra:-1.1,Re:-.9,Rz:-.95,tw:.95,B:.5,l:.12,dh:-.05,fL:[.2,0],fR:[-.16,0]},H:{Ra:-1.45,Re:-.15,Rz:-.05,tw:-.05,B:1.55,l:.2,dh:-.06,fL:[.22,0],fR:[-.2,0]},F:{Ra:-1.5,Re:-.35,Rz:1.15,tw:-.9,B:1.2,l:.1,fL:[.2,0],fR:[-.2,0]}},
 bo:{t:.62,h:.27,dm:7.4,day:3.6,k:'chem',ng:1.2,buoc:.3,S:{Ra:-2.7,Re:-1.05,Rz:-.1,La:-2.6,Le:-1,Lz:.25,B:-1,l:-.2,dh:.01,fL:[.04,.05],fR:[-.18,0]},H:{Ra:-1.4,Re:-.12,Rz:-.12,La:-1.3,Le:-.3,Lz:.3,B:1.5,l:.28,dh:-.1,fL:[.3,0],fR:[-.26,0]},F:{Ra:-.62,Re:-.15,Rz:-.15,La:-.6,Le:-.3,Lz:.3,B:2.35,l:.52,dh:-.17,fL:[.3,0],fR:[-.26,0]}},
 bobay:{t:.74,h:.34,dm:8,day:4.2,nay:.3,k:'chem',ng:1.2,nhay:.62,buoc:.5,S:{Ra:-2.8,Re:-1.1,La:-2.7,Le:-1,Lz:.25,B:-1.2,l:-.28,Rt:-1.1,Rk:1.9,Lt:-.6,Lk:1.5},H:{Ra:-1.35,Re:-.1,La:-1.3,Le:-.25,Lz:.3,B:1.55,l:.35,Rt:-.7,Rk:1,Lt:-.3,Lk:.8},F:{Ra:-.55,Re:-.15,La:-.55,Le:-.3,Lz:.3,B:2.4,l:.58,dh:-.2,Rt:-.75,Rk:1,Lt:.25,Lk:.55}},
 hat:{t:.56,h:.22,dm:6.2,day:1.6,nay:.8,k:'chem',ng:-1.1,buoc:.2,S:{Ra:-.25,Re:-.35,Rz:.35,tw:-.75,B:2.7,dh:-.2,l:.36,fL:[.2,0],fR:[-.18,0]},H:{Ra:-1.4,Re:-.12,Rz:.05,tw:-.05,B:1.6,l:.14,dh:-.06,fL:[.26,0],fR:[-.22,0]},F:{Ra:-2.65,Re:-.2,Rz:-.35,tw:.65,B:.1,l:-.16,dh:.01,hx:-.15,fL:[.2,0],fR:[-.2,.03]}},
 xoc:{t:.52,h:.2,dm:6,day:4,k:'xoc',d:1.3,buoc:.5,S:{Ra:.35,Re:-1.95,Rz:.12,tw:-.95,B:1.5,dh:-.11,l:.06,fL:[.1,0],fR:[-.24,0]},H:{Ra:-1.52,Re:-.04,Rz:-.08,tw:.7,B:1.24,l:.36,dh:-.14,fL:[.38,0],fR:[-.36,0],La:.45,Le:-.4,Lz:-.35},F:{Ra:-1.5,Re:-.1,Rz:-.08,tw:.72,B:1.24,l:.38,dh:-.14,fL:[.38,0],fR:[-.36,0],La:.5,Le:-.4,Lz:-.35}},
 xoaychem:{t:.66,h:.33,dm:6.8,day:4.6,k:'chem',ng:0,xo:[5.6,6.283],S:{Ra:-1.2,Re:-.9,Rz:.95,tw:-.6,B:1,dh:-.1,l:.1},H:{Ra:-1.46,Re:-.08,Rz:.55,tw:.1,B:1.56,La:-.9,Lz:-.7,l:.16,dh:-.13,fL:[.2,0],fR:[-.2,0]},F:{Ra:-1.4,Re:-.25,Rz:-.35,tw:.7,B:1.6,l:.18,dh:-.12,fL:[.22,0],fR:[-.22,0]}},
 rut:{t:.7,h:.38,dm:8,day:3,k:'chem',ng:.05,buoc:.8,S:{Ra:-.55,Re:-1.75,Rz:-.72,La:-.5,Le:-1.35,Lz:.35,tw:1,B:-1.3,dh:-.24,l:.46,fL:[.24,0],fR:[-.26,0]},H:{Ra:-1.48,Re:-.05,Rz:.15,tw:-.15,B:1.55,dh:-.2,l:.26,La:-.2,Le:-.9,fL:[.38,0],fR:[-.34,0]},F:{Ra:-1.45,Re:-.05,Rz:1.35,tw:-.95,B:1.5,dh:-.18,l:.16,La:.2,Le:-.6,fL:[.36,0],fR:[-.32,0]}},
 song:{t:.56,h:.22,dm:6.4,day:2.4,k:'chem',ng:.8,hai:1,buoc:.2,S:{La:-2.35,Ra:-2.35,Le:-.95,Re:-.95,Lz:-.7,Rz:.7,B:-.8,l:-.16},H:{La:-1.42,Ra:-1.42,Le:-.15,Re:-.15,Lz:.05,Rz:-.05,B:1.5,l:.26,dh:-.07,fL:[.26,0],fR:[-.22,0]},F:{La:-.75,Ra:-.75,Le:-.25,Re:-.25,Lz:.6,Rz:-.6,B:2.2,l:.42,dh:-.11,fL:[.26,0],fR:[-.22,0]}},
 /* Quét thấp làm lệch trụ, phá được thế đỡ; đánh chuôi khi áp sát để đẩy lùi */
 quet:{t:.7,h:.29,dm:5,day:1.1,nay:.4,pha:1,k:'chem',ng:.02,thap:1,buoc:.2,S:{Ra:-.75,Re:-.7,Rz:1,tw:-1,hong:-.5,B:1.9,dh:-.2,l:.34,La:-.8,Le:-1.5,fL:[.22,0],fR:[-.24,0]},H:{Ra:-.8,Re:-.1,Rz:.1,tw:.1,hong:.1,B:1.45,dh:-.27,l:.42,La:-.5,Le:-1.2,fL:[.32,0],fR:[-.3,0]},F:{Ra:-.85,Re:-.3,Rz:-.9,tw:1,hong:.5,B:1.6,dh:-.24,l:.36,La:-.3,Le:-.9,fL:[.3,0],fR:[-.28,0]}},
 chuoi:{t:.5,h:.18,dm:3.6,day:4.6,k:'dam',d:.78,chuoi:1,buoc:.2,S:{Ra:-.55,Re:-2.05,Rz:-.2,La:-.6,Le:-2,Lz:.35,tw:-.45,hong:-.25,B:-.5,dh:-.08,l:.06},H:{Ra:-1.35,Re:-.8,Rz:-.3,La:-1.3,Le:-.85,Lz:.4,tw:.35,hong:.3,B:-.35,dh:-.1,l:.34,fL:[.32,0],fR:[-.28,0]}},
 /* Đòn phép và đồ ném, bay xa */
 ban:{t:.36,h:.15,dm:3.8,day:1.3,k:'phep',S:{B:0.2,Ra:-1.2,Re:-1.95,tw:-.4},H:{B:1.5,Ra:-1.55,Re:-.04,tw:.45,l:.12}},
 vay:{t:.36,h:.16,dm:3.8,day:1.3,k:'phep',S:{B:-0.6,Ra:-2.6,Re:-1.3,Rz:.4,tw:-.3},H:{B:1.5,Ra:-1.25,Re:-.05,Rz:-.1,tw:.35,l:.1}},
 nem:{t:.42,h:.2,dm:4.6,day:1.8,k:'phep',cong:1,S:{B:-0.9,Ra:-3,Re:-1.4,l:-.24,tw:-.6,La:-1.2},H:{B:1.7,Ra:-.95,Re:-.05,l:.34,tw:.6,La:.3}},
 haitay:{t:.5,h:.22,dm:6.2,day:4.4,k:'phep',to:1,S:{B:0.4,La:-.7,Ra:-.7,Le:-2.2,Re:-2.2,l:-.12,dh:-.06},H:{B:1.5,La:-1.52,Ra:-1.52,Le:-.04,Re:-.04,l:.24}},
 xoayphep:{t:.58,h:.32,dm:6,day:4,k:'phep',to:1,nhay:.1,xo:[6.283,6.283],S:{B:0,La:-2.7,Ra:-2.7,Le:-.5,Re:-.5},H:{B:1.5,Ra:-1.55,Re:-.04,La:.3,Lz:-.9}},
 cao:{t:.56,h:.28,dm:6.4,day:2,nay:.4,k:'phep',to:1,S:{B:1.2,dh:-.16,l:.28,La:-.3,Ra:-.3,Le:-1.6,Re:-1.6},H:{B:-0.05,La:-2.75,Ra:-2.75,Le:-.1,Re:-.1,Lz:-.3,Rz:.3,l:-.12,hx:-.2}},
 la:{t:.4,h:.17,dm:4.2,day:1.5,k:'phep',S:{B:0.3,Ra:-1.3,Re:-2,Rz:-.7,tw:.7},H:{B:1.5,Ra:-1.5,Re:-.1,Rz:.7,tw:-.5,l:.08}},
 chi:{t:.44,h:.2,dm:4.8,day:1.8,k:'phep',S:{B:-0.3,Ra:-2.3,Re:-1.9,tw:-.35,hx:-.1},H:{B:1.55,Ra:-1.6,Re:0,tw:.3,La:.3,Le:-1.2,l:.06}}};
/* Chừa thời gian cho pha thu về: chân co gối rồi mới đặt xuống, vũ khí kéo về thế thủ. Hông xoay trước vai */
for(const n in K){const x=K[n];if(['jab','thang','moc','mocduoi','cui','quet','chuoi'].includes(n))continue;const[t,h]={dam:[.16,.04],vuot:[.16,.04],da:[.12,.02],chem:[.16,.03],xoc:[.16,.03],phep:[.1,.01]}[x.k];x.t+=t;x.h+=h;if(x.k!=='phep'&&x.k!=='da'&&!x.xo)for(const q of[x.S,x.H,x.F])if(q&&q.tw!==undefined&&q.hong===undefined)q.hong=+(q.tw*.5).toFixed(2)}
/* Vai bên tay đánh đưa ra trước (tay R nằm phía +x nên thân phải xoay về phía âm); nắm đấm thẳng úp lòng bàn tay xuống */
for(const n in K){const x=K[n];if(x.k!=='da')for(const q of[x.S,x.H,x.F])if(q)for(const c of['tw','hong'])if(q[c]!==undefined)q[c]=-q[c]}
K.jab.H.Lq=3;K.thang.H.Rq=-3;K.moc.S.Rq=K.moc.H.Rq=-1.5;K.cui.H.Rq=-1.5;for(const n of['chuong','vuot'])K[n].mo=1;
/* Đòn khi đang ở trên không */
K.kdam={...K.bua,nhay:0,t:.46,h:.18,buoc:.3};K.kkiem={...K.bobay,nhay:0,t:.48,h:.22,buoc:.35};K.kda={...K.dabay,nhay:0,t:.44,h:.17,buoc:.6};
/* Mỗi đòn đánh vào đâu: đầu, bụng, chân, cằm (hất lên), ngang (quật sang bên), cúi (bổ xuống) */
const VAO={jab:'dau',thang:'dau',moc:'ngang',mocduoi:'cam',cui:'ngang',bua:'cui',chuong:'bung',xoaydam:'ngang',vuot:'ngang',tat:'ngang',vai:'bung',hong:'bung',dap:'chan',datruoc:'bung',dangang:'bung',davong:'ngang',xoayda:'ngang',dacao:'cui',dathap:'chan',goi:'bung',dabay:'dau',haichan:'bung',londa:'cam',truotda:'chan',chongda:'dau',k1:'ngang',k2:'ngang',bo:'cui',bobay:'cui',hat:'cam',xoc:'bung',xoaychem:'ngang',rut:'ngang',song:'cui',quet:'chan',chuoi:'bung',ban:'bung',vay:'dau',nem:'dau',haitay:'bung',xoayphep:'bung',cao:'cam',la:'ngang',chi:'bung',kdam:'cui',kkiem:'cui',kda:'dau'};
for(const n in K)K[n].v=VAO[n];
const DAO={La:'Ra',Ra:'La',Le:'Re',Re:'Le',Lt:'Rt',Rt:'Lt',Lk:'Rk',Rk:'Lk',fL:'fR',fR:'fL',Lz:'-Rz',Rz:'-Lz',xL:'-xR',xR:'-xL',tw:'-tw',hong:'-hong',Lq:'-Rq',Rq:'-Lq',r:'-r',hy:'-hy',hz:'-hz',lan:'-lan'},dao=o=>{const r={};for(const k in o){const m=DAO[k]||k;if(m[0]==='-')r[m.slice(1)]=-o[k];else r[m]=o[k]}return r};
for(const n of Object.keys(K)){const x=K[n];x.n=n;K['-'+n]={...x,n:'-'+n,m:1,S:dao(x.S),H:dao(x.H),F:x.F&&dao(x.F),xo:x.xo&&x.xo.map(v=>-v),ng:-(x.ng||0)}}
/* Đổi bên cả dáng: người đánh tay không đứng chân trái trước, đấm nhứ tay trái, đấm mạnh tay phải */
const guong=p=>{const c={};for(const k in p){const m=DAO[k];if(m){const o=m[0]==='-',n=o?m.slice(1):m;c[n]=o?-(p[k]||0):p[k]}}for(const k of['spin','hong'])if(p[k]!==undefined)c[k]=-p[k];Object.assign(p,c)};
/* ---- Thế thủ ---- */
const TH={
 quyen(p,b){p.dh=-.045;p.La=-1.12+b*.05;p.Le=-1.9;p.Ra=-.92-b*.05;p.Re=-2.15;p.Lz=.12;p.Rz=-.12;p.hx=.1;p.fL=[.17,0];p.fR=[-.16,0]},
 thong(p,b){p.dh=.03;p.La=.04;p.Ra=.04;p.Le=-.12;p.Re=-.12;p.tw=0;p.hy=0;p.l=.03+b*.01;p.fL=[.05,0];p.fR=[-.04,0];p.hz=.06},
 tui(p,b){p.dh=.03;p.La=.28;p.Ra=.28;p.Le=-.85;p.Re=-.85;p.Lz=-.22;p.Rz=.22;p.tw=-.1;p.l=-.05;p.hx=-.08;p.fL=[.06,0];p.fR=[-.05,0]},
 thap(p,b){p.dh=-.11;p.l=.32;p.fL=[.24,0];p.fR=[-.22,0];p.La=-.75;p.Ra=-.4+b*.08;p.Le=-1.15;p.Re=-1.3;p.Lz=-.45;p.Rz=.5;p.hx=-.18},
 hac(p,b){p.dh=-.06;p.fL=[.2,0];p.fR=[-.18,0];p.La=-1.4+b*.04;p.Le=-.45;p.Lz=.1;p.Ra=.15;p.Re=-2;p.tw=-.45;p.hy=.4},
 nhun(p,b,t,q){TH.quyen(p,b);const s=Math.abs(sin(t*6.4+q));p.jump=s*.055;p.dh=-.03+s*.03;p.La=-1.18;p.Ra=-.9;p.Re=-2.05;p.r=sin(t*3.2+q)*.06},
 tien(p,b){p.dh=.035;p.fL=[.03,0];p.fR=[-.07,0];p.Ra=-1.15+b*.05;p.Re=-.95;p.B=.45;p.La=.05;p.Lz=-.65;p.Le=-.35;p.r=b*.04;p.l=0},
 nhat(p,b,t,q){const c=sin(t*11+q)*.03;p.dh=-.02;p.l=.16;p.La=-1.05+c;p.Ra=-1.05-c;p.Le=p.Re=-2;p.Lz=.25;p.Rz=-.25;p.fL=[.06,0];p.fR=[-.06,0];p.hx=.05},
 vat(p,b){p.dh=-.08;p.l=.24;p.fL=[.18,0];p.fR=[-.18,0];p.La=-1.3+b*.1;p.Ra=-1.3-b*.1;p.Le=p.Re=-.7;p.Lz=-.25;p.Rz=.25},
 kiem(p,b){p.dh=-.05;p.Ra=-.72;p.Re=-.95+b*.03;p.Rz=-.05;p.La=-.75;p.Le=-1.25;p.Lz=.2;p.tw=-.3;p.hy=.28;p.B=.75+b*.03;p.fL=[.18,0];p.fR=[-.16,0]},
 vac(p,b){p.Ra=-.85+b*.02;p.Re=-2.2;p.Rz=.18;p.La=-.55;p.Le=-.9;p.Lz=-.15;p.tw=-.25;p.hy=.25;p.l=.05;p.B=-.95;p.fL=[.15,0];p.fR=[-.14,0]},
 giua(p,b){p.dh=-.04;p.Ra=-.7+b*.02;p.Re=-.85;p.Rz=-.28;p.La=-.8;p.Le=-.9;p.Lz=.3;p.tw=0;p.hy=0;p.B=.72+b*.03;p.fL=[.18,0];p.fR=[-.16,0]},
 thapkiem(p,b){p.dh=-.1;p.l=.26;p.Ra=.15;p.Re=-.35;p.Rz=.3;p.La=-.85;p.Le=-1.3;p.fL=[.24,0];p.fR=[-.2,0];p.tw=-.5;p.hy=.45;p.B=2.2+b*.04},
 doi(p,b){p.dh=-.06;p.La=-.8+b*.05;p.Ra=-.35-b*.05;p.Le=-.75;p.Re=-.6;p.Lz=-.2;p.Rz=.35;p.tw=-.3;p.hy=.28;p.B=1.75;p.BL=.85;p.fL=[.2,0];p.fR=[-.18,0]},
 phep(p,b){p.B=.12;p.Ra=-.9+b*.05;p.Re=-.95;p.La=-.45;p.Le=-1.2;p.Lz=-.1},
 bai(p,b){p.dh=.02;p.La=-1.15;p.Le=-1.5;p.Lz=.35;p.Ra=-.5;p.Re=-1.9+b*.1;p.Rz=-.2;p.tw=.1;p.fL=[.1,0]},
 lenh(p,b){p.dh=.035;p.La=.3;p.Le=-1.1;p.Lz=-.1;p.Ra=-1+b*.03;p.Re=-1.5;p.Rz=-.3;p.tw=.25;p.hx=-.06;p.fL=[.08,0];p.fR=[-.06,0]},
 khoanh(p,b){p.dh=.035;p.La=p.Ra=-.85;p.Le=p.Re=-1.95;p.Lz=.62;p.Rz=-.62;p.tw=0;p.l=-.05+b*.01;p.hx=-.05;p.fL=[.05,0];p.fR=[-.05,0]}};
/* ---- Né: thời lượng, quãng đường ---- */
const NE={lon:[.56,1.75],lan:[.5,1.9],xoay:[.46,1.55],truot:[.44,1.7],lach:[.42,.3],buoc:[.3,1.7],bien:[.4,2.2],gio:[.38,2.3],nhao:[.56,2],nhay:[.6,1.7],hup:[.44,.45],nghieng:[.34,.25],co:[.5,.25],caosu:[.56,.1],mua:[.6,1.4],khucgo:[.5,0],vap:[.56,.9],lui:[.38,1.9],tele:[.36,0]};
/* p: dáng, v: 0..1 theo thời gian, sn: hướng trái phải, le: đổi bên */
const ne=(kn,p,v,sn,le,t)=>{const e=sm(v),h=4*v*(1-v),s=le?1:-1,g=sm(cl(v/.28))*(1-sm(cl((v-.6)/.4)));let f='tap';p.k=26;p.hip=HS-.05;
 switch(kn){
 case'lon':{const x=cl((v-.1)/.8);p.lat=-6.2832*sm(x);p.jump=x>0&&x<1?.78*4*x*(1-x):0;const g=sin(PI*x);p.fL=[.06+.16*g,.26*g];p.fR=[-.04+.2*g,.22*g];p.La=p.Ra=v<.12?.7:-2.7*g-.5;p.Le=p.Re=-.35-.5*g;p.l=-.3*g+.25*(1-g)*(v<.5?-1:1);p.hip=HS-.17*(1-g);break}
 case'lan':{const x=cl((v-.08)/.8),g=sin(PI*Math.min(1,v*1.05));p.lat=6.2832*sm(x);p.hip=mix(HS,.3,g);p.l=.95*g;p.hx=.5*g;p.fL=[.13*g,.1*g];p.fR=[.05*g,.13*g];p.La=p.Ra=-1.3*g;p.Le=p.Re=-1.7*g;break}
 case'xoay':p.spin=6.2832*sn*e;p.jump=.2*h;p.lan=-.24*sn*h;p.hip=HS-.09;p.fL=[.05,.1*h];p.fR=[-.08,.03*h];p.La=-.5;p.Ra=-.5;p.Lz=-.95*h-.1;p.Rz=.95*h+.1;p.Le=p.Re=-.5;break;
 case'truot':p.hip=HS-.3*h;p.r=-.38*sn*h;p.lan=-.2*sn*h;p.hong=.85*sn*h;p.fL=[.26*h,.02*h];p.fR=[-.34*h,0];p.l=.3*h;p.La=-1.1;p.Ra=.35;p.Le=p.Re=-.8;p.Lz=-.3*h;p.Rz=.3*h;p.hx=-.15*h;break;
 case'buoc':p.lan=-.2*sn*h;p.hip=HS-.05*h;p.fL=[.1*h,.05*h];p.fR=[-.1*h,0];p.La=.05;p.Ra=.05;p.k=34;f='thuong';break;
 case'tele':case'bien':p.hip=HS-.12*(1-g);p.l=.1;p.La=p.Ra=-.3;p.Le=p.Re=-.8;p.k=34;break;
 case'gio':p.hip=HS-.18*g;p.l=.55*g;p.hx=-.35*g;p.La=.9*g;p.Ra=.9*g;p.Le=p.Re=-.3;p.fL=[.28*g,0];p.fR=[-.3*g,.05*g];p.hong=.8*sn*g;break;
 case'nhao':{const x=cl((v-.08)/.84);p.lan=-6.2832*sn*sm(x);p.jump=.3*sin(PI*x);const g=sin(PI*x);p.xL=-.8*g;p.xR=.8*g;p.La=p.Ra=-2.95*g;p.Le=p.Re=-.05;p.Lz=-.35*g;p.Rz=.35*g;p.hip=HS;break}
 case'nhay':p.jump=1.15*h;p.hip=HS-.12*(1-h);p.fL=[.12*h,.3*h];p.fR=[.02*h,.24*h];p.l=.35*h;p.La=-1.6*h;p.Ra=.6*h;p.Lz=-.8*h;p.Rz=.8*h;p.Le=p.Re=-.6;f='cuoi';break;
 case'hup':{const w=sin(v*PI*2);p.hip=HS-.23*g;p.l=.36*g;p.r=.42*w*s*g;p.tw=.3*w*s*g;p.hx=.12*g;p.La=-1.2;p.Ra=-1.1;p.Le=p.Re=-2.1;p.Lz=.25;p.Rz=-.25;p.fL=[.17,0];p.fR=[-.17,0];break}
 case'nghieng':p.r=.42*s*g;p.tw=.35*s*g;p.l=-.18*g;p.hz=-.2*s*g;p.La=.1;p.Ra=.1;p.Le=p.Re=-.3;p.fL=[.06,0];p.fR=[-.08,0];f='thuong';break;
 case'co':p.hip=HS-.33*g;p.l=.62*g;p.hx=.4*g;p.La=p.Ra=-2.2*g;p.Le=p.Re=-2.2*g;p.Lz=.3*g;p.Rz=-.3*g;p.fL=[.08,0];p.fR=[-.04,0];f='ngac';break;
 case'caosu':p.l=-1.45*g;p.hx=-.3*g;p.hip=HS-.2*g;p.fL=[.24*g,0];p.fR=[-.1*g,0];p.La=.9*g;p.Ra=.9*g;p.Lz=-.7*g;p.Rz=.7*g;p.Le=p.Re=-.2;f='ngac';break;
 case'mua':p.spin=12.566*sn*e;p.jump=.16*h;p.hip=HS;p.La=p.Ra=-2.6*g;p.Lz=.35*g;p.Rz=-.35*g;p.Le=p.Re=-.7*g;p.fL=[.02,.02];p.fR=[.05*g,.22*g];f='cuoi';break;
 case'khucgo':p.hip=HS-.1*(1-g);p.La=p.Ra=-1.3;p.Le=p.Re=-1.9;p.Lz=.4;p.Rz=-.4;p.k=34;break;
 case'vap':{const w=sin(v*PI*5);p.l=.85*g;p.hip=HS-.12*g;p.La=(-1.5+w)*g;p.Ra=(-1.5-w)*g;p.Lz=-.7*g;p.Rz=.7*g;p.fL=[.25*g*Math.max(0,w),.08*g];p.fR=[.25*g*Math.max(0,-w),.08*g];p.r=.2*w*g;f='ngac';break}
 case'lui':p.jump=.28*h;p.l=.2*h;p.hip=HS-.1*(1-h);p.fL=[.2*h,.1*h];p.fR=[.06*h,.14*h];p.La=-1.2;p.Ra=-1;p.Le=p.Re=-1.6;break;
 default:p.l=-.82*g;p.r=.34*s*g;p.tw=.3*s*g;p.hx=.3*g;p.hip=HS-.17*g;p.fL=[.2*g,0];p.fR=[-.18*g,0];p.La=.35*g;p.Ra=.35*g;p.Lz=-.7*g;p.Rz=.7*g;p.Le=p.Re=-.35;f='ngac'}return f};
/* ---- Trúng đòn: giật nhanh theo đúng chỗ bị đánh rồi loạng choạng lấy lại thăng bằng ---- */
const trung=(p,u,lau,tv,b,nang)=>{const vao=1-Math.exp(-u*42),ra=1-sm(cl((u-.08)/Math.max(.12,lau-.08))),g=vao*ra*(nang?1.12:.86),w=sin(u*24)*Math.exp(-u*8)*.16*(nang?1.3:.8),X=(n,v)=>p[n]=mix(p[n]||0,v,Math.min(1,g));p.k=34;const buoc=Math.min(1,u/.16);
 /* chân bước lùi giữ thăng bằng */p.fL=[mix(p.fL[0],.02,g),.07*sin(PI*buoc)*g];p.fR=[mix(p.fR[0],-.3-(nang?.08:0),g),.05*sin(PI*cl((u-.1)/.16))*ra];
 switch(tv){
 case'bung':X('l',.72+w);X('hx',.42);X('La',-.62);X('Ra',-.7);X('Le',-1.75);X('Re',-1.75);X('Lz',.42);X('Rz',-.42);X('tw',.12*b);p.hip-=.11*g;break;
 case'ngang':X('tw',1.02*b+w);X('hy',.85*b);X('r',.34*b);X('hz',.3*b);X('l',.1);X(b>0?'La':'Ra',-1.1);X(b>0?'Ra':'La',.55);X('Lz',-.75);X('Rz',.75);X('Le',-.55);X('Re',-.55);p.hip-=.06*g;break;
 case'cam':X('l',-.52+w);X('hx',-.95);X('La',-.35);X('Ra',-.35);X('Lz',-1.05);X('Rz',1.05);X('Le',-.4);X('Re',-.4);p.hip+=.012*g;p.jump=(p.jump||0)+.09*sin(PI*cl(u/.2));break;
 case'chan':X('l',.42);X('r',.42*b);X('hx',-.1);X('La',-.5);X('Ra',-.3);X('Lz',-.7);X('Rz',.7);p.hip-=.2*g;p.fL=[.2*g,.16*g];p.fR=[-.1,0];break;
 case'cui':X('l',.95+w);X('hx',.5);X('La',-.9);X('Ra',-.9);X('Le',-.7);X('Re',-.7);X('Lz',-.35);X('Rz',.35);X('tw',.2*b);p.hip-=.2*g;break;
 default:X('l',-.34+w);X('hx',-.78);X('hy',.35*b);X('hz',.24*b);X('tw',.34*b);X('La',-.55);X('Ra',-.45);X('Le',-.9);X('Re',-.9);X('Lz',-.6);X('Rz',.6);p.hip-=.04*g}return'ngac'};
/* ---- Ngã: thân xoay theo góc vật lý, tay chân văng theo đà; nằm rồi đứng dậy theo từng kiểu ---- */
const nga=(p,d,ph,t)=>{const G=d.goc||0,A=Math.abs(G),dir=d.dir||-1,hN=.135*ph,q=d.bien||0,b=d.ben||1,co=(n,v,k)=>p[n]=mix(p[n]||0,v,k);p.k=40;p.bx=0;p.l=0;p.tw=0;p.r=0;p.hy=0;p.jump=d.y;p.fL=null;p.fR=null;
 const nam=()=>{if(dir<0){p.La=-1.15-.5*q;p.Ra=-.5+.6*q;p.Lz=-1.05;p.Rz=1.0;p.Le=-.35;p.Re=-.9*q;p.Lt=-.12-.75*q;p.Lk=.2+1.25*q;p.Rt=-.08;p.Rk=.18;p.hx=.1;p.hy=.5*b}else{p.La=-2.75;p.Ra=-1.1-1.2*q;p.Lz=-.35;p.Rz=.6;p.Le=-.75;p.Re=-1.1;p.Lt=.06;p.Lk=.12+.5*q;p.Rt=.1;p.Rk=.1;p.hx=-.2;p.hy=.95*b}};
 if(!(d.nam>0)){/* đang rơi */const pr=cl(d.tt/(d.T||.3)),bay=d.y>.02,s=sin(t*17+q*6),c=cos(t*14+q*4);p.lat=G;nam();if(d.treo===2){/* lăn trên đất */p.hip=(.25+.03*cos(G*2))*ph;p.l=dir>0?1:.55;p.hx=.6;p.La=p.Ra=-1.3;p.Le=p.Re=-1.6;p.Lz=.1;p.Rz=-.1;p.Lt=-1.5;p.Rt=-1.2;p.Lk=1.9;p.Rk=1.6;return'ngac'}
  if(d.treo){p.hip=mix(HS,.17*ph,sm(pr));const v=d.vy>0?1:.45;p.l=dir<0?-.35*v+.2*(1-v):.5;p.hx=dir<0?.35:-.2;p.La=-1.5*v-.6+s*.22;p.Ra=-1.2*v-.4+c*.25;p.Lz=-.85+c*.15;p.Rz=.85+s*.15;p.Le=-.5+s*.2;p.Re=-.6+c*.2;p.Lt=-.85*v-.1+c*.2;p.Rt=-.45*v+s*.22;p.Lk=.75+s*.25;p.Rk=.5+c*.25;p.tw=.3*b*v}
  else{/* đổ người: gót chân làm trụ */const k=cl(A/1.57);p.hip=Math.max(hN,HS*cos(Math.min(1.5,A))+.03);p.l=dir<0?-.18+.5*k:.35;p.hx=dir<0?.55*k:-.3*k;p.La=mix(-.8,dir<0?.55:-2.1,k);p.Ra=mix(-.5,dir<0?.5:-1.9,k);p.Lz=-.8;p.Rz=.8;p.Le=p.Re=-.55;p.Lt=dir<0?-.35*k:.1;p.Lk=.55*sin(PI*k)+.1;p.Rt=dir<0?-.75*k:.05;p.Rk=.9*sin(PI*k)+.1}return'ngac'}
 const N=d.nam,dap=Math.exp(-N*9)*sin(N*26)*(d.manh>12?1:.55);nam();p.lat=dir*1.571;p.hip=hN+Math.max(0,Math.exp(-N*11)*sin(Math.min(PI,N*20))*.07*ph);p.l+=(dir<0?.32:-.2)*Math.abs(dap);p.hx+=.5*dap;p.Lt-=.55*Math.abs(dap);p.Rt-=.4*Math.abs(dap);p.Lk+=.5*Math.abs(dap);p.La-=.35*dap;p.Ra+=.3*dap;
 const v=d.hp>0?cl((N-d.lau)/(d.dau||.62)):0;if(v<=0)return N<.35?'ngac':'met';
 if(d.kd===2&&dir<0){/* bật dậy: co chân ra sau rồi vung cả người lên */const a=sm(cl(v/.3)),h=sm(cl((v-.3)/.36)),z=sm(cl((v-.72)/.28));p.lat=dir*1.571-.5*a+(1.571+.5)*h*1.0+(dir*0);p.lat=mix(-1.571-.5*a,0,h);p.hip=mix(hN+.12*a*ph,HS-.2*(1-z),h);p.jump=.42*sin(PI*cl((v-.28)/.44));const L1=mix(-.2,-2.35,a);p.Lt=mix(L1,-.55*(1-z),h);p.Rt=mix(L1+.1,-.35*(1-z),h);p.Lk=mix(mix(.2,.9,a),1*(1-z),h);p.Rk=mix(mix(.2,.7,a),.8*(1-z),h);p.l=mix(.55*a,.45*(1-z),h);p.La=mix(-2.6*a-.3,-.9,h);p.Ra=mix(-2.6*a-.3,-.7,h);p.Lz=-.4*(1-z);p.Rz=.4*(1-z);p.Le=p.Re=-1;if(z>.05){p.fL=[.16,0];p.fR=[-.16,0]}return'tap'}
 if(dir<0){/* gập người ngồi dậy, chống tay, rồi đứng */const a=sm(cl(v/.42)),h=sm(cl((v-.36)/.64));p.lat=mix(-1.571,-.12,a)*(1-h);p.hip=mix(mix(hN,.2,a),HS,h);p.l=mix(.9*a,0,h)+.15*sin(PI*v);p.hx=mix(.3,0,h);p.La=mix(.75*a,-.6*sin(PI*h),h);p.Ra=mix(.4,-.4,h);p.Lz=mix(-.55,-.13,h);p.Rz=mix(.45,.13,h);p.Le=mix(-.2,-.7*sin(PI*h)-.16,h);p.Re=-.5;if(a>.75){p.fL=[mix(.27,.12,h),0];p.fR=[mix(.1,-.1,h),0]}else{p.Lt=mix(-.3,-1.5,a);p.Lk=mix(.4,1.9,a);p.Rt=mix(-.1,-1.2,a);p.Rk=mix(.2,1.7,a)}return'met'}
 /* nằm sấp: chống hai tay, co gối, đứng lên */const a=sm(cl(v/.4)),h=sm(cl((v-.38)/.62));p.lat=mix(1.571,.75,a)*(1-h);p.hip=mix(mix(hN,.3,a),HS,h);p.l=mix(-.35*a,.5*(1-h),h);p.hx=mix(-.5*a,0,h);p.La=p.Ra=mix(mix(-1.8,-1.5,a),-.5*(1-h),h);p.Le=p.Re=mix(mix(-1.4,-.15,a),-.6,h);p.Lz=-.15;p.Rz=.15;p.hy=0;if(h>.12){p.fL=[mix(.2,.12,h),0];p.fR=[mix(-.28,-.1,h),0]}else{p.Lt=-1.35*a;p.Lk=1.9*a+.1;p.Rt=.1-.5*a;p.Rk=.2+1.1*a}return'met'};
/* ---- Đập lưng vào tường ---- */
const tuong=(p,u,lau,b)=>{const k=cl(u/lau),d=Math.exp(-u*10),r2=sm(cl((k-.55)/.45));p.k=36;p.l=-.14*(1-r2)+.35*r2;p.hx=-.5*d+.3*r2;p.hy=.3*b*d;p.La=-.25-.3*d;p.Ra=-.15-.35*d;p.Lz=-1.25*(1-r2)-.3*r2;p.Rz=1.2*(1-r2)+.3*r2;p.Le=p.Re=-.5;p.hip=HS-.03-.12*r2;p.fL=[.1,.05*(1-r2)];p.fR=[-.02,.09*(1-r2)];p.jump=(p.jump||0)+.14*(1-sm(k));return'ngac'};
/* ---- Tính cách: hung hăng, hay né, hay đỡ, hay lao vào, độ dài chuỗi, hay vờn quanh ---- */
const TC={xong:{hung:1,ne:.75,do:.5,lao:.8,nhip:.94,von:.15},lanh:{hung:.72,ne:1.25,do:.5,lao:.5,nhip:.84,von:.55},phan:{hung:.6,ne:1.35,do:1.2,lao:.38,nhip:.88,von:.7},chac:{hung:.8,ne:.7,do:1.4,lao:.5,nhip:.88,von:.3},nhanh:{hung:.92,ne:1.3,do:.3,lao:.95,nhip:.8,von:.45},xa:{hung:.8,ne:1.05,do:.7,lao:.2,nhip:.8,von:.6}};
/* the: thế thủ, don: chuỗi áp sát, xa: chuỗi tầm xa, lao: đòn lao vào, ne: [lùi, tới, ngang, sát] */
const B=(the,tc,mau,don,lao,ne,xa)=>({the,tc:TC[tc],tcn:tc,mau,don:don.split(' '),lao,ne:ne.split(' '),xa:xa&&xa.split(' ')});
const N={
 truong:B('thong','lanh','#ffd76a','jab thang -tat thang mocduoi','thang','buoc buoc buoc nghieng'),
 'kiem-soat':B('tui','phan','#8ac0ff','-datruoc tat -davong dacao','dangang','bien bien buoc nghieng'),
 'ho-so-cong-ty':B('vac','xong','#ffd23a','vuot -vuot k1 bobay','bobay','lon lan nhao co'),
 'ngan-hang':B('thap','xong','#ff8a6a','thang -thang thang bua','haichan','caosu nhay nhay caosu'),
 'hoa-don-sao-ke':B('nhun','nhanh','#7affc4','datruoc -davong moc mocduoi','dabay','lui nhay gio hup'),
 'hoa-don':B('tien','xa','#ffb8e0','tat -datruoc hong','dabay','mua xoay truot co','vay la xoayphep'),
 'tien-quy':B('kiem','phan','#9affc0','k2 -goi k1 xoaychem','rut','lach hup nhao lach'),
 'cong-no':B('vac','xong','#8ad0ff','k1 k2 hat bobay','rut','gio gio lon lach'),
 'kho-gia-thanh':B('hac','xong','#5ab8ff','-datruoc k1 cui xoayda','dabay','lui lan truot hup'),
 'luong-bhxh':B('giua','chac','#ffe27a','k1 hat k2 bo','xoc','lui buoc xoay nghieng'),
 'tai-san':B('vat','xa','#ffb13a','thang -datruoc bua','haichan','lui lan nhay co','nem ban haitay'),
 'hach-toan':B('hac','nhanh','#ffb45a','-jab moc -goi dacao','xoayda','khucgo lan gio hup'),
 'to-khai-thue':B('tien','xa','#ff9ad0','hong tat -hong','hong','mua vap mua co','la vay cao'),
 'quyet-toan':B('lenh','xa','#ff4a6a','tat -tat datruoc','dangang','buoc xoay nghieng nghieng','chi la chi haitay'),
 'ho-kinh-doanh':B('vat','xa','#ffe84a','vai -thang datruoc','truotda','lui lan truot co','nem -nem chi'),
 'luat-giai-trinh':B('khoanh','xa','#7affc0','dap tat -dap','vai','vap lan lui co','nem la cao'),
 'truong-ban-hang':B('hac','xong','#ffd23a','jab thang -goi cui xoayda','dabay','bien nhay gio hup'),
 'kiem-duyet':B('nhun','nhanh','#ffe84a','datruoc -datruoc dathap','truotda','lui truot lan co'),
 'thi-truong':B('nhun','nhanh','#ffb84a','jab -thang datruoc bua','haichan','lon nhay nhao hup'),
 'gia-lai-lo':B('bai','xa','#c07aff','tat -cui dangang','vai','xoay lan buoc nghieng','la -la chi haitay'),
 'viet-noi-dung':B('phep','xa','#ff9a4a','k1 k2 bo','bo','vap lan lui co','vay chi cao'),
 'thu':B('vat','xong','#ffd84a','vuot -vuot datruoc bua','vai','buoc lach lui nghieng'),
 'titan-eren':B('doi','xong','#ffd98a','thang -moc -thang bua','vai','buoc lach lui nghieng'),
 'don-hang':B('doi','nhanh','#e8f0ff','k1 song xoaychem song','xoc','gio nhay nhao hup'),
 'cham-soc-khach':B('tien','xa','#4affe0','hong -davong xoayda','xoayda','mua xoay mua nghieng','xoayphep la vay'),
 'kich-ban':B('nhun','lanh','#a8d0ff','jab datruoc -dangang davong xoayda','dangang','hup lan nghieng nghieng'),
 'lam-clip':B('nhat','phan','#8ad0ff','jab cui -vuot goi','vuot','truot bien bien hup'),
 'dang-bai-live':B('thap','xong','#ff7a2a','moc -moc goi bua','vai','lon lan nhay hup'),
 'xu-huong':B('doi','nhanh','#4ad0ff','k1 k2 song k1 xoaychem','xoc','lui gio xoay lach'),
 'kiem-tien':B('nhat','xa','#a8e070','-hong tat vai','vai','vap nhay co co','nem vay -nem'),
 'phap-ly':B('thap','lanh','#ff3a4a','-goi vuot davong londa','vuot','lon gio nhao lach'),
 'can-tin':B('khoanh','xa','#7ac04a','tat vai','vai','co lan lui co','nem la'),
 'k-ao-dai':B('tui','chac','#a87aff','thang -thang cui xoaydam','thang','buoc buoc lui nghieng'),
 'k-ao-lam':B('hac','chac','#ffd84a','cui thang -moc mocduoi','goi','lui xoay buoc nghieng'),
 'k-khan-soc':B('quyen','lanh','#9ae85a','jab -jab tat dathap','truotda','vap lan truot co'),
 'k-hoang-kim':B('khoanh','phan','#ffd23a','-datruoc thang -xoaydam chuong','dabay','bien bien nghieng nghieng'),
 'k-quy-co':B('kiem','nhanh','#ff4a6a','k2 datruoc hat xoaychem','xoc','xoay buoc mua lach'),
 'k-co-gai-no':B('tien','xa','#ff9ad0','tat goi -tat','goi','mua truot xoay co','la xoayphep chi'),
 'k-long-vu':B('bai','xa','#8ae8ff','-tat dangang','dangang','lui xoay lui nghieng','ban la haitay'),
 'k-khan-sung':B('thapkiem','xong','#ff9a4a','k1 -datruoc k2 rut','rut','gio lan truot lach'),
 'k-mu-ca-ro':B('quyen','chac','#ffe27a','moc -thang moc chuong','dabay','lui nhay hup hup')};
if(typeof NV!=='undefined')for(const k in NV)if(NV[k].k)N[k]=B(...NV[k].k);
/* Nút Đánh và nút Đá có chuỗi riêng cho từng người, lấy từ bộ đòn của họ rồi bù cho đủ ba đòn */
{const DA=Object.keys(K).filter(n=>n[0]!=='-'&&n!=='kda'&&K[n].k==='da'),lo=t=>K[t].k==='da',goc=t=>t.replace('-','');for(const n in N){const b=N[n];let h=5;for(const c of n)h=(h*33+c.charCodeAt(0))>>>0;const co=(l,t)=>l.some(x=>goc(x)===goc(t)),da=[],dam=[];for(const t of b.don)(lo(t)?da:dam).some(x=>x===t)||(lo(t)?da:dam).push(t);for(let i=0;da.length<3;i++){const t=DA[(h+i*5+(i>>3))%DA.length];if(!co(da,t))da.push((i%2?'-':'')+t)}const kim=dam.some(t=>K[t].k==='chem'||K[t].k==='xoc');for(const t of kim?['k1','k2','bo','hat']:['jab','thang','-moc','mocduoi','cui'])if(dam.length<3&&!co(dam,t))dam.push(t);da.sort((x,y)=>K[x].dm-K[y].dm);b.da=da;b.dam=dam;b.lda=lo(b.lao)?b.lao:['dabay','haichan','dangang','truotda'][h%4];b.ldam=lo(b.lao)?(kim?'xoc':'thang'):b.lao;b.kim=kim}}
/* Dựng dáng đòn tại thời điểm u (giây) lên trên thế thủ đang có trong p */
const CH2=['Rt','Rk','Lt','Lk'],BO=new Set(['B','fL','fR','dh','lat','lan','xL','xR',...CH2]);
/* Nhịp từng phần: [bắt đầu ra lực, trễ khi thu, tỉ lệ thời gian thu]. Chân và hông đi trước, vai theo sau, tay và cổ tay cuối cùng; thu thì khuỷu và gối gập trước */
const NC={dh:[.4,.05,1],hong:[.42,.05,1],Lq:[.6,.0,.7],Rq:[.6,0,.7],fL:[.4,.05,1],fR:[.42,.05,1],tw:[.48,.03,.95],l:[.48,.03,1],r:[.48,.03,1],La:[.56,.05,.95],Ra:[.56,.05,.95],Lz:[.54,.02,.8],Rz:[.54,.02,.8],Le:[.6,0,.62],Re:[.6,0,.62],B:[.66,0,.85],Lk:[.56,0,.6],Rk:[.56,0,.6]},NC0=[.5,.03,1];
const dung=(x,p,u)=>{const w=sm(cl(u/(x.h*.56))),F=x.F,e=F?sm(cl((u-x.h-.012)/.115)):0,c0=F?.16:.065,con=Math.max(.1,x.t-x.h-c0),BN={},CN={},B_=n=>{if(BN[n]!==undefined)return BN[n];const q=(NC[n]||NC0)[0];return BN[n]=1-(1-cl((u-x.h*q)/(x.h*(1-q))))**3},C_=n=>{if(CN[n]!==undefined)return CN[n];const q=NC[n]||NC0;return CN[n]=sm(cl((u-x.h-c0-q[1])/Math.max(.06,con*q[2]-q[1])))},{S,H}=x;
 const v=(n,g)=>{const s=S[n]===undefined?g:S[n],h=H[n]===undefined?g:H[n],f=F?F[n]===undefined?h:F[n]:h;return mix(mix(mix(mix(g,s,w),h,B_(n)),f,e),g,C_(n))};
 const hip=p.hip+v('dh',0);let L=0,R=0;for(const o of[S,H]){if('Lt'in o)L=1;if('Rt'in o)R=1}
 if(p.B===undefined)p.B=.8;if(S.B!==undefined||H.B!==undefined){if(p.BL!==undefined&&x.hai)p.BL=v('B',p.BL);p.B=v('B',p.B)}const ds=new Set([...Object.keys(S),...Object.keys(H)]);for(const n of ds)if(!BO.has(n))p[n]=v(n,p[n]||0);
 for(const n of['lan','xL','xR','lat'])p[n]=(p[n]||0)+v(n,0);
 for(const[f,on,a,k]of[['fL',L,'Lt','Lk'],['fR',R,'Rt','Rk']]){const g=p[f];if(on){const q=ik(p.hip,...g);p[a]=v(a,q[0]);p[k]=v(k,q[1]);p[f]=null}else{const s=S[f]||g,h=H[f]||g,z=F&&F[f]||h;const b=B_(f),c=C_(f);p[f]=[0,1].map(i=>mix(mix(mix(mix(g[i],s[i],w),h[i],b),z[i],e),g[i],c))}}
 p.hip=hip;if(x.xo){const[h,e]=x.xo;p.spin=u<x.h?h*sm(cl(u/x.h)):mix(h,e,sm(cl((u-x.h-.04)/(x.t-x.h-.04))))}if(x.lon)p.lat+=x.lon*sm(cl((u-x.h*.55)/(x.t*.8-x.h*.55)));if(x.nhay)p.jump=(p.jump||0)*(1-w)+x.nhay*sin(PI*cl(u/x.t));p.k=33};
/* Đỡ tay không: hai tay che má, khuỷu che thân. Có vũ khí: lưỡi chếch, chạm thì gạt đòn lệch sang bên. g: 1 lúc vừa chạm, giảm về 0 */
const doDon=(p,kim,hai,g)=>{p.hip=HS-.1-.03*g;p.fL=[.18,0];p.fR=[-.17,0];p.hx=.14;p.k=34;if(kim){p.Ra=-1.35+.15*g;p.Re=-.95+.25*g;p.Rz=mix(-.55,.4,g);p.La=hai?-1.3:-.9;p.Le=hai?-1.1:-2.1;p.Lz=hai?.55:.15;p.tw=mix(-.15,.5,g);p.hong=.2*g-.05;p.l=.12-.1*g;p.B=mix(.35,.75,g)}else{p.La=-1.12+.12*g;p.Ra=-1.05+.12*g;p.Le=-2.3;p.Re=-2.35;p.Lz=.16;p.Rz=-.16;p.l=.2-.14*g;p.r=.1*g;p.tw=.12+.1*g}return'tap'};
/* Kiếm hoa: mở kiếm, cổ tay vẽ số 8, xoay người, thu thế rồi đứng yên. v: 0..1, vào chậm, giữa nhanh, cuối dừng */
const hoa=(p,v,le)=>{const k=(a,b)=>sm(cl((v-a)/(b-a))),mo=k(0,.2),so8=k(.18,.56),xoay=k(.52,.78),thu=k(.76,.9),q=so8*PI*4,s=sin(q);p.k=24;p.hip=HS-.05-.05*mo-.05*thu;p.fL=[mix(.04,.2,mo)+.04*thu,.05*sin(PI*xoay)];p.fR=[mix(-.04,-.2,mo)-.04*thu,0];const g=so8>0&&so8<1?1:0;p.Ra=mix(mix(.25,-1.3,mo),.35,thu)+.18*cos(q)*g;p.Re=mix(mix(-.2,-.45,mo),-.25,thu);p.Rz=mix(.25,.5*s*g,mo)+.75*thu;p.B=mix(mix(-1.45,1.4,mo)+q,2.1+PI*4,thu);p.B=Math.atan2(sin(p.B),cos(p.B));p.La=mix(-1.2,-.5,so8)*(1-thu)-1.5*thu;p.Le=mix(-.5,-1,so8)*(1-thu)-.1*thu;p.Lz=-.5*mo*(1-thu);p.tw=.25*s*g+.45*thu;p.hong=.12*s*g+.2*thu;p.spin=6.283*xoay*(le?-1:1);p.hy=-.3*thu;p.l=.06+.1*thu;return v>.88?'tap':'vui'};
/* Góc lưỡi trong lúc tung chiêu, theo tên dáng */
const luoi=(n,u,t)=>{const k=(a,b)=>sm(cl((u-a)/(b-a)));switch(n){case'chem':case'gio':{const w=n==='gio'?.4:.35;return mix(mix(mix(.7,n==='gio'?0:-1.1,k(.02,w*.7)),1.5,k(w,w+.05)),n==='gio'?1.62:2.3,k(w+.05,w+.14))}case'bo':return mix(mix(.7,-1.1,k(.05,.3)),2.2,k(.4,.5));case'xoc':return mix(1.4,1.56,k(.26,.34));case'song':return 1.35+sin(t*24)*.95;case'dam':case'dam2':case'cau':case'nhin':case'kame':return mix(.6,1.5,k(.3,.45));case'chap':return mix(.4,2.5,k(.3,.42));case'phep':case'bai':return.05;case'gong':return mix(2.4,.2,k(.38,.46));case'do':return.05;default:return.8}};
return{K,TH,NE,ne,N,trung,nga,tuong,dung,guong,doDon,hoa,luoi,tinh:k=>TC[k],cua:k=>N[k]||N.truong}};
