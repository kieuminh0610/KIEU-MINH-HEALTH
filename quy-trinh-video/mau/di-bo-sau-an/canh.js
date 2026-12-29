// Cảnh của video "Đi bộ nhẹ sau bữa ăn". Mỗi hàm vẽ nhận (c, t giây trong cảnh, d độ dài cảnh).
const banAn=(c,t)=>{c.fillStyle=gr(c,0,1300,'#f0d3a6','#f7e4c4');c.fillRect(0,0,W,H);
 rr(c,90,520,330,440,18,'#8a5c3a');rr(c,110,540,290,400,8,gr(c,540,940,'#3f6f86','#e8a06a'));c.save();c.beginPath();c.rect(110,540,290,400);c.clip();el(c,190,900,130,90,'#2b5b52');el(c,340,920,110,100,'#235048');c.restore();rr(c,248,540,14,400,0,'#8a5c3a');
 rr(c,730,560,230,170,12,'#fff8ea');el(c,800,680,70,44,C.jade);el(c,880,690,70,50,C.deep);el(c,890,610,24,24,C.amber);
 c.fillStyle='#c9966a';c.fillRect(0,1500,W,420);
 const up=pr(t,1.5,3.1),wy=lp(1370,1190,up),wx=lp(560,600,pr(t,2.4,4.2));
 // chair
 const cx=lp(560,470,pr(t,1.2,2.6));rr(c,cx-130,1010,30,460,12,C.wood2);rr(c,cx+100,1010,30,460,12,C.wood2);rr(c,cx-130,1020,260,54,20,C.wood2);rr(c,cx-130,1120,260,40,16,C.wood2);
 // woman
 c.save();c.translate(wx,wy);c.rotate(Math.sin(up*3.14)*.05);
 rr(c,-26,-418,52,80,20,'#dca27c');c.beginPath();c.moveTo(-60,-360);c.quadraticCurveTo(-138,-345,-142,-250);c.lineTo(-120,120);c.lineTo(120,120);c.lineTo(142,-250);c.quadraticCurveTo(138,-345,60,-360);c.quadraticCurveTo(0,-318,-60,-360);c.fillStyle=C.jade;c.fill();
 const ay=lp(-60,40,up);for(const d of[-1,1]){line(c,[[d*122,-282],[d*166,-150],[d*lp(120,150,up),ay]],50,'#23997f');el(c,d*lp(120,150,up),ay+18,26,26,C.skin)}
 el(c,0,-560,45,40,C.hair);el(c,0,-470,86,94,C.hair);el(c,0,-452,70,80,C.skin);
 c.beginPath();c.moveTo(-74,-452);c.quadraticCurveTo(-68,-535,10,-530);c.quadraticCurveTo(-30,-495,-74,-452);c.fillStyle=C.hair;c.fill();c.beginPath();c.moveTo(74,-452);c.quadraticCurveTo(70,-535,0,-532);c.quadraticCurveTo(40,-495,74,-452);c.fill();
 const bl=(t%3.1)>2.95;for(const d of[-1,1]){if(bl)line(c,[[d*27-9,-450],[d*27+9,-450]],5,C.hair);else el(c,d*27,-450,7,9,C.hair);el(c,d*42,-420,15,9,'rgba(226,120,100,.4)');line(c,[[d*18,-479],[d*38,-474]],5,C.hair)}
 c.beginPath();c.arc(0,-424,22,.35,2.8);c.lineWidth=6;c.strokeStyle='#b4553f';c.lineCap='round';c.stroke();c.restore();
 // table
 c.save();c.translate(0,-75);
 el(c,540,1450,620,150,'#8a5836');el(c,540,1425,620,150,C.wood);el(c,540,1418,570,126,'#c58a58');
 bowl(c,250,1385,.85,null);bowl(c,820,1390,.85,null);el(c,540,1430,170,46,'#fff');el(c,540,1426,128,30,'#e9f0e4');for(let i=0;i<5;i++)el(c,480+i*30,1420+(i%2)*9,26,9,i%2?C.jade:'#4fae7c',i);line(c,[[340,1470],[470,1505]],7,'#6b4128');line(c,[[334,1482],[464,1518]],7,'#6b4128');
 c.restore();line(c,[[540,0],[540,392]],6,'#5a3d28');glow(c,540,540,620,'rgba(255,226,150,.55)');poly(c,[[440,500],[640,500],[590,392],[490,392]],C.deep);el(c,540,500,100,16,'#fff0bd');};
