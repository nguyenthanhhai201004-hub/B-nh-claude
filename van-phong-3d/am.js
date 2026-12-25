/* Âm thanh ra đòn, tạo trực tiếp bằng Web Audio: không file nhạc, không tải mạng, không bản quyền. */
const AM=(()=>{const MUC=[['Âm thanh: vừa',.55],['Âm thanh: nhỏ',.22],['Âm thanh: tắt',0]];let ac=null,ra=null,on=null,muc=0,so=0,tua=1;try{muc=Math.min(2,Math.max(0,+localStorage.getItem('vp3d-am')||0))}catch(e){}
const cuoi={},GAP={dien:.09,phep:.16,khoi:.14,no:.09,lua:.3,reo:1.1,gru:.5,rit:.5,roi:.6,ngoam:.12,cao:.1,ban:.06,gio:.07,tia:.25,gong:.4},R=Math.random;
const dung=c=>{const m=c.createGain(),k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;k.attack.value=.003;k.release.value=.16;/* Tăng lực trước, nén, rồi bẻ mềm đỉnh để không bao giờ vỡ tiếng */const w=c.createWaveShaper(),u=c.createGain(),cv=new Float32Array(1025);for(let i=0;i<1025;i++)cv[i]=Math.tanh((i/512-1)*1.5)*.92;w.curve=cv;u.gain.value=3.2;const dk=c.createGain(),v=c.createGain();v.gain.value=1;m.connect(dk);dk.connect(u);const ml=c.createGain();ml.gain.value=1;v.connect(ml);ml.connect(u);const ir=c.createBuffer(2,Math.floor(c.sampleRate*1.1),c.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<d.length;i++)d[i]=(R()*2-1)*Math.exp(-i/c.sampleRate*5.2)*(i<200?i/200:1)}const cv2=c.createConvolver(),rv=c.createGain();cv2.buffer=ir;rv.gain.value=.2;dk.connect(rv);ml.connect(rv);rv.connect(cv2);cv2.connect(u);u.connect(k);k.connect(w);w.connect(c.destination);const n=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;return{m,n,v:ml,d:dk}};
/* o: tiếng ngân, n: tiếng xì. f0 -> f1 trượt cao độ, d dài, v to, t trễ, a thời gian vào */
const may=(c,nz,g,T,p)=>{const env=(d,v,t,a)=>{const e=c.createGain(),s=T+t;e.gain.setValueAtTime(.0001,s);e.gain.exponentialRampToValueAtTime(Math.max(.0002,v),s+a);e.gain.exponentialRampToValueAtTime(.0001,s+Math.max(a+.01,d));e.connect(g);return e};
 return{o:(ty,f0,f1,d,v,t=0,a=.004)=>{const o=c.createOscillator();o.type=ty;o.frequency.setValueAtTime(f0*p,T+t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1*p,T+t+d);o.connect(env(d,v,t,a));o.start(T+t);o.stop(T+t+d+.03);return o},
  n:(ty,f0,f1,d,v,t=0,q=1,a=.004)=>{const s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=nz;s.loop=true;f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(f0*p,T+t);f.frequency.exponentialRampToValueAtTime(Math.max(20,f1*p),T+t+d);s.connect(f);f.connect(env(d,v,t,a));s.start(T+t,R()*1.6);s.stop(T+t+d+.03);return s}}};
const ke=(x,l,d,v,b=.1,ty='triangle')=>l.forEach((f,i)=>x.o(ty,f,f,d,v,i*b,.01));
/* Trả về độ dài tiếng (giây) */
const TI={
 vut:x=>{x.n('bandpass',700,2300,.13,.8,0,1.2,.03);return .16},
 vutk:x=>{x.n('bandpass',2200,6200,.17,.45,0,1.6,.04);x.o('sine',2700,3900,.14,.03,.02);return .2},
 vutp:x=>{x.o('triangle',760,1500,.13,.2);x.o('sine',1520,2900,.1,.08);return .16},
 dam:(x,k)=>{x.n('lowpass',2600,260,.07+.03*k,.75);x.o('sine',190,58,.13+.05*k,.8);return .2+.05*k},
 chem:(x,k)=>{x.n('highpass',3200,5200,.08,.4);x.o('square',2150,1900,.13,.07);x.o('square',3190,2900,.1,.05);x.o('sine',170,65,.12,.55);return .2},
 phepv:(x,k)=>{x.o('triangle',1250,420,.16,.3);x.n('bandpass',3200,900,.14,.3,0,1);x.o('sine',150,70,.1,.4);return .2},
 do:x=>{x.o('triangle',540,500,.2,.32);x.o('triangle',1370,1290,.14,.16);x.n('bandpass',1800,900,.06,.5,0,1);return .24},
 ne:x=>{x.n('bandpass',500,3400,.2,.6,0,1.4,.06);return .24},
 phan:x=>{x.o('sine',620,1900,.24,.3);x.o('triangle',930,2850,.24,.14,.03);x.n('highpass',3000,7000,.2,.14);return .3},
 bich:x=>{x.o('sine',120,42,.2,.85);x.n('lowpass',700,120,.14,.6);return .24},
 no:(x,k)=>{const d=.4+.16*k;x.n('lowpass',2400,90,d,.55+.1*k,0,.8,.006);x.o('sine',105,28,d*.8,.75);x.n('bandpass',1500,400,d*.35,.25,.02,.7);return d+.05},
 tia:(x,k)=>{const d=.95;[82,123.5,165].forEach((f,i)=>x.o('sawtooth',f,f*1.5,d,.13,0,.05));x.n('bandpass',900,3200,d,.42,0,.8,.06);x.o('sine',520,1500,d,.09,0,.08);return d+.05},
 gio:x=>{x.n('bandpass',4600,750,.32,.5,0,1.1,.02);x.o('sine',900,260,.24,.06);return .36},
 dien:x=>{const o=x.o('square',400,401,.16,.12);for(let i=1;i<14;i++)o.frequency.setValueAtTime(180+R()*1700,o.context.currentTime+i*.011);x.n('highpass',2600,4200,.13,.32);return .2},
 phep:x=>{ke(x,[523,784,1047,1319],.34,.13,.06,'sine');x.n('highpass',6000,9000,.4,.05,0,1,.12);return .6},
 gong:x=>{x.o('sawtooth',62,230,.95,.14,0,.3);x.o('sine',124,470,.95,.22,0,.3);x.n('bandpass',300,2600,.95,.36,0,.9,.5);return 1},
 khien:x=>{x.o('sine',392,440,.5,.22,0,.08);x.o('sine',587,660,.5,.14,.03,.08);x.o('triangle',1175,1320,.3,.05,.05,.05);return .55},
 hoi:x=>{ke(x,[523,659,784,1047],.4,.17,.085,'sine');return .7},
 lua:x=>{x.n('lowpass',500,1300,.85,.75,0,.7,.12);x.n('bandpass',1600,700,.8,.22,.05,.8,.1);return .95},
 khoi:x=>{x.n('lowpass',1300,300,.2,.42,0,.7,.02);return .24},
 ban:x=>{x.o('triangle',1500,520,.15,.2);x.n('bandpass',2600,1200,.1,.2,0,1);return .18},
 choang:x=>{[880,1109,880,1109].forEach((f,i)=>x.o('sine',f,f*.96,.12,.13,i*.11));return .6},
 ngu:x=>{ke(x,[659,523,392],.36,.14,.15,'sine');return .7},
 dem:x=>{x.o('sine',660,660,.13,.35);x.o('triangle',1320,1320,.07,.08);return .16},
 cong:x=>{[[98,.5],[147,.3],[221,.24],[287,.18],[398,.12],[531,.07]].forEach(([f,v],i)=>x.o('sine',f*1.012,f,1.9-i*.2,v,0,.006));x.n('bandpass',900,300,.25,.28,0,.8);return 2},
 thua:x=>{ke(x,[392,349,311,262],.24,.15,.14);return .8},
 thang:x=>{[[523,0],[659,.13],[784,.26],[1047,.4]].forEach(([f,t],i)=>{x.o('triangle',f,f,i>2?.7:.2,.26,t,.012);x.o('square',f/2,f/2,i>2?.6:.18,.045,t,.012)});return 1.2},
 cup:x=>{[[523,0,.16],[523,.16,.1],[523,.27,.1],[698,.4,.3],[659,.72,.16],[784,.9,.2],[1047,1.12,.95]].forEach(([f,t,d])=>{x.o('triangle',f,f,d,.26,t,.012);x.o('triangle',f*.75,f*.75,d,.12,t,.012);x.o('square',f/2,f/2,d,.045,t,.012)});return 2.2},
 /* ---- Tiếng thú ---- */
 ngoam:(x,k)=>{x.n('bandpass',900,300,.09,.7,0,1,.004);x.o('square',240,90,.05,.16,.012);x.n('highpass',3200,2200,.04,.5,.03,.8,.002);x.n('lowpass',520,160,.18,.55,.05,.7,.01);x.o('sine',120,48,.16,.6,.02);return .3},
 cao:x=>{for(let i=0;i<4;i++)x.n('bandpass',5200-i*500,1500,.11,.42,i*.024,1.8,.006);x.o('sawtooth',980,260,.13,.05,.01);x.o('sine',170,62,.12,.42,.04);return .3},
 gru:(x,k)=>{for(let i=0;i<13;i++){const q=Math.sin(i/12*3.14);x.o('sawtooth',62+q*38+R()*16,58+q*34,.075,.15,i*.048,.014)}x.n('bandpass',330,620,.62,.5,0,1.3,.08);x.n('lowpass',210,120,.66,.45,0,.7,.06);return .75},
 rit:x=>{x.o('sawtooth',1900,2700,.11,.1,0,.02);x.o('sawtooth',2700,1300,.42,.11,.1,.02);x.o('square',2760,1340,.4,.035,.1,.02);x.n('bandpass',3000,1700,.45,.35,.06,3,.03);return .6},
 roi:x=>{x.o('sawtooth',150,320,.22,.13,0,.05);x.o('sawtooth',320,210,.5,.15,.2,.03);x.o('square',302,196,.5,.05,.2,.03);x.n('bandpass',700,420,.6,.5,.1,1,.1);return .8},
 /* ---- Chất liệu của từng hệ: mỗi nhân vật có một hệ, cao độ, giai điệu ba đến năm nốt riêng (xem KY) ---- */
 /* ---- Tiếng riêng của chiêu ---- */
 kame:x=>{for(let i=0;i<9;i++){x.o('sawtooth',98+i*22,120+i*26,.15,.12,i*.115,.02);x.o('sine',392+i*60,440+i*66,.13,.12,i*.115,.02)}x.n('bandpass',500,3600,1.05,.3,0,1,.6);return 1.15},
 xoay:x=>{for(let i=0;i<26;i++)x.n('bandpass',1500+i*70,1900+i*70,.05,.42,i*.042,2.2,.012);x.o('sine',560,1080,1.1,.13,0,.3);x.o('triangle',280,540,1.1,.1,0,.3);return 1.2},
 sam:x=>{for(let i=0;i<7;i++)x.n('highpass',1800+R()*2600,1200,.05+R()*.07,.6,i*.045+R()*.03,.8,.002);x.n('lowpass',900,70,1.3,.85,.1,.7,.01);x.o('sine',62,30,1.1,.6,.1,.02);return 1.45},
 caosu:x=>{x.o('sine',150,640,.34,.4,0,.03);x.o('triangle',300,1280,.34,.14,0,.03);x.o('sine',700,170,.2,.4,.36,.005);x.n('highpass',2500,4000,.05,.5,.36);return .65},
 rut:x=>{x.n('bandpass',3200,8200,.34,.36,0,2.4,.12);[3480,5230,7060].forEach((f,i)=>x.o('sine',f,f*.997,.75-i*.12,.075,.12,.01));return .95},
 trieu:x=>{ke(x,[392,523,622,784,932,1245],.5,.12,.07,'triangle');x.n('highpass',5000,9000,.9,.07,.1,1,.4);x.o('sine',98,196,.9,.25,0,.3);return 1.05},
 bien:x=>{[131,196,262,330].forEach((f,i)=>x.o('sawtooth',f*.7,f*1.5,1,.07,i*.04,.4));x.n('bandpass',400,5200,1.05,.5,0,.8,.7);x.o('sine',55,110,1,.4,0,.3);x.n('lowpass',3000,200,.35,.7,1.02,.7,.005);return 1.45},
 sao:x=>{for(let i=0;i<9;i++){const f=[1047,1175,1319,1568,1760,2093,2349,2637,3136][i];x.o('sine',f,f,.42,.12,i*.055,.004);x.o('sine',f*2.01,f*2,.2,.03,i*.055,.004)}return 1},
 nhac:x=>{[440,523,659,880,784,659,523,587].forEach((f,i)=>{x.o('square',f,f,.12,.075,i*.125,.006);x.o('triangle',f/2,f/2,.12,.14,i*.125,.006);if(i%2===0)x.o('sine',150,50,.1,.55,i*.125,.003);else x.n('highpass',7000,7000,.04,.2,i*.125)});return 1.15},
 sung:x=>{for(let i=0;i<3;i++){x.n('bandpass',1400,350,.07,.85,.42+i*.16,.8,.002);x.o('sine',420,120,.07,.5,.42+i*.16,.002)}return 1},
 gam:x=>{for(let i=0;i<16;i++)x.o('sawtooth',74+R()*14+Math.sin(i/16*3.14)*46,70+Math.sin(i/16*3.14)*40,.09,.19,i*.055,.02);x.n('bandpass',420,900,.95,.6,0,1.1,.12);x.n('lowpass',260,140,.95,.5,0,.7,.1);return 1.05},
 im:x=>{x.o('sine',220,55,.6,.5,0,.01);x.n('lowpass',5000,90,.55,.4,0,.7,.01);x.o('sine',1760,1755,.9,.06,.35,.2);return 1.3},
 phi:x=>{x.n('bandpass',2600,5200,.1,.55,.3,1.4,.02);x.o('sine',2400,1300,.09,.16,.3,.004);return .5},
 da:x=>{for(let i=0;i<6;i++)x.n('lowpass',900+R()*500,160,.12,.7,.28+i*.06,.8,.003);x.o('sine',70,38,.6,.6,.28,.01);return 1},
 xe:x=>{x.n('bandpass',300,1500,.55,.6,.2,.9,.25);x.n('bandpass',1500,250,.6,.6,.72,.9,.02);x.o('sawtooth',90,150,.5,.12,.2,.2);x.o('sawtooth',150,70,.6,.12,.7,.02);return 1.4},
 reo:x=>{x.n('bandpass',760,1250,1,.6,0,1.6,.3);x.n('bandpass',1700,2500,.9,.3,.08,2,.3);for(let i=0;i<4;i++){const f=300+R()*260;x.o('sawtooth',f,f*1.25,.4+R()*.3,.018,R()*.3,.12)}return 1.15}};
const choi=(k,{v=1,p=1,pan=0,k:kk=1}={})=>{if(!isFinite(v+p+pan)||!ac||ac.state!=='running'||!TI[k]||!MUC[muc][1]||document.hidden)return false;const t=ac.currentTime;if(t-(cuoi[k]||-9)<(GAP[k]||.035)||so>26&&!['thang','cup','cong'].includes(k)||v<.03)return false;cuoi[k]=t;const g=ac.createGain(),q=ac.createStereoPanner?ac.createStereoPanner():null;g.gain.value=v*(tua>1&&k!=='thang'&&k!=='cup'?.45:1);if(q){q.pan.value=Math.max(-.8,Math.min(.8,pan));g.connect(q);q.connect(ra.m)}else g.connect(ra.m);const d=TI[k](may(ac,ra.n,g,t+.004,p*(1+(R()-.5)*.07)),kk);so++;setTimeout(()=>{so--;g.disconnect();q&&q.disconnect()},d*1000+150);return true};
/* Trình duyệt chỉ cho phát tiếng sau khi người dùng chạm hoặc bấm */
const mo=()=>{if(!MUC[muc][1])return;try{if(!ac){const K=self.AudioContext||self.webkitAudioContext;if(!K)return;ac=new K();ra=dung(ac);ra.m.gain.value=ra.v.gain.value=MUC[muc][1]}if(ac.state!=='running'&&!document.hidden)ac.resume().catch(()=>{})}catch(e){}};
for(const e of['pointerup','keydown','touchend','click'])addEventListener(e,mo,{capture:true,passive:true});document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend().catch(()=>{}):mo()});
/* Phát tiếng tự tạo (giọng nói); nền tự nhỏ lại khi có người nói */
const rieng=(pan,f)=>{if(!ac||ac.state!=='running'||!MUC[muc][1]||document.hidden)return 0;const g=ac.createGain(),q=ac.createStereoPanner?ac.createStereoPanner():null;if(q){q.pan.value=Math.max(-.7,Math.min(.7,pan||0));g.connect(q);q.connect(ra.v)}else g.connect(ra.v);const d=f(ac,ra.n,g,ac.currentTime+.005);setTimeout(()=>{g.disconnect();q&&q.disconnect()},d*1000+200);return d};
const nen=d=>{if(!ra)return;const t=ac.currentTime,p=ra.d.gain;p.cancelScheduledValues(t);p.setTargetAtTime(.45,t,.04);p.setTargetAtTime(1,t+Math.min(4,d),.18)};
const RI={truong:[,,'bien'],'kiem-soat':['im','im','xoay'],'ho-so-cong-ty':[,'xe','rut'],'ngan-hang':['bien','caosu','caosu'],'hoa-don-sao-ke':['dien','phi','sam'],'hoa-don':['sao',,'sao'],'tien-quy':['gam','bien','rut'],'cong-no':['bien','rut','rut'],'kho-gia-thanh':['rut','da','da'],'luong-bhxh':['xe','sao','rut'],'tai-san':['gam','gam','gam'],'hach-toan':['xoay','bien','xoay'],'to-khai-thue':['sao','sao','sao'],'quyet-toan':['im',,'im'],'ho-kinh-doanh':['xe','rut','sam'],'luat-giai-trinh':['dien',,'trieu'],'truong-ban-hang':['bien','im','kame'],'kiem-duyet':['phi',,'dien'],'thi-truong':['rut','xoay','bien'],'gia-lai-lo':['sam','trieu','trieu'],'viet-noi-dung':[,'trieu','trieu'],'don-hang':['xe','da','sam'],'cham-soc-khach':['nhac','nhac','nhac'],'kich-ban':['sung','xe',],'lam-clip':[,'im','im'],'dang-bai-live':[,'gam','gam'],'xu-huong':['rut','rut','rut'],'kiem-tien':[,'xe','gam'],'phap-ly':['gam',,'gam'],'can-tin':['trieu',,'trieu'],'k-ao-dai':[,'da','gam'],'k-ao-lam':[,'da','bien'],'k-khan-soc':[,,'bien'],'k-hoang-kim':[,'da','im'],'k-quy-co':[,'xe','rut'],'k-co-gai-no':[,'sao','sao'],'k-long-vu':['phi','sao','sao'],'k-khan-sung':['rut','rut','rut'],'k-mu-ca-ro':[,'da','bien']};
if(typeof NV!=='undefined')for(const k in NV)if(NV[k].ri)RI[k]=NV[k].ri;
/* CHỮ KÝ ÂM THANH: mỗi nhân vật một bộ riêng, sinh cố định từ mã nhân vật, hệ (lửa, nước, sét, kiếm...) và ô chiêu.
   p cao độ riêng, giai điệu riêng, chất tiếng riêng, nhịp riêng; o: 'ra' lúc ra chiêu, 'trung' lúc trúng đòn */
