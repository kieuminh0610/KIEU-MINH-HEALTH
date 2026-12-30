// Cảnh của video "Khoai có tính là rau không?". Mỗi hàm vẽ nhận (c, t giây trong cảnh, d độ dài cảnh).
// Chữ dưới: tối đa hai dòng, cỡ lớn cho người lớn tuổi dễ đọc.
const duoi=(L,tu=.9,co=54)=>(c,t,mo)=>{const k=pr(t,tu,tu+.45);if(!k)return;c.save();c.globalAlpha*=k*mo;c.font=`700 ${co}px BVP`;const w=Math.max(...L.map(l=>c.measureText(l).width));if(w>860)throw new Error('Chữ dưới quá rộng: '+L.join(' / '));const h=L.length*co*1.36+44;
 rr(c,W/2-w/2-45,PHU_Y-h/2,w+90,h,30,'rgba(12,42,37,.9)');L.forEach((l,i)=>txt(c,l,W/2,PHU_Y+(i-(L.length-1)/2)*co*1.36+2,co,'#fff',{font:'BVP',wt:700}));c.restore()};
const khoai=(c,x,y,s,kieu,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
 if(kieu=='lang'){c.beginPath();c.moveTo(-105,6);c.quadraticCurveTo(-55,-62,30,-48);c.quadraticCurveTo(92,-34,112,4);c.quadraticCurveTo(50,56,-20,46);c.quadraticCurveTo(-72,38,-105,6);c.fillStyle='#a5485a';c.fill();el(c,-5,-18,58,12,'rgba(255,255,255,.14)');for(const[a,b]of[[-45,6],[10,20],[52,-8]])line(c,[[a,b],[a+20,b+3]],4,'#7f3344')}
 else{el(c,0,0,78,56,'#d6ab6a');el(c,-14,-18,42,16,'rgba(255,255,255,.2)');for(const[a,b]of[[-32,10],[14,-8],[36,18],[-4,28]])el(c,a,b,5,4,'#a87c42')}c.restore()};
const dia=(c,x,y,s)=>{el(c,x,y+12*s,235*s,66*s,'rgba(80,40,10,.25)');el(c,x,y,230*s,64*s,'#fff');el(c,x,y-4*s,182*s,46*s,'#eef0e6')};
const rau=(c,x,y,s,k=1)=>{c.save();c.translate(x,y);c.scale(s,s);const n=26;for(let i=0;i<n*k;i++){const a=rnd(i)*6.28,r=Math.sqrt(rnd(i+50)),px=Math.cos(a)*r*150,py=Math.sin(a)*r*30-22-(1-r)*42;line(c,[[px-26,py+12],[px+20,py-6]],7,'#8fcf8d');el(c,px+16,py-6,36,14,['#2f9a5f','#1f8f7a','#4fae7c','#3a8f4f'][i%4],rnd(i+9)*1.4-.7)}c.restore()};
const khoiBay=(c,x,y,t)=>{for(let i=0;i<3;i++){const u=(t*.35+i/3)%1;c.save();c.globalAlpha*=Math.sin(u*3.14)*.5;line(c,Array.from({length:12},(_,k)=>[x-40+i*40+Math.sin(k*.6+t*2+i)*11,y-u*70-k*8]),7,'#fff');c.restore()}};
// người ngồi nhìn thẳng, gốc tọa độ ở ngang ngực
const nguoi=(c,x,y,s,o,t)=>{c.save();c.translate(x,y+Math.sin(t*1.4+(o.ph||0))*4);c.scale(s,s);
 rr(c,-26,-418,52,80,20,'#dca27c');c.beginPath();c.moveTo(-60,-360);c.quadraticCurveTo(-138,-345,-142,-250);c.lineTo(-120,160);c.lineTo(120,160);c.lineTo(142,-250);c.quadraticCurveTo(138,-345,60,-360);c.quadraticCurveTo(0,-318,-60,-360);c.fillStyle=o.ao;c.fill();
 c.save();c.translate(0,-452);c.rotate(Math.sin(t*1.1+(o.ph||0))*.03);c.translate(0,452);
 if(o.bui)el(c,0,-562,45,40,o.toc);el(c,0,-470,86,94,o.toc);el(c,0,-452,70,80,C.skin);
 if(o.nam){c.beginPath();c.moveTo(-74,-470);c.quadraticCurveTo(-60,-545,0,-545);c.quadraticCurveTo(60,-545,74,-470);c.quadraticCurveTo(0,-515,-74,-470);c.fillStyle=o.toc;c.fill()}
 else for(const d of[-1,1]){c.beginPath();c.moveTo(d*74,-452);c.quadraticCurveTo(d*69,-535,-d*5,-531);c.quadraticCurveTo(d*35,-495,d*74,-452);c.fillStyle=o.toc;c.fill()}
 const bl=((t+(o.ph||0))%3.1)>2.95;for(const d of[-1,1]){if(bl)line(c,[[d*27-9,-450],[d*27+9,-450]],5,C.hair);else el(c,d*27+(o.nhin||0),-450,7,9,C.hair);el(c,d*42,-420,15,9,'rgba(226,120,100,.4)');line(c,[[d*18,-479],[d*38,-476]],5,o.toc);if(o.kinh){c.beginPath();c.arc(d*28,-450,22,0,7);c.lineWidth=4;c.strokeStyle='#6b5648';c.stroke()}}
 if(o.kinh)line(c,[[-6,-452],[6,-452]],4,'#6b5648');
 c.beginPath();c.arc(0,-426,20,.35,2.8);c.lineWidth=6;c.strokeStyle='#b4553f';c.lineCap='round';c.stroke();c.restore();c.restore()};
