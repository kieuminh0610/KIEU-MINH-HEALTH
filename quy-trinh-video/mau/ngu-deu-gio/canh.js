// Cảnh của video "Giữ giờ ngủ, giờ dậy đều đặn". Mỗi hàm vẽ nhận (c, t giây trong cảnh, d độ dài cảnh).
const DEM=['#13293f','#2b4c66'];
const sao=(c,t,h=700)=>{for(let i=0;i<34;i++){c.save();c.globalAlpha*=.45+.4*Math.sin(t*.9+i*2);el(c,rnd(i)*W,60+rnd(i+20)*h,3+rnd(i+4)*3,3+rnd(i+4)*3,'#fff3cf');c.restore()}};
const trang=(c,x,y,r)=>{glow(c,x,y,r*4,'rgba(255,240,190,.45)');el(c,x,y,r,r,'#fff1c4');el(c,x-r*.25,y-r*.2,r*.16,r*.16,'#f0dca4');el(c,x+r*.3,y+r*.25,r*.22,r*.22,'#f0dca4')};
const cuaSo=(c,x,y,w,h,trong)=>{rr(c,x-20,y-20,w+40,h+40,18,'#7a5236');c.save();c.beginPath();c.rect(x,y,w,h);c.clip();trong();c.restore();rr(c,x+w/2-7,y,14,h,0,'#7a5236');rr(c,x,y+h/2-7,w,14,0,'#7a5236')};
const denBan=(c,x,y,s,k)=>{if(k>0){c.save();c.globalAlpha*=k;glow(c,x,y-190*s,520*s,'rgba(255,205,120,.6)');c.restore()}rr(c,x-9*s,y-150*s,18*s,140*s,6,'#8a5c3a');el(c,x,y-6*s,62*s,16*s,'#8a5c3a');poly(c,[[x-60*s,y-260*s],[x+60*s,y-260*s],[x+98*s,y-130*s],[x-98*s,y-130*s]],k>.5?'#ffe2a3':'#a99c86')};
const giuong=(c,y)=>{rr(c,70,y-250,940,330,60,'#8a5c3a');rr(c,40,y,1000,560,50,'#f3ead9');for(const x of[290,790]){rr(c,x-190,y-60,380,170,70,'#fffaf0');rr(c,x-190,y+70,380,34,17,'#e9dfcb')}rr(c,20,y+150,1040,560,60,C.jade);rr(c,20,y+150,1040,80,40,'#cfeae2');for(let i=0;i<4;i++)line(c,[[120+i*280,y+260],[90+i*285,y+690]],6,'rgba(15,90,80,.45)')};
const nhaDem=(c,t)=>{c.fillStyle=gr(c,0,H,...DEM);c.fillRect(0,0,W,H);sao(c,t);trang(c,800,740,85);
 el(c,200,1330,620,260,'#1d3b4b');el(c,960,1340,560,240,'#1a3546');c.fillStyle='#20404a';c.fillRect(0,1330,W,600);
 poly(c,[[190,960],[890,960],[980,1090],[100,1090]],'#b4583c');rr(c,170,1085,740,430,0,'#e6cfa5');
 for(const x of[250,650]){glow(c,x+90,1270,260,'rgba(255,205,120,.5)');rr(c,x,1180,180,180,10,'#7a5236');rr(c,x+12,1192,156,156,6,'#ffd98a');rr(c,x+84,1192,12,156,0,'#7a5236')}
 rr(c,480,1190,130,325,10,C.deep);el(c,590,1355,8,8,C.amber);poly(c,[[440,1920],[660,1920],[610,1515],[480,1515]],'#c9ab7e');
 tree(c,60,1560,1.1,'#2f6b5c','#3d7f6c',1,t);tree(c,1010,1560,1.05,'#2c6557','#3a7a68',4,t);};
const tatMan=(c,t)=>{const off=pr(t,2.4,3);c.fillStyle=gr(c,0,H,'#3a3550','#5b4650');c.fillRect(0,0,W,H);denBan(c,820,1190,1.35,1);c.fillStyle=C.wood2;c.fillRect(0,1180,W,740);for(let i=0;i<6;i++)line(c,[[0,1240+i*110],[W,1255+i*110]],4,'rgba(60,30,15,.3)');
 plant(c,170,1160,1.1,t);
 c.save();c.translate(430,1130);c.rotate(-.08);if(off<1){c.save();c.globalAlpha*=1-off;glow(c,0,0,520,'rgba(140,190,255,.5)');c.restore()}rr(c,-165,-320,330,640,46,'#20242c');rr(c,-148,-300,296,600,32,'#12161d');
 c.save();c.globalAlpha*=1-off;rr(c,-148,-300,296,600,32,'#dbe8fb');for(let i=0;i<4;i++){rr(c,-120,-250+i*135,240,110,18,'#fff');el(c,-85,-195+i*135,22,22,['#8fb7ee','#e9a24a','#5aae8d','#e78b84'][i]);rr(c,-50,-215+i*135,140,14,7,'#b8c7dd');rr(c,-50,-188+i*135,95,14,7,'#d3ddeb')}c.restore();
 c.save();c.globalAlpha*=off;trang(c,0,-20,42);c.restore();c.restore();};