const duongHuyet=(c,t)=>{c.fillStyle=gr(c,0,H,'#e6f3ec','#f7ecd6');c.fillRect(0,0,W,H);
 c.save();c.translate(0,-60);rr(c,110,510,860,560,40,'#fffdf7');line(c,[[200,960],[890,960]],7,C.ink);line(c,[[200,960],[200,590]],7,C.ink);
 txt(c,'Đường huyết',224,570,34,C.ink,{font:'BVP',wt:600,al:'left'});txt(c,'Thời gian sau bữa ăn',885,1010,34,C.ink,{font:'BVP',wt:600,al:'right'});
 const f=u=>880-250*Math.pow(u/.38,1.6)*Math.exp(1.6*(1-u/.38)),n=pr(t,.9,3.6),p=[];for(let i=0;i<=120*n;i++){const u=i/120;p.push([215+u*650,f(u)])}
 if(p.length>1){c.save();c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.lineTo(p.at(-1)[0],956);c.lineTo(215,956);c.closePath();c.fillStyle='rgba(233,162,74,.2)';c.fill();c.restore();line(c,p,13,C.amber);const q=p.at(-1);el(c,...q,19,19,'#fff');el(c,...q,12,12,C.amber)}c.restore();
 c.save();c.translate(0,-140);el(c,540,1690,900,520,C.wood);c.fillStyle='#c58a58';c.fillRect(0,1700,W,400);el(c,540,1700,860,430,'#c58a58');
 el(c,540,1350,205,70,'#fff');el(c,540,1342,165,50,'#dcebdd');for(let i=0;i<9;i++)el(c,440+i*25,1328+(i%3)*11,42,14,i%2?C.jade:'#4fae7c',i*.7);
 bowl(c,240,1350,1.25,'#fff');for(let i=0;i<14;i++)el(c,170+i*11,1338+Math.sin(i*2)*9,15,9,'#fffef8',i);for(let i=0;i<5;i++)el(c,195+i*24,1322+(i%2)*7,28,15,'#fffef8');
 el(c,850,1380,140,46,'#fff');el(c,800,1340,48,46,'#e98b3a');el(c,890,1345,46,44,'#e98b3a');el(c,845,1300,46,44,'#f29b48');el(c,845,1262,14,7,C.jade,.5);
 for(let i=0;i<3;i++){const u=((t*.35+i/3)%1);c.save();c.globalAlpha*=Math.sin(u*3.14)*.45;line(c,Array.from({length:12},(_,k)=>[200+i*40+Math.sin(k*.6+t*2+i)*11,1290-u*70-k*8]),7,'#fff');c.restore()}
 c.restore();};
