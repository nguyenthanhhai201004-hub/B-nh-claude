/* Nhân vật ngoài đội: không có nhà, không đi lại. Chỉ ra bên võ đài khi được gọi vào trận hoặc được tìm tên, xong việc thì rời bản đồ (buocPhu trong hanh-vi.js).
   v: k mã hình, x z chỗ hiện ra cạnh võ đài, a người thật đang ở ngoài, an đang là người của văn phòng */
const CUDAN=()=>{const o=new Map(),L=[];for(const[n,ks]of NHOM)for(const k of ks){if(anDang(k)||o.has(k))continue;const i=L.length,v={k,x:40+(i%9)*1.7,z:45.2+(i%2)*.8,r:Math.PI,i,q:null,vung:n,a:null,an:0};o.set(k,v);L.push(v)}return{L,theo:k=>o.get((k||'').replace(/^n-/,''))}};
