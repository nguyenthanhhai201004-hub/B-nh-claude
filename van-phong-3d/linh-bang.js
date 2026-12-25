/* Bảng Stand (JoJo) và quái thú gọi từ lá bài (Yu-Gi-Oh!). Cách ghi xem đầu linh-thu.js */
Object.assign(LT.QUAI,{
'rong-xanh':{thu:'rong-xanh',n:'Rồng Trắng Mắt Xanh',c:['#6ac8ff','#ffffff'],k:.82,y:.35,p:.8,don:['tia','vo','cau']},
'than-ra':{thu:'than-ra',n:'Thần Rồng Cánh Ra',c:['#ffb82a','#fff4c0'],k:.86,y:.55,p:.62,manh:1.08,don:['lua','tia','vo']},
'slifer':{thu:'slifer',n:'Thiên Không Long Slifer',c:['#ff3a3a','#ffe88a'],k:.8,y:.5,p:.55,manh:1.08,don:['tia','quet','cau']}});
/* mã bộ chiêu: Stand đi kèm */
Object.assign(LT.STAND,{
'k-ao-dai':{h:'st-star',n:'Star Platinum',c:'#a87aff'},
'k-hoang-kim':{h:'st-world',n:'The World',c:'#ffd23a'},
'x-kira':{h:'st-queen',n:'Killer Queen',c:'#ff9ad8'},
'x-diavolo':{h:'st-crimson',n:'King Crimson',c:'#ff4a6a'},
'x-pucci':{h:'st-snake',n:'Whitesnake',c:'#c8b0ff'},
'x-valentine':{h:'st-d4c',n:'D4C',c:'#8ad8f0'},
'x-toru':{h:'st-wonder',n:'Wonder of U',c:'#4ad0c8',k:1.05,y:.04},
'x-josuke':{h:'st-crazy',n:'Crazy Diamond',c:'#ff9ac0'},
'x-okuyasu':{h:'st-hand',n:'The Hand',c:'#5a9aff'},
'x-koichi':{h:'st-echoes',n:'Echoes ACT 3',c:'#7af0b0',k:.95,y:.5,x:.5},
'x-rohan':{h:'st-heaven',n:"Heaven's Door",c:'#ffd87a',k:.95,y:.55,x:.55},
'x-giorno':{h:'st-gold',n:'Gold Experience',c:'#ffd84a'},
'x-bucciarati':{h:'st-sticky',n:'Sticky Fingers',c:'#6a9aff'},
'x-jolyne':{h:'st-stone',n:'Stone Free',c:'#5ae0e8'},
'x-kakyoin':{h:'st-green',n:'Hierophant Green',c:'#4af08a'},
'x-polnareff':{h:'st-chariot',n:'Silver Chariot',c:'#dfe8ff'},
'x-johnny':{h:'st-tusk',n:'Tusk ACT 4',c:'#ff9ad0',k:1.18},
'x-avdol':{h:'st-red',n:"Magician's Red",c:'#ff8a3a'}});

