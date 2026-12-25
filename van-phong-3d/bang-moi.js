/* Tuyệt kỹ độc quyền và màn kết liễu của nhân vật thêm sau. Cách ghi xem đầu tuyet-ky-bang.js và ket-lieu-bang.js */
Object.assign(TUYET_KY.B,{
'k-phong-dien':V=>['Cơn Bão Đầu Tiên','Thả hết dây, cánh diều lớn kéo cả cơn bão xuống sân.','bao','canh',['#3fc27a','#ffe2a0','#ffffff'],'Gió ơi, về đây!',{o:4,nen:'#0e4a4a'}],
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
