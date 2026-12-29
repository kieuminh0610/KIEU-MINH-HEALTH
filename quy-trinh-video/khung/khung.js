// Thư viện vẽ và máy dựng dùng chung cho mọi video. Biến có sẵn: NHAC (xuat/loi.json), CANH (canh.js).
const W=1080,H=1920,FPS=30,DUR=NHAC.thoi_luong,BAR=NHAC.o_nhip,BEAT=BAR/4;
const cv=document.getElementById('stage'),X=cv.getContext('2d');
const C={jade:'#1f8f7a',deep:'#0f5a50',mint:'#cfeae2',cream:'#fbf3e4',amber:'#e9a24a',ink:'#23403a',wood:'#b57b4c',wood2:'#96613a',skin:'#e8b48e',hair:'#33261f',grey:'#b9b5ae'};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),es=x=>{x=cl(x);return x*x*(3-2*x)},pr=(t,a,b)=>es((t-a)/(b-a)),lp=(a,b,k)=>a+(b-a)*k;
const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
function el(c,x,y,a,b,f,rot=0){c.beginPath();c.ellipse(x,y,a,b,rot,0,7);c.fillStyle=f;c.fill()}
function poly(c,p,f){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fillStyle=f;c.fill()}
function gr(c,y0,y1,...s){const g=c.createLinearGradient(0,y0,0,y1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g}
function glow(c,x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function line(c,p,w,col){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.stroke()}
function txt(c,s,x,y,size,col,{font='Lora',wt=700,al='center'}={}){c.font=`${wt} ${size}px ${font}`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)}
function leafBall(c,x,y,r,col,seed,t){for(let i=0;i<9;i++){const a=i/9*6.28+seed,d=r*.55;el(c,x+Math.cos(a)*d+Math.sin(t*.9+seed+i)*r*.02,y+Math.sin(a)*d*.8,r*.55,r*.5,col)}el(c,x,y,r*.75,r*.68,col)}
function tree(c,x,y,s,col,col2,seed,t){poly(c,[[x-16*s,y],[x+16*s,y],[x+9*s,y-330*s],[x-9*s,y-330*s]],'#7a5638');leafBall(c,x,y-430*s,170*s,col,seed,t);leafBall(c,x-35*s,y-470*s,100*s,col2,seed+2,t)}
function plant(c,x,y,s,t){for(let i=-3;i<=3;i++){c.save();c.translate(x,y-70*s);c.rotate(i*.3+Math.sin(t*1.1+i)*.02);el(c,0,-95*s,20*s,100*s,i%2?C.jade:C.deep);c.restore()}poly(c,[[x-62*s,y-85*s],[x+62*s,y-85*s],[x+46*s,y+25*s],[x-46*s,y+25*s]],'#c9694a');rr(c,x-70*s,y-100*s,140*s,28*s,8*s,'#b85c3f')}
// person seen from behind, feet at (x,y); height ~ 620*s
function back(c,x,y,s,o,t){const ph=t*o.sp*6.28+(o.ph||0),sw=Math.sin(ph),bob=Math.abs(Math.cos(ph))*7;c.save();c.translate(x,y);c.scale(s,s);
 el(c,0,4,120,20,'rgba(40,40,20,.22)');
 for(const d of[-1,1]){const up=Math.max(0,d*sw)*42;line(c,[[d*34,-300],[d*36,-160-up*.35],[d*34,-34-up]],o.skirt?40:58,o.skirt?o.skin||C.skin:o.pants);rr(c,d*34-28,-32-up,56,30,14,'#6b4a34')}
 c.translate(sw*3,-bob);
 if(o.skirt)poly(c,[[-74,-330],[74,-330],[104,-130],[-104,-130]],o.pants);
 for(const d of[-1,1]){const a=d*sw*10;if(o.hand===d)line(c,[[d*82,-500],[d*112,-400],[d*138,-300]],36,o.shirt),el(c,d*140,-288,19,19,C.skin);
  else{line(c,[[d*82,-500],[d*106,-400],[d*102+a*.4,-318-Math.abs(a)]],36,o.shirt);line(c,[[d*102+a*.4,-318-Math.abs(a)],[d*98+a*.5,-278-Math.abs(a)]],26,C.skin)}}
 c.beginPath();c.moveTo(-60,-540);c.quadraticCurveTo(-106,-530,-100,-470);c.lineTo(-80,-290);c.quadraticCurveTo(0,-272,80,-290);c.lineTo(100,-470);c.quadraticCurveTo(106,-530,60,-540);c.closePath();c.fillStyle=o.shirt;c.fill();
 rr(c,-23,-580,46,54,16,C.skin);el(c,-60,-628,11,17,C.skin);el(c,60,-628,11,17,C.skin);el(c,0,-636,62,70,o.hair);
 if(o.bun)el(c,0,-690,34,30,o.hair);if(o.long)rr(c,-54,-640,108,140,44,o.hair);if(o.tail)rr(c,-15,-640,30,120,15,o.hair);
 if(o.hat){el(c,0,-664,112,26,'#e6cf9c');poly(c,[[-104,-668],[104,-668],[0,-752]],'#f0dcae')}
 c.restore()}
function bowl(c,x,y,s,fill,col='#fff'){if(fill)el(c,x,y,88*s,30*s,fill);c.beginPath();c.moveTo(x-100*s,y);c.quadraticCurveTo(x-80*s,y+100*s,x-38*s,y+104*s);c.lineTo(x+38*s,y+104*s);c.quadraticCurveTo(x+80*s,y+100*s,x+100*s,y);c.quadraticCurveTo(x,y+38*s,x-100*s,y);c.fillStyle=col;c.fill();line(c,[[x-84*s,y+38*s],[x+84*s,y+38*s]],7*s,C.jade)}


// ---- Máy dựng: thẻ chữ, máy quay, màu phim, nhịp nhạc ----
// Vùng an toàn chung cho TikTok, Shorts, Reels: chữ nằm trong y 120-1590, x 60-960 nếu là chữ quan trọng.
const kieu=t=>NHAC.kieu[Math.max(0,Math.min(NHAC.kieu.length-1,Math.floor(t/BAR+1e-6)))];
const nhip=t=>{if(kieu(t)[0]!='san')return 0;const u=(t%BEAT)/BEAT;return Math.exp(-5*u)};
const CAO_TRAO=NHAC.kieu.map((k,i)=>k[0]=='san'&&(i==0||NHAC.kieu[i-1][0]!='san')?i*BAR:-1).filter(x=>x>=0);
function the_chu(c,s,t){if(!s.tieu_de)return;const L=s.tieu_de,size=s.co||72,y=s.y||290,k=pr(t,.12,.55);if(!k)return;c.save();c.globalAlpha*=k;c.translate(0,(1-k)*30);c.font=`700 ${size}px Lora`;
 const w=Math.max(...L.map(l=>c.measureText(l).width));if(w>960)throw new Error('Tiêu đề quá rộng: '+L.join(' / '));const h=L.length*size*1.26+60;rr(c,W/2-w/2-50,y-h/2,w+100,h,36,'rgba(255,250,240,.93)');L.forEach((l,i)=>txt(c,l,W/2,y+(i-(L.length-1)/2)*size*1.26,size,s.mau||C.ink));c.restore()}
function ve_canh(c,i,t){const s=CANH[i],d=(CANH[i+1]?CANH[i+1].o:NHAC.kieu.length)*BAR-s.o*BAR,k=s.may||{},u=es(cl(t/d));
 const z=lp(...(k.zoom||[1.1,1.17]),u)*(1+.014*(s.dung_yen?0:nhip(t+s.o*BAR))),x=lp(...(k.x||[0,0]),u),y=lp(...(k.y||[-95,-95]),u);
 c.save();c.translate(540+x,960+y);c.scale(z,z);c.translate(-540,-960);s.ve(c,t,d);c.restore();return s}
function mau_phim(c,t){const san=kieu(t)[0]=='san';
 const g=c.createRadialGradient(540,900,560,540,960,1240);g.addColorStop(0,'rgba(20,30,25,0)');g.addColorStop(1,san?'rgba(10,40,45,.42)':'rgba(40,20,10,.36)');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.save();c.globalCompositeOperation='screen';const lx=540+Math.sin(t*.23)*620;glow(c,lx,120,760,san?'rgba(70,190,170,.20)':'rgba(255,170,80,.20)');
 if(san){const b=nhip(t);for(let i=0;i<3;i++){const a=Math.sin(t*.7+i*2.1)*.5;c.save();c.translate(200+i*340,-60);c.rotate(a);const q=c.createLinearGradient(0,0,0,1300);q.addColorStop(0,`rgba(${['255,190,90','90,230,200','255,140,120'][i]},${.10+.10*b})`);q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.beginPath();c.moveTo(-14,0);c.lineTo(14,0);c.lineTo(190,1300);c.lineTo(-190,1300);c.fill();c.restore()}}
 for(let i=0;i<16;i++){const v=(rnd(i)+t*(san?.07:.025)*(1+rnd(i+5)))%1,x=rnd(i+40)*W+Math.sin(t*.5+i)*50;glow(c,x,H-v*H,10+rnd(i+70)*22,`rgba(255,225,160,${(.35*Math.sin(v*3.14)).toFixed(3)})`)}
 c.restore()}
const PHU_Y=1455;
function phu_de(c,t){const s=NHAC.loi.find(s=>t>=s.a-.2&&t<s.b);if(!s)return;c.save();c.globalAlpha=cl(Math.min((t-s.a+.2)/.15,(s.b-t)/.1));const F=54;c.font=`700 ${F}px BVP`;
 const sp=c.measureText(' ').width;let cut=s.w.findIndex(w=>/[,;:]$/.test(w[1]))+1;if(!cut||cut==s.w.length)cut=Math.ceil(s.w.length/2);const rows=[s.w.slice(0,cut),s.w.slice(cut)].filter(r=>r.length);
 const rw=rows.map(r=>r.reduce((a,w)=>a+c.measureText(w[1]).width+sp,-sp)),w=Math.max(...rw)+90,h=rows.length*74+40;if(w>900)throw new Error('Phụ đề quá rộng: '+s.w.map(q=>q[1]).join(' '));
 rr(c,W/2-w/2,PHU_Y-h/2,w,h,30,'rgba(12,42,37,.88)');rows.forEach((r,k)=>{let x=W/2-rw[k]/2;const y=PHU_Y+(k-(rows.length-1)/2)*74+2;for(const[a,q]of r){const on=t>=a;txt(c,q,x,y,F,on?'#ffd98a':'#ffffff',{font:'BVP',wt:700,al:'left'});x+=c.measureText(q).width+sp}});c.restore()}
const off=new OffscreenCanvas(W,H),O=off.getContext('2d');
const hat=new OffscreenCanvas(W,H);{const g=hat.getContext('2d');for(let i=0;i<26000;i++){g.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(80,50,20,.05)';g.fillRect(rnd(i)*W,rnd(i+.5)*H,3,3)}}
window.draw=(n,phu=true)=>{const t=n/FPS;let i=0;while(CANH[i+1]&&t>=CANH[i+1].o*BAR-1e-6)i++;const t0=CANH[i].o*BAR,s=CANH[i],het=CANH[i+1]?CANH[i+1].o*BAR:DUR;X.globalAlpha=1;ve_canh(X,i,t-t0);
 // chuyển cảnh: hòa mờ ở đoạn phim/mộc, cắt đúng phách khi vào hoặc đang ở nhạc sàn
 const cat=CANH[i+1]&&kieu(het)[0]=='san',F=.35;let mo=0;if(CANH[i+1]&&!cat&&het-t<F){O.globalAlpha=1;ve_canh(O,i+1,0);mo=es(1-(het-t)/F);X.globalAlpha=mo;X.drawImage(off,0,0);X.globalAlpha=1}
 X.drawImage(hat,0,0);if(!s.dung_yen)mau_phim(X,t);
 X.save();X.globalAlpha=1-mo;the_chu(X,s,t-t0);X.restore();
 if(s.chu)s.chu(X,t-t0,1-mo);
 if(phu)phu_de(X,t);
 // một lần lóe sáng nhẹ lúc vào cao trào; không nhấp nháy liên tục để an toàn cho người nhạy cảm ánh sáng
 const c0=CAO_TRAO[0];if(c0!==undefined&&t>=c0&&t<c0+.45){X.fillStyle=`rgba(255,246,222,${(.5*(1-(t-c0)/.45)**2).toFixed(3)})`;X.fillRect(0,0,W,H)}
 if(t>DUR-.6){X.fillStyle=`rgba(251,243,228,${cl((t-DUR+.6)/.6)})`;X.fillRect(0,0,W,H)}};
window.grab=async(n,phu)=>{draw(n,phu);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.95));const a=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode(...a.subarray(i,i+32768));return btoa(s)};