/* ---- Nhân vật gốc: quân bóng của Trầm Ca và bài trời của Bạch Lạc. bong:1 = trồi lên từ vũng bóng tối ---- */
{const c=['#ffb648','#2b8a84'];Object.assign(LT.QUAI,{
'bd-ganh':{h:'bd-ganh',n:'Bóng Gánh',c,k:1.08,bong:1,nhip:1.7,don:Z=>[Z.chem('#ffb648',9,{n:3,R:2.2,c2:'#fff0c0',ho:3,tien:1.2}),Z.loc('#ffb648',9,{n:1,c2:'#2b8a84',ho:3})]},
'bd-trau':{h:'bd-trau',n:'Bóng Trâu',c,k:1.3,bong:1,nhip:2.1,don:Z=>[Z.lao('#ffb648',11,{xa:4.4,day:9}),Z.dat('#ffb648',11,{R:2.8,ch:.5})]},
'bd-co':{h:'bd-co',n:'Bóng Cò',c,k:1.15,y:.35,bong:1,nhip:1.8,don:Z=>[Z.gai('#ffcf7a',9,{c2:'#2b5d63',cao:1.2,r:.1,n:9}),Z.cau('#2b8a84',9,{n:5,xoe:.14,c2:'#ffe7a8',ho:7})]},
'chim-lac':{thu:'chim-lac',n:'Chim Lạc',c:['#56e0c0','#f0b868'],k:.9,y:.75,p:1.25,don:['vo','lua','cau']},
'thuong-luong':{thu:'thuong-luong',n:'Thuồng Luồng',c:['#5ac8f0','#e8fbff'],k:.92,y:.25,p:.7,don:['tia','quet','cau']},
'ong-dung':{h:'bd-ong-dung',n:'Ông Đùng',c:['#7af0c8','#c8d86a'],k:1.85,p:.45,manh:1.08,don:Z=>[Z.dat('#7af0c8',14,{R:3.8,ch:.7}),Z.gai('#8a8f86',13,{c2:'#6f756c',cao:1.8,r:.3,n:8}),Z.roi((b,i)=>{b.add(Z.X.U.mid,'#8a8f86',0,.3,0,.42,.36,.4);b.add(Z.X.U.mid,'#6a9a58',0,.58,0,.3,.12,.3)},14,{c:'#7af0c8',cao:6,R:1.9})]}});
LT.STAND['x-tram-ca']={h:'bd-ganh',n:'Bóng Gánh',c:'#ffb648',k:1.05,y:0,x:.85,z:-.75,day:1.2};
LT.STAND['x-co-gom']={h:'bd-ban-xoay',n:'Bàn Xoay',c:'#6ac8a8',k:1.02,y:.28,x:.95,z:-.7,day:1.4}}
/* ---- Âm binh trống đồng của Lạc Dạ: trồi lên từ vũng tối, đứng sau lưng chủ rồi tự lao vào đánh. Hình thú: quan-co.js, tướng rìu và đại tướng: hinh-19.js ---- */
{const c=['#1fe6bc','#c4ffee'];Object.assign(LT.QUAI,{
'qc-si':{h:'bd-si-co',n:'Tướng Rìu',c,k:1.5,bong:1,p:.7,don:Z=>[Z.chem('#1fe6bc',10,{n:2,R:3.2,c2:'#e4fff8',ho:3,tien:1.3}),Z.lao('#35ffd0',11,{xa:4.4,day:8}),Z.chem('#1fe6bc',11,{n:3,R:2.9,c2:'#d8bd84',ho:1,tien:1})]},
'qc-ma':{thu:'qc-ma',n:'Kỵ Tướng',c,k:1.22,bong:1,p:1,don:['huc','vo','huc']},
'qc-tuong':{thu:'qc-tuong',n:'Tượng Binh',c,k:1.25,bong:1,p:.45,manh:1.05,don:['dap','quet','dap']},
'qc-xe':{thu:'qc-xe',n:'Chiến Xa',c,k:1.25,bong:1,p:.6,don:['huc','quet','huc']},
'qc-dai-tuong':{h:'bd-dai-tuong',n:'Đại Tướng Trống Đồng',c,k:2.15,bong:1,p:.4,manh:1.12,nhip:2.2,don:Z=>[Z.dat('#1fe6bc',14,{R:4.2,ch:.8}),Z.chem('#1fe6bc',13,{n:2,R:4.2,c2:'#e4fff8',ho:3,tien:1.2}),Z.dat('#d8bd84',14,{R:4.4,ch:.8})]}})}
/* ---- Thú của Lăng Tiêu, Hải Triều, An Nguyệt. Hình: thu-luu-ly.js ---- */
{const c=['#8ae8f8','#fff0b8'];Object.assign(LT.QUAI,{
'luu-ly-vuot':{thu:'luu-ly',n:'Lưu Ly Long (khúc ngắn)',c,k:.72,y:.35,p:.95,don:['vo','quet','vo']},
'luu-ly':{thu:'luu-ly',n:'Lưu Ly Long',c,k:.95,y:.45,p:.75,don:['tia','vo','cau','quet']},
'luu-ly-lon':{thu:'luu-ly-thanh',n:'Lưu Ly Long Mang Thành',c,k:1.4,y:.75,p:.5,manh:1.1,don:['tia','cau','lua']},
'ca-trang':{thu:'ca-trang',n:'Cá Voi Trăng',c:['#35c8b0','#ffe6a8'],k:1.05,y:.5,p:.5,don:['huc','cau','huc']},
'voi-trang':{thu:'voi-trang',n:'Voi Trắng Chín Ngà',c:['#a8c0ff','#ffffff'],k:1,p:.5,manh:1.05,don:['dap','huc','quet']}})}