const buocChan=(c,t)=>{c.fillStyle=gr(c,0,1300,'#f3b981','#f9dcae');c.fillRect(0,0,W,H);const sc=t*150;
 el(c,820,640,95,95,'#ffe9b8');glow(c,820,640,420,'rgba(255,240,190,.6)');
 for(let i=0;i<8;i++){const x=((i*260-sc*.35)%2080+2080)%2080-300;leafBall(c,x,1060,190,i%2?'#5d9f82':'#4b8d74',i,t)}
 c.fillStyle='#dcae7e';c.fillRect(0,1190,W,730);for(let r=0;r<5;r++){const y=1190+r*r*28+r*40;line(c,[[0,y],[W,y]],4,'#c4935f')}
 for(let i=-6;i<16;i++){const x=i*180-(sc%180);line(c,[[540+(x-540)*.8,1190],[540+(x-540)*2.1,1920]],4,'#c4935f')}
 for(let i=0;i<3;i++){const x=((i*620+100-sc)%1860+1860)%1860-300;plant(c,x,1250,1.25,t)}
 const ph=t*.72*6.28,hipx=500,hipy=560+Math.abs(Math.sin(ph))*8;el(c,520,1440,260,30,'rgba(90,50,20,.25)');
 const leg=(p,front)=>{const a=Math.sin(p)*.42,lift=Math.max(0,Math.cos(p));const kn=[hipx+Math.sin(a)*400,hipy+Math.cos(a)*400],b=a-lift*.62-.06,an=[kn[0]+Math.sin(b)*430,Math.min(1392,kn[1]+Math.cos(b)*430)];
  line(c,[[hipx,hipy],kn],150,front?C.deep:'#0b463f');line(c,[kn,[lp(kn[0],an[0],.55),lp(kn[1],an[1],.55)]],122,front?C.deep:'#0b463f');line(c,[[lp(kn[0],an[0],.5),lp(kn[1],an[1],.5)],an],72,front?C.skin:'#cf9a76');
  c.save();c.translate(...an);c.rotate(-lift*.0+ (a<0?-a*.0:0)+lift*.32-(a>.2?(a-.2)*.9:0));rr(c,-46,-6,196,46,23,front?C.skin:'#cf9a76');rr(c,-56,34,218,22,11,front?'#7a4b2e':'#5f3a24');line(c,[[34,32],[62,-10],[104,30]],18,front?'#a5673f':'#7d4c2e');c.restore();
  if(front)for(let i=0;i<9;i++){const u=(t*.42+i/9)%1,k=u<.5?[lp(hipx,kn[0],u*2),lp(hipy+40,kn[1],u*2)]:[lp(kn[0],an[0],(u-.5)*1.05),lp(kn[1],an[1],(u-.5)*1.05)];const o=pr(t,.8,1.6)*Math.sin(u*3.14);c.save();c.globalAlpha*=o;glow(c,k[0]+Math.sin(i*2.3)*34,k[1],40,'rgba(255,206,110,.75)');el(c,k[0]+Math.sin(i*2.3)*34,k[1],13,13,'#ffdf8f');c.restore()}};
 leg(ph+3.1416,false);leg(ph,true);rr(c,hipx-135,-20,270,hipy+60,70,C.jade);};
const soSanh=(c,t)=>{c.save();c.fillStyle=gr(c,0,H,'#dff0ea','#fbf3e4');c.fillRect(0,0,W,H);el(c,1000,1800,520,360,'#c4e2d8');el(c,60,1850,480,300,'#d3e9e0');
 c.translate(0,-85);rr(c,90,520,900,800,44,'#fffdf7');line(c,[[180,1070],[915,1070]],7,C.ink);line(c,[[180,1070],[180,640]],7,C.ink);txt(c,'Đường huyết',204,600,34,C.ink,{font:'BVP',wt:600,al:'left'});txt(c,'Thời gian sau bữa ăn',912,1118,34,C.ink,{font:'BVP',wt:600,al:'right'});
 const f=(u,A)=>985-A*Math.pow(u/.36,1.6)*Math.exp(1.6*(1-u/.36));const dr=(A,n,col)=>{const p=[];for(let i=0;i<=120*n;i++)p.push([195+i/120*700,f(i/120,A)]);if(p.length>1){line(c,p,14,col);el(c,...p.at(-1),17,17,col)}};
 dr(330,pr(t,.7,2.8),C.amber);dr(205,pr(t,2.7,4.9),C.jade);
 const lab=(x,y,col,s,k)=>{c.save();c.globalAlpha*=k;el(c,x,y,17,17,col);txt(c,s,x+36,y,38,C.ink,{font:'BVP',wt:600,al:'left'});c.restore()};
 lab(222,1195,C.amber,'Không vận động',pr(t,1.4,2));lab(222,1258,C.jade,'Đi bộ sớm sau khi ăn',pr(t,3,3.6));
 c.save();c.globalAlpha*=pr(t,1,1.6);txt(c,'Hình minh họa, không phải số liệu đo.',W/2,1368,33,C.deep,{font:'BVP',wt:500});txt(c,'Bằng chứng còn hạn chế: 8 nghiên cứu, 116 người.',W/2,1414,33,C.deep,{font:'BVP',wt:500});c.restore();c.restore();};