const lich=(c,t)=>{c.fillStyle=gr(c,0,H,'#e6f3ec','#f7ecd6');c.fillRect(0,0,W,H);rr(c,90,470,900,850,44,'#fffdf7');
 txt(c,'Giờ ngủ trong tuần',540,535,42,C.deep,{font:'BVP',wt:600});const N=['T2','T3','T4','T5','T6','T7','CN'];
 txt(c,'22:30',250,610,34,C.ink,{font:'BVP',wt:600});txt(c,'6:00',880,610,34,C.ink,{font:'BVP',wt:600});
 for(const x of[250,880])for(let y=640;y<1235;y+=24)line(c,[[x,y],[x,y+10]],4,'#c9d6cd');
 N.forEach((n,i)=>{const y=680+i*82,k=pr(t,.3+i*.28,.9+i*.28);txt(c,n,160,y,38,i>4?'#b9622f':C.ink,{font:'BVP',wt:700});if(k>0)rr(c,250,y-25,630*k+1,50,25,i>4?C.amber:C.jade)});
 txt(c,'Giờ ví dụ, bạn chọn giờ hợp với nhà mình.',540,1282,33,C.deep,{font:'BVP',wt:500});};
const binhMinh=(c,t,d)=>{const k=pr(t,.2,d*.8);c.fillStyle=gr(c,0,H,'#f6e3c4','#fbf0dc');c.fillRect(0,0,W,H);
 cuaSo(c,120,470,520,560,()=>{c.fillStyle=gr(c,470,1030,'#8fb9cf','#ffd9a0');c.fillRect(120,470,520,560);const y=lp(1010,740,k);glow(c,380,y,330,'rgba(255,225,140,.8)');el(c,380,y,72,72,'#ffe08a');el(c,220,1060,260,110,'#7fb38d');el(c,560,1070,240,120,'#6fa87f')});
 poly(c,[[70,440],[200,440],[150,1080],[60,1080]],C.mint);poly(c,[[690,440],[560,440],[610,1080],[700,1080]],C.mint);rr(c,40,425,680,24,12,'#8a5c3a');
 const cx=840,cy=690;el(c,cx,cy,150,150,'#8a5c3a');el(c,cx,cy,130,130,'#fffdf7');for(let i=0;i<12;i++){const a=i*.5236;line(c,[[cx+Math.sin(a)*108,cy-Math.cos(a)*108],[cx+Math.sin(a)*118,cy-Math.cos(a)*118]],6,C.ink)}line(c,[[cx,cy],[cx,cy+66]],13,C.ink);line(c,[[cx,cy],[cx,cy-96]],8,C.jade);el(c,cx,cy,11,11,C.amber);
 giuong(c,1250);};
const hienTrang=(c,t)=>{c.fillStyle=gr(c,0,H,...DEM);c.fillRect(0,0,W,H);sao(c,t,600);trang(c,540,640,120);el(c,150,1210,520,230,'#1d3b4b');el(c,930,1220,540,230,'#1a3546');
 c.fillStyle='#6b4a34';c.fillRect(0,1330,W,600);for(let i=0;i<6;i++)line(c,[[0,1350+i*i*22],[W,1350+i*i*22]],5,'rgba(40,22,12,.45)');rr(c,60,-20,46,1360,0,'#4c3425');rr(c,974,-20,46,1360,0,'#4c3425');
 glow(c,190,700,280,'rgba(255,205,120,.55)');line(c,[[190,0],[190,630]],5,'#3a271b');el(c,190,690,56,70,'#ffcf80');rr(c,160,618,60,14,7,'#7a5236');rr(c,160,750,60,14,7,'#7a5236');
 const o={sp:0};back(c,430,1420,1,{...o,shirt:C.jade,pants:'#efe2ca',hair:C.hair,bun:1,hand:1},t);back(c,672,1425,1.08,{...o,ph:3.14,shirt:'#e9e4d8',pants:'#4a5a62',hair:'#4a4440',hand:-1},t);plant(c,900,1400,1.1,t);};
