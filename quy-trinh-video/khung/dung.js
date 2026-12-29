// Dựng hình. Dùng: node dung.js <thư mục video> thu 2 14.5 ...   (ảnh thử tại các giây)
//                 node dung.js <thư mục video> phim             (toàn bộ, ra xuat/hinh.mp4)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const [,,D,che,...gio]=process.argv,R=path.join(__dirname,'..'),OUT=path.join(D,'xuat');
const b64=p=>fs.readFileSync(p).toString('base64');
const F=(n,w)=>['latin','vietnamese'].map(s=>{const g=n=='BVP'?'be-vietnam-pro':'lora';const u=s=='latin'?'U+0000-00FF,U+2000-206F':'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';return `@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${b64(path.join(R,`node_modules/@fontsource/${g}/files/${g}-${s}-${w}-normal.woff2`))});unicode-range:${u}}`}).join('');
const doc=f=>fs.readFileSync(f,'utf8');
const html=`<html><head><meta charset=utf8><style>${F('Lora',700)}${F('BVP',500)}${F('BVP',600)}${F('BVP',700)}body{margin:0}</style></head><body><canvas id=stage width=1080 height=1920></canvas><script>const NHAC=${doc(path.join(OUT,'loi.json'))};</script><script>${doc(path.join(__dirname,'khung.js'))}</script><script>${doc(path.join(D,'canh.js'))}</script></body></html>`;
const trang=path.resolve(OUT,'trang.html');fs.writeFileSync(trang,html);
(async()=>{const br=await chromium.launch();
 const mk=async()=>{const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error('LỖI',e.message);process.exit(1)});await p.goto('file://'+trang);await p.evaluate(()=>Promise.all(['700 40px Lora','500 40px BVP','600 40px BVP','700 40px BVP'].map(f=>document.fonts.load(f,'aăơưếộ 115'))));return p};
 const N=Math.round(JSON.parse(doc(path.join(OUT,'loi.json'))).thoi_luong*30);
 if(che=='thu'){const p=await mk();for(const t of gio)fs.writeFileSync(path.join(OUT,`thu_${t}.jpg`),Buffer.from(await p.evaluate(n=>grab(n,true),Math.min(N-1,Math.round(t*30))),'base64'))}
 else if(che=='phim'){const K=4,ps=await Promise.all([...Array(K)].map(mk));const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r','30',path.join(OUT,'hinh.mp4')],{stdio:['pipe','inherit','inherit']});
  for(let n=0;n<N;n+=K){const f=await Promise.all(ps.map((p,k)=>n+k<N?p.evaluate(n=>grab(n,true),n+k):null));for(const x of f)if(x&&!ff.stdin.write(Buffer.from(x,'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();const ma=await new Promise(r=>ff.on('close',r));if(ma)process.exit(ma)}
 else{console.error('Chế độ phải là thu hoặc phim');process.exit(1)}
 await br.close()})().catch(e=>{console.error('LỖI',e.message);process.exit(1)});