const phong=c=>{c.fillStyle=gr(c,0,1300,'#f0d3a6','#f7e4c4');c.fillRect(-100,-100,W+200,H+200);rr(c,90,500,250,330,18,'#8a5c3a');rr(c,108,518,214,294,8,gr(c,518,812,'#3f6f86','#e8a06a'));rr(c,208,518,12,294,0,'#8a5c3a');
 line(c,[[540,-80],[540,400]],6,'#5a3d28');glow(c,540,560,600,'rgba(255,226,150,.5)');poly(c,[[440,500],[640,500],[590,400],[490,400]],C.deep);el(c,540,500,100,16,'#fff0bd')};
const ban=c=>{c.fillStyle='#c9966a';c.fillRect(-100,1480,W+200,600);el(c,540,1345,640,165,'#8a5836');el(c,540,1318,640,165,C.wood);el(c,540,1311,590,140,'#c58a58')};
const BA={ao:'#b9846b',toc:'#cfcbc4',bui:1,kinh:1,ph:1},ME={ao:C.jade,toc:C.hair,bui:1},BO={ao:'#5f7f8e',toc:'#4a4440',nam:1,ph:2.1};
const moDau=(c,t)=>{phong(c);nguoi(c,235,1180,.92,{...BA,nhin:4},t);nguoi(c,845,1180,.95,{...BO,nhin:-4},t);nguoi(c,540,1165,1.02,ME,t);ban(c);
 bowl(c,225,1300,.75,'#fffef8');bowl(c,860,1300,.75,'#fffef8');dia(c,540,1310,.98);khoai(c,455,1285,.85,'lang',-.15);khoai(c,620,1290,.9,'tay',.1);khoai(c,540,1240,.85,'lang',.12);khoiBay(c,540,1180,t)};
const traLoi=(c,t)=>{c.fillStyle=gr(c,0,H,'#fbe9c9','#f7dcae');c.fillRect(0,0,W,H);el(c,540,880,430,430,'rgba(255,255,255,.4)');
 const A=[['lang',330,720,1.35,-.2,'Khoai lang'],['tay',760,720,1.5,.12,'Khoai tây'],['san',330,1060,1.2,.05,'Khoai mì (sắn)'],['mon',760,1060,1.4,-.1,'Khoai môn']];
 A.forEach(([k,x,y,s,r,n],i)=>{const p=pr(t,.15+i*.22,.6+i*.22);c.save();c.globalAlpha*=p;c.translate(x,y+(1-p)*40);rr(c,-185,-140,370,290,36,'rgba(255,253,247,.92)');
  if(k=='san'){c.save();c.rotate(-.12);rr(c,-130,-62,260,72,36,'#7a4f35');for(let j=0;j<5;j++)line(c,[[-85+j*42,-52],[-78+j*42,-2]],4,'#5e3b27');el(c,122,-26,22,34,'#fdf6e6');c.restore()}
  else if(k=='mon'){el(c,0,-30,80,66,'#8a6a55');for(let j=0;j<4;j++){c.beginPath();c.ellipse(0,-66+j*24,58+Math.min(j,2)*9,10,0,.2,2.9);c.lineWidth=5;c.strokeStyle='#6b4f3e';c.stroke()}el(c,0,-92,18,9,'#5aae8d')}
  else khoai(c,0,-30,s*.95,k,r);txt(c,n,0,100,42,C.ink,{font:'BVP',wt:700});c.restore()})};