const tatDen=(c,t)=>{const k=1-pr(t,1.4,2.2);c.fillStyle=gr(c,0,H,'#2b3550','#46506a');c.fillRect(0,0,W,H);
 cuaSo(c,140,480,430,470,()=>{c.fillStyle=gr(c,480,950,...DEM);c.fillRect(140,480,430,470);sao(c,t,900);trang(c,400,640,52)});
 rr(c,740,1040,250,260,16,'#6b4a34');denBan(c,865,1045,1.05,k);giuong(c,1250);c.fillStyle=`rgba(12,22,45,${(.42*(1-k)).toFixed(3)})`;c.fillRect(-200,-200,1500,2400);};
const diKham=(c,t)=>{c.fillStyle=gr(c,0,H,'#1c8672','#0f5a50');c.fillRect(0,0,W,H);el(c,540,850,640,640,'rgba(255,255,255,.05)');el(c,540,850,480,480,'rgba(255,255,255,.05)');
 const L=['Khó ngủ kéo dài','Ngáy to, ngừng thở khi ngủ','Ban ngày buồn ngủ nhiều'];txt(c,'Đi khám khi:',540,440,92,'#fff');
 L.forEach((s,i)=>{const k=pr(t,.3+i*.5,.8+i*.5);c.save();c.globalAlpha*=k;rr(c,100,560+i*170,880,136,34,'#fff8ea');el(c,170,628+i*170,20,20,C.amber);txt(c,s,215,630+i*170,48,C.ink,{font:'BVP',wt:600,al:'left'});c.restore()});
 c.save();c.globalAlpha*=pr(t,2,2.5);txt(c,'Bài này không thay cho tư vấn của bác sĩ.',540,1130,40,C.mint,{font:'BVP',wt:500});c.restore()};
const sangSom=(c,t,d)=>{const k=pr(t,0,d*.7);c.fillStyle=gr(c,-100,1100,'#8fc0cf','#ffe3b0');c.fillRect(-200,-200,1500,2400);const y=lp(1000,760,k);glow(c,540,y,640,'rgba(255,236,170,.9)');el(c,540,y,125,125,'#fff0b8');
 el(c,160,1130,560,190,'#8fbf98');el(c,930,1140,580,200,'#7fb38d');c.fillStyle='#6fa87f';c.fillRect(-200,1130,1500,1000);poly(c,[[-100,2100],[1180,2100],[610,1100],[470,1100]],'#ecd0a0');
 for(const[x,y,s,i]of[[300,1190,.8,1],[790,1190,.8,2],[20,1420,1.6,5],[1070,1420,1.6,6]])tree(c,x,y,s,i%2?'#3d8a6c':'#4c9675',i%2?'#74b57f':'#86c08a',i,t);
 back(c,430,1420,.86,{sp:.5,shirt:C.jade,pants:'#efe2ca',hair:C.hair,bun:1,hand:1},t);back(c,640,1425,.93,{sp:.5,ph:3.14,shirt:'#e9e4d8',pants:'#4a5a62',hair:'#4a4440',hand:-1},t);};
// o: ô nhịp bắt đầu. may: máy quay.
const CANH=[
 {o:0, ve:nhaDem,tieu_de:['Bạn có ngủ và dậy','đúng giờ mỗi ngày?'],co:78,y:300,may:{zoom:[1.05,1.2],y:[-60,-110]}},
 {o:4, ve:tatMan,tieu_de:['Tắt màn hình','ít nhất 30 phút trước khi ngủ'],co:58,y:300,may:{zoom:[1.05,1.12],y:[-60,-70]}},
 {o:6, ve:lich,tieu_de:['Ngủ đủ, và ngủ ĐỀU'],co:78,y:290,may:{zoom:[1,1.02],y:[0,0]}},
 {o:8, ve:binhMinh,tieu_de:['Dậy cùng một giờ,','kể cả cuối tuần'],co:74,y:270,may:{zoom:[1.02,1.08],y:[-20,-40]}},
 {o:10,ve:hienTrang,tieu_de:['Người lớn 18–60 tuổi:','từ 7 tiếng mỗi đêm'],co:72,y:300,may:{zoom:[1.05,1.15],y:[-50,-90]}},
 {o:12,ve:tatDen,tieu_de:['Phòng tối, yên, mát'],co:78,y:290,may:{zoom:[1.02,1.08],y:[-20,-40]}},
 {o:14,ve:diKham,dung_yen:true,may:{zoom:[1,1],y:[0,0]}},
 {o:16,ve:sangSom,tieu_de:['Hiểu cơ thể','Sống thuận tự nhiên'],co:80,y:300,mau:C.deep,may:{zoom:[1.15,1.05],y:[-80,-50]}}
];
