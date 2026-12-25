/* Tuyệt kỹ độc quyền và màn kết liễu của nhân vật thêm sau. Cách ghi xem đầu tuyet-ky-bang.js và ket-lieu-bang.js */
Object.assign(TUYET_KY.B,{
/* ---- JoJo ---- */
'x-josuke':V=>['Crazy Diamond: Đập rồi ráp','Đấm nát mọi thứ quanh đối thủ, rồi ráp tất cả lại, nhốt họ vào giữa.','dam','dam',['#ff8ab8','#8ad8ff','#ffffff'],'Dorarararara!',{lien:1,k:5,o:13,ch:1}],
'x-okuyasu':V=>['The Hand: Xóa Sổ Không Gian','Một cú quét gọt mất cả khoảng trời, mọi thứ bị hút vào khoảng trống.','vung','ban',['#3a7aff','#0a1430','#ffffff'],'Gaon! Biến mất đi!',{nen:'#0a1a5a',chem:1,o:4,p:'dam2'}],
'x-koichi':V=>['Echoes ACT 3: Three Freeze tối đa','Trọng lực đè chồng trọng lực, cả mặt sân lún thành hố.','vung','bong',['#6af0a8','#1a5a3a','#f0fff6'],'Echoes ACT 3! S-H-I-T!',{nen:'#0a4a2a',o:1,ch:1.4}],
'x-rohan':V=>["Heaven's Door: Trang Cuối",'Cả sân đấu hóa thành trang bản thảo, tác giả viết luôn cái kết.','mua','sach',['#ffd06a','#fffaf0','#3a3448'],"Heaven's Door!",{o:13,ch:1.2}],
'x-giorno':V=>['Gold Experience Requiem','Trở về con số không: mọi hành động của đối thủ không bao giờ tới được kết quả.','than','mat',['#ffd84a','#ff7ad0','#ffffff'],'Đây chính là... Requiem!',{gan:1,n:14,ba:1,o:4,ch:1.6,p:'lien'}],
'x-bucciarati':V=>['Sticky Fingers: Mở Tung Không Gian','Một khóa kéo khổng lồ mở toang giữa sân, nuốt đối thủ sang phía bên kia.','vung','xich',['#5a8ae8','#f0c84a','#ffffff'],'Arrivederci!',{nen:'#101c4a',chem:1,o:13,p:'chem'}],
'x-mista':V=>['Sex Pistols: Bảy Phát Định Mệnh','Sáu anh bạn nhỏ chuyền nhau từng viên, viên nào cũng tới đích.','mua','ngam',['#ffb04a','#ffe27a','#ffffff'],'Đi nào, Pistols!',{o:4}],
'x-jolyne':V=>['Stone Free: Dải Mobius','Dây xoắn thành dải Mobius một mặt, mọi đòn quay ngược về đối thủ.','xich','xoan',['#5ae0e8','#d8ff5a','#ffffff'],'Stone Free!',{o:4}],
'x-kakyoin':V=>['Kết Giới Hierophant: Bán Kính 20 m','Kết giới khép lại, ngọc lục bảo bắn ra từ mọi sợi dây cùng một lúc.','mua','lucgiac',['#4af08a','#c8ffd8','#0a5a2a'],'Đỡ lấy, Emerald Splash 20 mét!',{o:13}],
'x-polnareff':V=>['Silver Chariot Requiem','Mũi tên xuyên qua Stand, linh hồn mọi người hoán đổi trong bóng tối.','set','kiem',['#dfe8ff','#5a4a8a','#ffffff'],'Silver Chariot!',{o:4,n:9}],
'x-johnny':V=>['Tusk ACT 4: Xoay Vô Hạn','Vòng xoay vàng không bao giờ dừng, xuyên qua cả bức tường giữa các chiều.','cau','xoan',['#ff9ad0','#ffd86a','#ffffff'],'Đi đi, Tusk!',{k:1.2,o:4,nen:'#6a2a6a'}],
'x-avdol':V=>['Crossfire Hurricane Special','Đàn thánh giá lửa bay từ mọi hướng, cả sân đỏ rực.','mua','lua',['#ff6a1a','#ffd84a','#fff4d0'],'Crossfire Hurricane Special!',{o:3}],
});
Object.assign(KET_LIEU.B,{
'x-josuke':V=>['Kim Cương Không Vỡ','lienhoan','muc',{bong:1,ho:'DORA',ho2:'DORAAA!!',k:8,o:13,chu:'TO BE CONTINUED',lop:'jojo'}],
'x-okuyasu':V=>['Khoảng Trống','hut','vutru',{o:4,chu:'GAON!',lop:'jojo'}],
'x-koichi':V=>['Bài Học Trọng Lực','no','song',{o:1,chu:'THREE FREEZE',lop:'jojo'}],
'x-rohan':V=>['Nhưng Tôi Từ Chối','khonglo','muc',{vat:(b,i)=>{for(const s of[-1,1])b.box('#fffdf4',s*.5,0,0,.96,1.3,.05,0,s*.25,0);b.box('#c89a4a',0,0,-.05,.12,1.34,.1)},vk:2,o:13,chu:'DA GA KOTOWARU',lop:'jojo'}],
'x-giorno':V=>['Trở Về Con Số Không','lienhoan','vutru',{bong:1,ho:'MUDA',ho2:'MUDAAA!!',k:9,o:4,rach:1,chu:'REQUIEM',lop:'jojo'}],
'x-bucciarati':V=>['Lời Chào Tạm Biệt','lienhoan','bien',{bong:1,ho:'ARI',ho2:'ARRIVEDERCI!',k:8,o:13,chu:'ARRIVEDERCI',lop:'jojo'}],
'x-mista':V=>['Không Có Số Bốn','sung','pho',{o:4,chu:'TO BE CONTINUED',lop:'jojo'}],
'x-jolyne':V=>['Đại Dương Đá','lienhoan','bien',{bong:1,ho:'ORA',ho2:'ORAAA!!',k:8,o:4,chu:'STONE OCEAN',lop:'jojo'}],
'x-kakyoin':V=>['Kết Giới Hai Mươi Mét','xich','trangdem',{o:13,chu:'RERO RERO',lop:'jojo'}],
'x-polnareff':V=>['Danh Dự Của Hiệp Sĩ','iai','mayre',{o:10,n:12,chu:'SILVER CHARIOT',lop:'jojo'}],
'x-johnny':V=>['Từ Âm Về Không','tia','mattroi',{o:4,p:'phep',R:1,chu:'ACT 4',lop:'jojo'}],
'x-avdol':V=>['Ngọn Lửa Ai Cập','hoitho','lua',{o:3,dai:2,n:6,chu:'YES, I AM!',lop:'jojo'}],
});
Object.assign(KET_LIEU.RACH,{'x-okuyasu':{kinh:1},'x-giorno':{},'x-johnny':{tron:1}});
/* ---- Nhân vật gốc: Biệt Đội Sao Khuê (tự sáng tác) ---- */
Object.assign(TUYET_KY.B,{
'x-da-ky':V=>['Trống Đồng Dậy Âm Binh','Mặt trống đồng khổng lồ sáng rực khắp sân, đại tướng bóng bốn tay đứng dậy, rồi cả trăm âm binh trồi lên và tràn qua từng đợt.','quan','trong',['#1fe6bc','#d8bd84','#c4ffee'],'Toàn quân, nghe trống!',{nen:'#04201c',o:3,dm:66,hoi2:20,dur:3}],
'x-tram-ca':V=>['Đêm Hội Trăm Đèn','Trăm ngọn đèn cùng sáng, bóng của cả khu phố bước ra múa quanh đối thủ.','vung','trang',['#ffb648','#2b8a84','#fff0c0'],'Thắp hết đèn lên!',{nen:'#0a2224',o:3,ch:1.2}],
'x-bach-lac':V=>['Mặt Trống Đồng Mở Ra','Mặt trống khổng lồ hiện trên trời, chim, sóng và núi cùng giáng xuống.','mua','mattroi',['#f0b868','#2aa88a','#ffffff'],'Mở cả bộ bài!',{o:7,ch:1.1}],
'x-moc-tinh':V=>['Va Chạm Hành Tinh','Cú đấm mang sức nặng của cả một hành tinh có vành đai.','dam','ngoisao',['#ff8a3a','#ffd08a','#2c3a6a'],'Va chạm hành tinh!',{k:5,o:3,ch:1}],
'x-kim-giay':V=>['Giây Thứ Sáu Mươi Mốt','Bẻ thêm một giây không có trên đồng hồ, chỉ mình Kim Giây cử động được trong đó.','set','dongho',['#e0b84a','#fff4d0','#3a5a56'],'Giây thứ sáu mươi mốt!',{o:4,ch:1.8}],
'x-suong-mai':V=>['Mùa Đông Cuối Cùng','Cả sân kết tinh thành một bông tuyết khổng lồ rồi tan ra thành nắng.','vung','tuyet',['#7ed4ea','#ffffff','#5aa8c0'],'Mùa đông cuối cùng!',{nen:'#123a4a',o:11,ch:1.5}],
'x-kinh-lam':V=>['Vô Hạn Phản Chiếu','Hai tấm gương đối mặt nhau, một đòn hóa thành vô số đòn.','mua','lucgiac',['#9ad8ff','#3a4a9a','#ffffff'],'Vô hạn phản chiếu!',{o:13,ch:1}],
'x-con-thoi':V=>['Lộn Trái Bầu Trời','Kéo tuột đường chỉ của không gian, lộn mặt trong của bầu trời ra ngoài.','chem','xoan',['#ff5aa8','#ffe0b0','#7a4ac8'],'Lộn trái bầu trời!',{o:4,ch:1}],
'x-tu-trong':V=>['Nhịp Thứ Năm','Nhịp trống không ai nghe thấy, nhưng cả mặt đất đều rung theo.','dam','song',['#ffb84a','#e0563a','#fff0c8'],'Nhịp thứ năm!',{lien:1,k:4.4,o:9,ch:1}],
'x-co-gom':V=>['Lò Nung Ngàn Năm','Bàn xoay kéo cả sân thành một chiếc bình khổng lồ, đóng nắp rồi nổi lửa.','bao','xoan',['#e88a54','#6ac8a8','#ffffff'],'Vào lò nào!',{o:3,ch:1.2}],
'x-vuc-tham':V=>['Nơi Ánh Sáng Bỏ Cuộc','Mọi thứ rơi về một điểm: âm thanh, ánh sáng, cả lời xin tha.','vung','not',['#b8ff5a','#0a080e','#f0ffd8'],'Chìm xuống tận cùng!',{nen:'#0a1206',o:8,ch:1.4}],
'x-chua-rong':V=>['Cánh Cửa Không Có Bên Kia','Mở cánh cửa dẫn tới nơi chưa từng tồn tại, rồi khép lại.','bien','vongxoay',['#ff6a9a','#f0e8d8','#4a1a3a'],'Mời bước qua!',{o:14,ch:1.5}]
});
Object.assign(KET_LIEU.B,{
'x-da-ky':V=>['Hồi Trống Cuối Cùng','goiQuan','trangdem',{o:3,nen:['#1fe6bc','#0a4a40','#c4ffee'],p:'lenh',p2:'bo',va:2.95,quan:[['qc-dai-tuong',{k:1.85,f:-1.7,s:-1.5,t0:.7,lao:.62,p:'bo',xoay:.85}],['qc-si',{k:1.25,f:-3,s:-.2,t0:.95,lao:.7,tre:-.12,p:'chem',xoay:.7}],['qc-ma',{k:1.05,f:-.1,s:-2.9,t0:1.1,lao:.75,tre:-.2,don:'dam',xoay:.35}]],truoc:(L,Q,P)=>{L(.55,()=>{const q=Q(1.7,0,-.4);TRONG.mat(LOP_RIENG.Z.X,q[0],q[1]+.03,q[2],5.4,3.4,0,.8)});for(let i=0;i<4;i++)L(.75+i*.42,()=>{const q=Q(0,0,0),X=LOP_RIENG.Z.X;X.am('gam',{x:q[0],z:q[2]},1,{p:.6-.06*i});X.ring(q[0],q[1]+.08,q[2],i%2?'#d8bd84':'#1fe6bc',5.2,.6);X.shake(.4)});for(let i=0;i<9;i++)L(.8+i*.09,()=>{const q=Q(-2.6+.75*i,0,-3.1+.5*Math.abs(i-4)*.4);TRONG.lua(LOP_RIENG.Z.X,q[0],q[1],q[2],1.5+.4*(i%3),2.2)});L(1.75,()=>{const q=P(0,0,0);QUAN_DOAN.vay(q[0],q[1],q[2],{n:26,R:2.6,c:'#1fe6bc',lau:1.5})})},cuoi:p=>{const X=LOP_RIENG.Z.X;TRONG.mat(X,p[0],p[1]+.05,p[2],3.4,1.4);for(let i=0;i<10;i++){const g=i*.628;TRONG.lua(X,p[0]+Math.cos(g)*1.7,p[1],p[2]+Math.sin(g)*1.7,1.7,1.2)}},chu:'HẾT HỒI TRỐNG'}],
'x-tram-ca':V=>['Tắt Đèn, Hết Truyện','linhvuc','trangdem',{chu:'HẾT ĐÈN',o:3}],
'x-bach-lac':V=>['Lá Bài Cuối','mua','hoa',{o:7,n:22,k:1.5,vat:(b,i)=>{b.box('#f6f2e4',0,0,0,.34,.02,.52);for(const s of[-1,1]){b.box(['#2aa88a','#c8783a'][i%2],0,s*.012,0,.27,.012,.44);b.add(V.U.oct||V.U.box,'#ffd89a',0,s*.02,0,.07,.012,.11)}},lon:1,chu:'LÁ CUỐI'}],
'x-moc-tinh':V=>['Sao Rơi Giữa Trưa','quyen','mayre',{k:12,o:3,chu:'SAO RƠI'}],
'x-kim-giay':V=>['Hết Giờ','set','trangdem',{o:4,chu:'HẾT GIỜ'}],
'x-suong-mai':V=>['Ngủ Đông','bang','trangdem',{o:11,chu:'NGỦ ĐÔNG'}],
'x-kinh-lam':V=>['Vỡ Tan Tấm Gương','no','trangdem',{o:13,kinh:1,chu:'VỠ GƯƠNG'}],
'x-con-thoi':V=>['Đường May Cuối','xe','trangdem',{o:4,chu:'CẮT CHỈ'}],
'x-tu-trong':V=>['Tan Hội','quyen','lua',{k:14,o:9,chu:'TÙNG!'}],
'x-co-gom':V=>['Ra Lò','hut','lua',{o:3,chu:'RA LÒ'}],
'x-vuc-tham':V=>['Đáy','hut','trangdem',{o:8,rach:1,chu:'CHẠM ĐÁY'}],
'x-chua-rong':V=>['Khép Cửa','xe','trangdem',{o:14,tron:1,R:3,chu:'KHÉP CỬA'}]
});
Object.assign(KET_LIEU.RACH,{'x-con-thoi':{},'x-chua-rong':{},'x-vuc-tham':{}});