const namPhan=(c,t)=>{c.fillStyle=gr(c,0,H,'#e6f3ec','#f7ecd6');c.fillRect(0,0,W,H);const P=[[290,650],[790,650],[540,885],[290,1120],[790,1120]];
 P.forEach(([x,y],i)=>{const k=pr(t,.25+i*.4,.65+i*.4);if(!k)return;c.save();c.globalAlpha*=k;c.translate(x,y);c.scale(.8+.2*k,.8+.2*k);el(c,0,0,152,118,'rgba(15,90,80,.10)');el(c,0,-6,150,114,'#fff');el(c,0,-6,118,86,'#eef4ec');
  if(i==0)rau(c,0,28,.62);
  if(i==1){for(const[a,b]of[[-42,8],[42,8],[0,-28]]){el(c,a,b,42,40,'#dc5442');el(c,a-12,b-14,10,8,'rgba(255,255,255,.45)');el(c,a,b-36,14,6,'#2f9a5f',.3)}}
  if(i==2){for(const[a,b]of[[-48,0],[4,-26],[50,2],[2,22]]){el(c,a,b,34,28,'#2f9a5f');el(c,a-14,b-14,20,17,'#3fae6e');el(c,a+14,b-16,20,17,'#3a9a58')}}
  if(i==3){for(let j=0;j<4;j++)line(c,[[-70,-30+j*20],[62,-38+j*20]],17,'#e98b3a');for(let j=0;j<3;j++)el(c,78,-34+j*22,16,8,'#4fae7c',-.4)}
  if(i==4){for(const[a,b]of[[-40,6],[38,8],[0,-32]]){el(c,a,b,42,39,'#f0963f');el(c,a+3,b-33,12,6,'#2f9a5f',.4)}}
  c.restore()});};
const themRau=(c,t)=>{phong(c);nguoi(c,235,1180,.92,{...BA,nhin:5},t);nguoi(c,845,1180,.95,{...BO,nhin:-5},t);nguoi(c,540,1165,1.02,ME,t);ban(c);
 bowl(c,190,1290,.7,'#fffef8');bowl(c,890,1290,.7,'#fffef8');const k=pr(t,.35,1.3),y=lp(1090,1290,k);c.save();c.globalAlpha*=pr(t,.2,.6);dia(c,540,y+20,1.12);rau(c,540,y+12,1.12);if(k>.95)khoiBay(c,540,1200,t);c.restore()};
const ruaRau=(c,t)=>{c.fillStyle=gr(c,0,H,'#dff0ea','#fbf3e4');c.fillRect(0,0,W,H);for(let i=0;i<7;i++)for(let j=0;j<6;j++)rr(c,-10+i*160,430+j*130,150,120,8,'rgba(255,255,255,.55)');
 c.fillStyle='#c9966a';c.fillRect(-100,1190,W+200,900);rr(c,110,1165,860,60,20,'#e9eef0');poly(c,[[170,1225],[910,1225],[860,1700],[220,1700]],'#cfd9dd');
 line(c,[[800,1170],[800,640],[770,585],[600,585],[548,625],[548,700]],52,'#aebcc3');line(c,[[790,1150],[790,650]],10,'rgba(255,255,255,.55)');rr(c,515,690,66,34,10,'#8fa0a8');rr(c,850,900,110,34,16,'#8fa0a8');rr(c,800,880,60,70,14,'#aebcc3');
 c.fillStyle='rgba(130,200,222,.75)';c.beginPath();c.moveTo(524,722);c.lineTo(572,722);for(let i=0;i<=20;i++)c.lineTo(576+Math.sin(i*.8-t*14)*5,722+i*18);for(let i=20;i>=0;i--)c.lineTo(520+Math.sin(i*.8-t*14+1)*5,722+i*18);c.fill();
 for(let i=0;i<3;i++){const v=(t*2.2+i/3)%1;line(c,[[538+i*10,735+v*260],[538+i*10,790+v*260]],5,'rgba(255,255,255,.8)')}
 const w=Math.sin(t*3)*7;c.save();c.translate(548+w,1105);for(let i=0;i<13;i++){const a=(i-6)*.17;c.save();c.rotate(a);line(c,[[0,110],[0,-20]],13,'#a8d9a0');el(c,0,-62,34,72,['#2f9a5f','#3fae6e','#1f8f7a'][i%3]);line(c,[[0,-20],[0,-105]],4,'#a8d9a0');c.restore()}c.restore();
 for(const d of[-1,1]){const hx=548+w+d*78,hy=1180;line(c,[[548+d*430,1500],[548+d*250,1330],[hx+d*40,hy+20]],78,C.jade);line(c,[[hx+d*62,hy+42],[hx+d*10,hy]],58,C.skin);for(let i=0;i<3;i++)line(c,[[hx,hy-18+i*24],[hx-d*46,hy-26+i*24]],22,C.skin)}
 for(let i=0;i<14;i++){const v=(t*1.5+rnd(i))%1,a=(rnd(i+3)-.5)*3;el(c,548+a*170*v,1050-90*Math.sin(v*3.14)+v*150,7,9,`rgba(130,200,222,${(1-v).toFixed(2)})`)}};
