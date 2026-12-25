/* Chơi trên điện thoại: phủ kín màn hình và nằm ngang.
   Trình duyệt cho khóa hướng thì khóa hướng thật; không cho thì tự xoay cả trang 90 độ bằng CSS, rồi đổi tọa độ chạm, khung đo và điều kiện @media theo chiều mới.
   MAN.cham: máy cảm ứng. MAN.ngang(true/false): muốn nằm ngang hay không. MAN.xoay: trang đang tự xoay */
const MAN=(()=>{
const G=document.documentElement,cham=matchMedia('(pointer:coarse)').matches,M={cham,muon:false,xoay:false,bao:null};G.classList.toggle('cham',cham);
const doc=()=>innerHeight>innerWidth*1.05;M.w=()=>M.xoay?innerHeight:innerWidth;M.h=()=>M.xoay?innerWidth:innerHeight;
/* @media theo cỡ khung: khi tự xoay thì xét với chiều rộng, chiều cao đã đổi chỗ */
const LUAT=new Map(),dung=q=>q.split(/\s+and\s+/).every(s=>{const m=s.match(/(max|min)-(width|height)\s*:\s*([\d.]+)px/);if(!m)return true;const v=m[2]==='width'?M.w():M.h();return m[1]==='max'?v<=+m[3]:v>=+m[3]});
const media=()=>{if(!LUAT.size)for(const s of document.styleSheets){let R;try{R=s.cssRules}catch(e){continue}for(const r of R||[])if(r.media&&/(width|height)/.test(r.media.mediaText)&&!r.href)LUAT.set(r,r.media.mediaText)}for(const[r,q]of LUAT)r.media.mediaText=M.xoay?(dung(q)?'all':'not all'):q};
const xet=()=>{const a=document.activeElement;G.style.setProperty('--W',innerWidth+'px');G.style.setProperty('--H',innerHeight+'px');if(!(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.type!=='checkbox')){const x=M.muon&&doc();if(x!==M.xoay){M.xoay=x;G.classList.toggle('xoay',x);media();M.bao&&M.bao(x);dispatchEvent(new Event('man-xoay'));return}}if(M.xoay)media()};
/* tọa độ chạm: màn hình (x,y) thành (y, rộng - x) của trang đã xoay */
for(const k of['pointerdown','pointermove','pointerup','pointercancel','click','dblclick','contextmenu','wheel','mousemove'])addEventListener(k,e=>{if(!M.xoay||e.daXoay)return;const x=e.clientX,y=e.clientY;try{Object.defineProperties(e,{clientX:{value:y},clientY:{value:innerWidth-x},daXoay:{value:1}})}catch(z){}},{capture:true,passive:true});
const goc=Element.prototype.getBoundingClientRect;Element.prototype.getBoundingClientRect=function(){const r=goc.call(this);return M.xoay?new DOMRect(r.top,innerWidth-r.right,r.height,r.width):r};
addEventListener('resize',xet);screen.orientation&&screen.orientation.addEventListener&&screen.orientation.addEventListener('change',()=>setTimeout(xet,60));
/* iPhone: chặn véo và chạm đúp làm phóng cả trang */
for(const k of['gesturestart','gesturechange'])document.addEventListener(k,e=>e.preventDefault(),{passive:false});
/* trả về: 'khoa' khóa hướng thật, 'xoay' tự xoay trang, 'san' máy đang nằm ngang sẵn, 'doc' đã trả về dọc */
M.ngang=async v=>{M.muon=v;const o=screen.orientation;if(!v){try{o&&o.unlock&&o.unlock()}catch(e){}xet();return'doc'}if(!doc()){xet();return'san'}let kh=false;if(cham&&o&&o.lock)try{kh=await Promise.race([o.lock('landscape').then(()=>true),new Promise(r=>setTimeout(r,900,false))])}catch(e){}if(kh)for(let i=0;i<8&&doc();i++)await new Promise(r=>setTimeout(r,70));if(!M.muon)return'doc';xet();return M.xoay?'xoay':'khoa'};
xet();return M})();
