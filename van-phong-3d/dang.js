/* Dạng: gom các phiên bản của cùng một nhân vật về một mục, đổi qua lại bằng ô "Dạng" hoặc phím 5.
   Mỗi dạng: [mã hình, tên dạng, mã bộ chiêu]. Có mã bộ chiêu = chỉ đổi hình, giữ chiêu; không có = mã hình cũng là bộ chiêu riêng. */
const DANG=[
 [['truong-ban-hang','Goku thường'],['x-goku-ssj','Siêu Saiyan','truong-ban-hang'],['x-goku-ssb','Siêu Saiyan Lam','truong-ban-hang'],['x-goku-ui','Bản Năng Vô Cực','truong-ban-hang']],
 [['x-vegeta','Vegeta thường'],['x-vegeta-ssj','Siêu Saiyan','x-vegeta'],['x-vegeta-ssb','Siêu Saiyan Lam','x-vegeta']],
 [['x-gohan','Gohan thường'],['x-gohan-ssj','Siêu Saiyan','x-gohan']],
 [['x-goten','Goten thường'],['x-goten-ssj','Siêu Saiyan','x-goten']],
 [['x-trunks','Trunks nhí'],['x-trunks-ssj','Trunks nhí Siêu Saiyan','x-trunks'],['x-trunks-tuong-lai','Trunks tương lai'],['x-trunks-tl-ssj','Trunks tương lai Siêu Saiyan','x-trunks-tuong-lai']],
 [['x-frieza','Frieza dạng cuối'],['x-frieza-vang','Frieza Hoàng Kim','x-frieza']],
 [['x-broly','Broly thường'],['x-broly-lssj','Siêu Saiyan huyền thoại','x-broly']],
 [['x-vegito','Vegito thường'],['x-vegito-ssb','Siêu Saiyan Lam','x-vegito']],
 [['x-turbo','Bà Lão Tốc Độ'],['x-meo-turbo','Mèo thần tài']],
 [['don-hang','Eren'],['x-eren-titan','Titan Tiến Công','don-hang'],['x-eren-bua','Titan Búa Chiến','don-hang'],['x-eren-thuy-to','Titan Thủy Tổ','don-hang']],
 [['x-reiner','Reiner'],['x-reiner-titan','Titan Thiết Giáp','x-reiner']],
 [['x-annie','Annie'],['x-annie-titan','Titan Nữ Hình','x-annie']],
 [['x-armin','Armin'],['x-armin-titan','Titan Đại Hình','x-armin']],
 [['x-zeke','Zeke'],['x-zeke-titan','Titan Quái Thú','x-zeke']],
 [['x-pieck','Pieck'],['x-pieck-titan','Titan Xe Tải','x-pieck']],
 [['x-falco','Falco'],['x-falco-titan','Titan Hàm có cánh','x-falco']],
 [['x-la-phong','La Phong'],['x-la-phong-giap','Giáp bạc có cánh (đoán)','x-la-phong'],['x-la-phong-vong','Giáp vòng bảy màu','x-la-phong'],['x-la-phong-kim','Kim Giác Cự Thú','x-la-phong']],
 [['x-tan-muc','Áo trắng Tàn Lão Thôn'],['x-tan-muc-long','Áo xanh khoác lông','x-tan-muc'],['x-tan-muc-gam','Áo gấm nâu','x-tan-muc']],
 [['x-ngu-sac','Đỏ'],['x-ngu-sac-luc','Lục','x-ngu-sac'],['x-ngu-sac-tu','Tím bạc','x-ngu-sac'],['x-ngu-sac-lam','Lam','x-ngu-sac'],['x-ngu-sac-kim','Vàng','x-ngu-sac']],
 [['x-xich-de','Áo đỏ'],['x-kim-de','Thân vàng','x-xich-de']]];
const nhomDang=k=>{k=(k||'').replace(/^n-/,'');return DANG.find(l=>l.some(q=>q[0]===k))};
/* Mã bị gom: không hiện riêng trong danh sách chọn */
const anDang=k=>{const l=nhomDang(k);return!!l&&l[0][0]!==k};
/* Vũ khí riêng của dạng: [hàm dựng, màu vệt] */
const DANG_VK={'x-la-phong-vong':[(b,lv)=>lv(b,.95,.075,'#ffc82a','#5a3aa8','#c88aff'),'#ffd84a'],'x-la-phong-giap':[(b,lv)=>lv(b,1,.05,'#dfe6f2','#8a1c2c','#3a4250'),'#ff5a6a']};
