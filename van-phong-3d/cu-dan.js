/* Cư dân: mỗi nhân vật chưa dùng tới ở trong nhà riêng (nha-rieng.js), không vẽ và không tính toán gì cho tới khi được gọi ra.
   v: k mã hình, x z chỗ đứng trước cửa, a người thật đang ở ngoài, an đang là người của văn phòng */
const CUDAN=()=>{const o=new Map(),L=KHU.nhaDan.map((q,i)=>{const v={k:q.k,x:q.x,z:q.z+2.3,r:0,i,q,vung:q.vung,a:null,an:0};q.v=v;o.set(q.k,v);return v});return{L,theo:k=>o.get((k||'').replace(/^n-/,''))}};