const ketThuc=(c,t)=>{c.fillStyle=gr(c,-100,1100,'#8fc0cf','#ffe9bd');c.fillRect(-200,-200,1500,2400);glow(c,540,800,640,'rgba(255,240,190,.9)');el(c,540,800,115,115,'#fff3cf');el(c,160,1080,520,170,'#8fbf98');el(c,930,1090,560,190,'#7fb38d');c.fillStyle='#6fa87f';c.fillRect(-200,1090,1500,1000);
 for(let r=0;r<4;r++){const y=1150+r*r*34+r*46,s=.5+r*.22;c.fillStyle='#8b6245';c.fillRect(-200,y+8,1500,26+r*10);for(let i=-1;i<10;i++){const x=i*150*s*1.3+(r%2)*60;for(let j=-2;j<=2;j++){c.save();c.translate(x,y+20);c.rotate(j*.42+Math.sin(t*1.2+i+r)*.04);el(c,0,-34*s,14*s,40*s,j%2?'#3fae6e':'#2f9a5f');c.restore()}}}
 for(const[x,y,s,i]of[[-10,1330,1.5,5],[1090,1330,1.5,6]])tree(c,x,y,s,i%2?'#3d8a6c':'#4c9675',i%2?'#74b57f':'#86c08a',i,t);
 const o={sp:0};back(c,262,1390,.76,{...o,shirt:'#b9846b',pants:'#5a4a44',hair:'#cfcbc4',bun:1,hand:1},t);back(c,455,1400,.82,{...o,shirt:C.jade,pants:'#efe2ca',hair:C.hair,bun:1,hand:1},t);back(c,618,1405,.5,{...o,shirt:'#f0b34e',pants:'#4f7f96',hair:C.hair},t);back(c,790,1400,.88,{...o,shirt:'#5f7f8e',pants:'#46565e',hair:'#4a4440',hand:-1},t)};
// o: ô nhịp bắt đầu. may: máy quay.
const CANH=[
 {o:0, ve:moDau,tieu_de:['Khoai lang, khoai tây','có tính là rau không?'],co:80,y:290,may:{zoom:[1.04,1.14],y:[-40,-70]}},
 {o:2, ve:traLoi,tieu_de:['KHÔNG'],co:128,y:300,mau:'#b8452f',chu:duoi(['Khoai thuộc nhóm tinh bột,','giống như cơm']),may:{zoom:[1,1.03],y:[0,0]}},
 {o:4, ve:namPhan,tieu_de:['Mỗi ngày nên ăn từ','400 g rau và trái cây'],co:80,y:290,chu:duoi(['Khoảng 5 phần','Người từ 10 tuổi trở lên'],1.4),may:{zoom:[1,1.02],y:[0,0]}},
 {o:6, ve:themRau,tieu_de:['Tối nay thử','thêm một đĩa rau'],co:88,y:290,chu:duoi(['Có bệnh thận?','Hỏi bác sĩ trước nhé'],1.6),may:{zoom:[1.04,1.12],y:[-40,-65]}},
 {o:8, ve:ruaRau,tieu_de:['Rửa kỹ dưới','vòi nước chảy'],co:88,y:290,chu:duoi(['Rửa trước khi gọt, cắt']),may:{zoom:[1.02,1.08],y:[0,-20]}},
 {o:10,ve:ketThuc,tieu_de:['Nhà bạn thích','món rau nào nhất?'],co:84,y:290,mau:C.deep,chu:duoi(['Hiểu cơ thể','Sống thuận tự nhiên'],.7),may:{zoom:[1.12,1.04],y:[-70,-40]}}
];