const HE={
 lua:(x,p,u,to)=>{x.n('lowpass',420*p,1900*p,.5*to,.5,0,.8,.12);x.n('bandpass',1300*p,500,.6*to,.26,.12,.7,.06);for(let i=0;i<5;i++)x.n('highpass',2600+R()*2500,1800,.03,.32,u()*.5*to)},
 nuoc:(x,p,u,to)=>{x.n('bandpass',420*p,1500*p,.55*to,.4,0,2.2,.14);for(let i=0;i<7;i++){const f=(420+u()*800)*p;x.o('sine',f,f*1.7,.07,.12,i*.065*to,.006)}},
 set:(x,p,u,to)=>{for(let i=0;i<8;i++)x.n('highpass',(2200+u()*4200)*p,1600,.03+u()*.04,.42,i*.045*to,.9,.002);x.o('sawtooth',(140+u()*60)*p,60,.3*to,.16,.02,.004)},
 kiem:(x,p,u,to)=>{[2300,3470,5210].forEach((f,i)=>x.o('sine',f*p,f*p*.994,.62-i*.14,.06,.03,.003));x.n('bandpass',2400*p,7200*p,.2,.38,0,2,.05);x.o('triangle',620*p,410*p,.1,.12,.02)},
 dat:(x,p,u,to)=>{for(let i=0;i<5;i++)x.n('lowpass',(500+u()*420)*p,120,.14,.62,i*.07*to,.8,.004);x.o('sine',82*p,36,.5*to,.55,.02,.006)},
 toi:(x,p,u,to)=>{[1,1.06,1.5].forEach((m,i)=>x.o('sawtooth',74*p*m,52*p*m,.8*to,.075,i*.02,.16));x.n('bandpass',900*p,190,.75*to,.4,0,1.6,.2);x.o('sine',520*p,140*p,.6*to,.1,.05,.1)},
 sang:(x,p,u,to)=>{[1,1.5,2,3.01].forEach((m,i)=>x.o('sine',660*p*m,664*p*m,.7-i*.1,.09-i*.012,i*.035,.012));x.n('highpass',6000,9500,.45*to,.07,.04,1,.12)},
 sung:(x,p,u,to)=>{x.n('bandpass',1700*p,420,.06,.85,0,.8,.002);x.o('square',310*p,80,.07,.16,0,.002);x.n('lowpass',900,150,.24,.4,.02);x.o('triangle',1650*p,1600*p,.05,.1,.13,.003)},
 quyen:(x,p,u,to)=>{x.n('lowpass',2400*p,240,.09,.72,0,.8,.003);x.o('sine',175*p,46,.2,.75,0,.003);x.n('bandpass',700*p,2600*p,.16,.36,.06,1.2,.03)},
 may:(x,p,u,to)=>{for(let i=0;i<4;i++)x.o('square',(180+u()*240)*p,(170+u()*220)*p,.06,.09,i*.055,.004);x.o('sawtooth',96*p,280*p,.42*to,.1,.05,.08);x.n('bandpass',2600*p,3600*p,.3*to,.18,.08,3,.05)},
 gio:(x,p,u,to)=>{x.n('bandpass',500*p,3200*p,.42*to,.5,0,1.5,.12);x.n('bandpass',2600*p,900*p,.4*to,.3,.18,1.6,.06);x.o('sine',1150*p,1720*p,.3*to,.045,.03,.08)}};
