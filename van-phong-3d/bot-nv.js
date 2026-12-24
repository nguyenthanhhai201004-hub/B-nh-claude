/* Nhân vật phụ ít đóng góp hoặc bị trùng: cất khỏi danh sách, nhà riêng, ô tìm. Hình và chiêu vẫn còn trong mã.
   Muốn gọi lại ai thì xóa mã người đó khỏi đây. */
const BOT_NV=new Set(`
x-dio
k-co-gai-no
x-haganezuka
x-meo-turbo x-serpo
x-kanne x-lawine
x-iharu x-aoi x-haruichi
x-himeno x-kobeni
x-yuri x-fiona
x-connie x-jean
x-aiber x-wedy x-naomi
x-yamaguchi x-sugawara x-futakuchi x-aone
x-corazon x-vivi x-perona x-carrot
x-kiba x-ino x-shino x-tenten x-kankuro x-suigetsu x-karin x-jugo x-kurenai x-asuma
x-pariston x-senritsu x-komugi x-pakunoda x-phinks x-machi x-nobunaga x-mizaistom x-cheadle
x-chaozu x-raditz x-nappa x-vua-vegeta x-chichi x-videl
x-toji-suzuhara
x-doan-dong-ha x-tu-nguyet x-hao-loi x-chan-gia-vuong x-cu-nham
x-duoc-linh x-duoc-tinh-cuc x-duoc-van-quy x-duoc-thien x-duoc-van-hoa x-duoc-dan x-hon-diem x-hon-kinh x-hon-hu-tu x-hon-do x-hon-sat
`.trim().split(/\s+/));
for(const n of NHOM)n[1]=n[1].filter(k=>!BOT_NV.has(k));