const hemNho=(c,t)=>{const z=1+t*.012;c.save();c.translate(540,1000);c.scale(z,z);c.translate(-540,-1000);c.fillStyle=gr(c,0,1000,'#f2a978','#fde3b8');c.fillRect(-60,-60,1200,2040);glow(c,540,900,520,'rgba(255,244,200,.9)');
 poly(c,[[-60,2000],[1140,2000],[610,960],[470,960]],'#d9b48a');for(let i=0;i<9;i++){const k=((i/9+t*.05)%1),y=960+k*k*1040,w=70+k*k*560;line(c,[[540-w,y],[540+w,y]],2+k*5,'rgba(150,105,70,.35)')}
 poly(c,[[-60,430],[470,900],[470,960],[-60,2000]],'#e9cfa4');poly(c,[[1140,430],[610,900],[610,960],[1140,2000]],'#dcc095');
 for(const [x,y,w,h] of[[60,900,130,300],[290,930,60,150]]){poly(c,[[x,y-60],[x+w,y-10],[x+w,y+h*.62],[x,y+h]],C.deep)}
 for(const [x,y,w,h] of[[1020,900,130,300],[790,930,60,150]]){poly(c,[[x,y-60],[x-w,y-10],[x-w,y+h*.62],[x,y+h]],'#8a5c3a')}
 for(const[x,y,s,i]of[[410,985,.45,1],[672,985,.45,2],[255,1130,.85,3],[832,1130,.85,4],[20,1420,1.5,5],[1065,1420,1.5,6]])tree(c,x,y,s,i%2?'#3f8f74':'#4d9b7d',i%2?'#5aae8d':'#6dbb99',i,t);
 plant(c,150,1450,.9,t);plant(c,945,1450,.9,t);c.restore();
 const s=lp(1.0,.9,cl(t/6.6));back(c,430,1395,s,{sp:.62,shirt:C.jade,pants:'#f0e3cc',hair:C.hair,bun:1,hand:1},t);back(c,672,1395,s*1.08,{sp:.62,ph:3.14,shirt:'#e9e4d8',pants:'#4a5a62',hair:'#4a4440',hand:-1},t);};
const banGo=(c,t)=>{c.fillStyle=gr(c,0,1100,'#f7ecd6','#fdf7ea');c.fillRect(0,0,W,H);poly(c,[[620,0],[1080,0],[1080,700],[300,1100],[0,1100]],'rgba(255,255,255,.45)');
 c.fillStyle=C.wood;c.fillRect(0,1080,W,840);for(let i=0;i<6;i++)line(c,[[0,1130+i*120],[W,1150+i*120]],4,'rgba(120,72,40,.35)');
 const a=pr(t,.2,1);c.save();c.translate(0,(1-a)*50);
 el(c,330,1330,260,30,'rgba(80,40,10,.25)');c.save();c.translate(330,1130);c.rotate(-.07);rr(c,-210,-270,420,450,20,C.deep);rr(c,-192,-262,392,430,12,'#fffdf7');for(let i=0;i<4;i++)line(c,[[-90,-165+i*88],[160,-165+i*88]],5,'#d8d2c2');
 for(let i=0;i<4;i++){rr(c,-162,-187+i*88,44,44,10,C.mint);const k=pr(t,1+i*.55,1.4+i*.55);if(k)line(c,k<.5?[[-152,-165+i*88],[lp(-152,-142,k*2),lp(-165,-154,k*2)+i*88]]:[[-152,-165+i*88],[-142,-154+i*88],[lp(-142,-124,k*2-1),lp(-154,-180,k*2-1)+i*88]],8,C.jade)}c.restore();
 el(c,690,1320,95,18,'rgba(80,40,10,.25)');poly(c,[[600,960],[780,960],[760,1315],[620,1315]],'rgba(255,255,255,.55)');poly(c,[[607,1070],[773,1070],[760,1310],[620,1310]],'rgba(150,212,214,.75)');el(c,690,1070,83,13+Math.sin(t*2)*1.5,'rgba(200,238,238,.95)');el(c,690,960,90,14,'rgba(255,255,255,.8)');
 el(c,910,1326,90,16,'rgba(80,40,10,.25)');plant(c,910,1290,.95,t);c.restore();};
const antoan=(c,t)=>{c.fillStyle=gr(c,0,H,'#1c8672','#0f5a50');c.fillRect(0,0,W,H);el(c,540,850,640,640,'rgba(255,255,255,.05)');el(c,540,850,480,480,'rgba(255,255,255,.05)');
 const k=pr(t,.2,.8);c.save();c.globalAlpha*=k;txt(c,'Đau ngực,',540,560,104,'#fff');txt(c,'khó thở đột ngột?',540,690,104,'#fff');c.restore();
 const j=pr(t,1.6,2.2);c.save();c.globalAlpha*=j;txt(c,'Dừng lại ngay và gọi',540,880,58,C.mint,{font:'BVP',wt:600});const b=1+Math.sin(t*3)*.012;c.translate(540,1080);c.scale(b,b);rr(c,-260,-125,520,250,60,'#fff8ea');txt(c,'115',0,6,200,'#c9452f',{font:'BVP',wt:700});c.restore()};