const TK_=[[/hỏa|lửa|viêm|cháy|nhật|mặt trời|fire|flame|thiêu/i,'lua'],[/thủy|nước|băng|tuyết|biển|sóng|water|ice/i,'nuoc'],[/lôi|sét|điện|chớp|chidori|thunder/i,'set'],[/kiếm|đao|trảm|chém|kiem|lưỡi|katana|liềm|rìu|slash|kéo/i,'kiem'],[/súng|đạn|bắn|pháo|gun|tên lửa/i,'sung'],[/đất|đá|núi|địa|cát|thạch/i,'dat'],[/bóng|ma|quỷ|hắc|ám|nguyền|chết|tử|địa ngục|huyết|máu/i,'toi'],[/quyền|đấm|đá |cước|cú|muda|ora|vả/i,'quyen'],[/gió|phong|lốc|bay|đập/i,'gio'],[/máy|titan|robot|eva|bom|cơ khí/i,'may'],[/phép|sao|sáng|thánh|thần|trăng|hồi|linh/i,'sang']];
const heCua={},bam=k=>{let h=2166136261;for(let i=0;i<k.length;i++){h^=k.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0},DIEU=[[0,3,7,10],[0,4,7,11],[0,2,7,9],[0,5,7,12],[0,1,7,8],[0,4,9,12],[0,3,5,10],[0,6,7,13]],SONG=['sine','triangle','square','sawtooth'];
const ky=(ma,ten,i,{v=1,pan=0,o='ra',to=1}={})=>{if(!ac||ac.state!=='running'||!MUC[muc][1]||document.hidden||so>24)return;const K='ky-'+ma+o;if(ac.currentTime-(cuoi[K]||-9)<(o==='ra'?.35:.16)||v<.04)return;cuoi[K]=ac.currentTime;const h=bam(ma),p=.74+(h%97)/97*.62;let s=h^(i*7919);const u=()=>{s=Math.imul(s^(s>>>15),2246822519)>>>0;return s/4294967296};
 /* hệ của người đó tính một lần theo tên các chiêu; chiêu nào tên rõ hệ khác thì theo chiêu */
 const theo=(TK_.find(q=>q[0].test(ten||''))||[])[1];if(theo&&!heCua[ma])heCua[ma]=theo;const he=theo||heCua[ma]||Object.keys(HE)[h%11];
 const g=ac.createGain(),q=ac.createStereoPanner?ac.createStereoPanner():null;g.gain.value=v*(tua>1?.4:1);if(q){q.pan.value=Math.max(-.8,Math.min(.8,pan));g.connect(q);q.connect(ra.m)}else g.connect(ra.m);so++;setTimeout(()=>{so--;g.disconnect();q&&q.disconnect()},1900);const x=may(ac,ra.n,g,ac.currentTime+.004,1);
 if(o==='trung'){HE[he](x,p*(.9+.2*R()),u,.55);x.o('sine',150*p,44,.18,.5*to,0,.003);return}
 HE[he](x,p,u,i>1?1.35:1);const D=DIEU[(h>>>7)%8],goc=196*Math.pow(2,((h>>>11)%12)/12),w=SONG[(h>>>16)%4],n=i>1?5:3,nh=.055+((h>>>19)%6)*.014,vv=w==='sine'?.17:w==='triangle'?.14:.045;for(let j=0;j<n;j++){const b=D[(j*(1+(h>>>23)%3)+i)%4]+(j>=4?12:0),f=goc*Math.pow(2,b/12)*(i>1?1:1.5);x.o(w,f,f*(i===3?1.02:1),.24+.05*j,vv,.05+j*nh,.008);if(i>1)x.o('sine',f/2,f/2,.34,vv*.7,.05+j*nh,.02)}if(i>1)x.o('sine',58*p,34*p,.9,.42,.02,.05)};
return{ky,RI,choi,rieng,nen,get to(){return MUC[muc][1]},get ten(){return MUC[muc][0]},get muc(){return muc},doi(){muc=(muc+1)%3;try{localStorage.setItem('vp3d-am',muc)}catch(e){}mo();if(ra)for(const x of[ra.m,ra.v])x.gain.setTargetAtTime(MUC[muc][1],ac.currentTime,.03);if(MUC[muc][1])setTimeout(()=>choi('dem'),60);return MUC[muc][0]},set tua(v){tua=v},_:{TI,may,dung,get so(){return so},get ac(){return ac},get ra(){return ra},cuoi}}})();