const giaDinh=(c,t)=>{const z=lp(1.22,1,es(t/6.5));c.save();c.translate(540,1250);c.scale(z,z);c.translate(-540,-1250);c.fillStyle=gr(c,-100,1050,'#f6b26b','#ffe9bd');c.fillRect(-200,-200,1500,2400);el(c,540,830,130,130,'#fff3cf');glow(c,540,830,640,'rgba(255,240,190,.9)');
 el(c,160,1080,520,170,'#8fbf98');el(c,930,1090,560,190,'#7fb38d');c.fillStyle='#6fa87f';c.fillRect(-200,1090,1500,1000);poly(c,[[-160,2100],[1240,2100],[620,1060],[460,1060]],'#ecd0a0');
 for(const[x,y,s,i]of[[395,1090,.6,1],[690,1090,.6,2],[225,1190,1,3],[858,1190,1,4],[-10,1420,1.75,5],[1090,1420,1.75,6]])tree(c,x,y,s,i%2?'#3d8a6c':'#4c9675',i%2?'#74b57f':'#86c08a',i,t);
 const o={sp:.6};back(c,262,1390,.74,{...o,shirt:'#b9846b',pants:'#5a4a44',hair:'#c9c5bf',bun:1,hand:1},t);back(c,455,1400,.8,{...o,ph:3.1,shirt:C.jade,pants:'#efe2ca',hair:C.hair,tail:1,hand:1},t);back(c,618,1405,.5,{sp:.85,shirt:'#f0b34e',pants:'#4f7f96',hair:C.hair},t);back(c,790,1400,.86,{...o,ph:1,shirt:'#eef0ea',pants:'#46565e',hair:C.hair,hand:-1},t);c.restore();
 for(let i=0;i<14;i++){const u=(rnd(i)+t*.05*(1+rnd(i+9)))%1;c.save();c.globalAlpha*=.75*Math.sin(u*3.14);c.translate(rnd(i+30)*W+Math.sin(t+i)*40,350+u*1050);c.rotate(t+i);el(c,0,0,13,6,i%2?'#e9a24a':'#5aae8d');c.restore()}};
// o: ô nhịp bắt đầu. may: máy quay (zoom, x, y đi từ giá trị đầu đến giá trị cuối).
const CANH=[
 {o:0, ve:banAn,tieu_de:['Ăn xong:','ngồi hay đi?'],co:92,y:300,may:{zoom:[1.1,1.24],y:[-95,-60]}},
 {o:4, ve:duongHuyet,tieu_de:['Đường huyết tăng sau ăn','là bình thường'],co:66,y:285,may:{zoom:[1,1.02],y:[0,0]}},
 {o:6, ve:buocChan,tieu_de:['Cơ bắp dùng đường','làm năng lượng'],co:72,may:{zoom:[1.1,1.16]}},
 {o:8, ve:soSanh,tieu_de:['Đi bộ sớm sau ăn:','đường huyết tăng ít hơn'],co:66,y:285,may:{zoom:[1,1],y:[0,0]}},
 {o:12,ve:hemNho,tieu_de:['5–10 phút','là một khởi đầu'],co:80,may:{zoom:[1.1,1.2]}},
 {o:16,ve:buocChan,tieu_de:['Không cần nhanh'],co:80,may:{zoom:[1.22,1.12],y:[-150,-95]}},
 {o:18,ve:hemNho,tieu_de:['Không cần đi xa'],co:80,may:{zoom:[1.32,1.42],y:[-150,-190]}},
 {o:20,ve:banGo,tieu_de:['Có bệnh nền?','Hỏi bác sĩ trước nhé.'],co:74,y:330,may:{zoom:[1.1,1.14]}},
 {o:22,ve:antoan,dung_yen:true,may:{zoom:[1,1],y:[0,0]}},
 {o:25,ve:giaDinh,tieu_de:['Hiểu cơ thể','Sống thuận tự nhiên'],co:80,y:310,mau:C.deep,may:{zoom:[1.1,1.1]}}
];
