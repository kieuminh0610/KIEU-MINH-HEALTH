// Mẫu video đơn giản: 5 cảnh, mỗi cảnh một câu. Lần sau đổi chữ trong CANH và hình minh họa là được.
const duoi=(L,tu=.9,co=50)=>(c,t,mo)=>{const k=pr(t,tu,tu+.45);if(!k)return;c.save();c.globalAlpha*=k*mo;c.font=`700 ${co}px BVP`;const w=Math.max(...L.map(l=>c.measureText(l).width));if(w>860)throw new Error('Chữ dưới quá rộng: '+L.join(' / '));const h=L.length*co*1.36+44;
 rr(c,W/2-w/2-45,PHU_Y-h/2,w+90,h,30,'rgba(12,42,37,.9)');L.forEach((l,i)=>txt(c,l,W/2,PHU_Y+(i-(L.length-1)/2)*co*1.36+2,co,'#fff',{font:'BVP',wt:700}));c.restore()};
const nen=(c,a,b)=>{c.fillStyle=gr(c,0,H,a,b);c.fillRect(-200,-200,W+400,H+400);el(c,540,900,440,440,'rgba(255,255,255,.38)')};
const mat=(c,x,y,mo)=>{if(mo)el(c,x,y,7,9,C.hair);else{c.beginPath();c.arc(x,y-5,11,.3,2.84);c.lineWidth=5;c.strokeStyle=C.hair;c.lineCap='round';c.stroke()}};
// mẹ nhìn thẳng, gốc tọa độ ngang ngực; lo: miệng hơi lo
const me=(c,o,t)=>{rr(c,-26,-418,52,80,20,'#dca27c');c.beginPath();c.moveTo(-60,-360);c.quadraticCurveTo(-138,-345,-142,-250);c.lineTo(-130,190);c.lineTo(130,190);c.lineTo(142,-250);c.quadraticCurveTo(138,-345,60,-360);c.quadraticCurveTo(0,-318,-60,-360);c.fillStyle=o.ao;c.fill();
 c.save();c.translate(0,-380);c.rotate((o.nghieng||0)+Math.sin(t*.9+(o.ph||0))*.02);c.translate(0,380);el(c,0,-562,45,40,o.toc);el(c,0,-470,86,94,o.toc);el(c,0,-452,70,80,C.skin);
 for(const d of[-1,1]){c.beginPath();c.moveTo(d*74,-452);c.quadraticCurveTo(d*69,-535,-d*5,-531);c.quadraticCurveTo(d*35,-495,d*74,-452);c.fillStyle=o.toc;c.fill();mat(c,d*27,-446,false);el(c,d*42,-418,15,9,'rgba(226,120,100,.4)');line(c,o.lo?[[d*16,-484],[d*38,-474]]:[[d*18,-477],[d*38,-476]],5,o.toc)}
 c.beginPath();if(o.lo){c.moveTo(-12,-404);c.quadraticCurveTo(0,-410,12,-404)}else c.arc(0,-424,19,.35,2.8);c.lineWidth=6;c.strokeStyle='#b4553f';c.lineCap='round';c.stroke();c.restore()};
const be=(c,khan,t)=>{c.save();c.rotate(.22);el(c,40,10,150,74,khan);el(c,40,-8,120,40,'rgba(255,255,255,.22)');el(c,-102,-14,58,56,khan);el(c,-102,-10,45,45,'#f0c3a2');for(const d of[-1,1])mat(c,-102+d*16,-8,false);el(c,-102,10,7,4,'#c9705a');c.restore()};
const meBe=(c,x,y,s,o,t)=>{c.save();c.translate(x,y+Math.sin(t*1.2+(o.ph||0))*4);c.scale(s,s);me(c,o,t);c.translate(0,-95);be(c,o.khan,t);
 line(c,[[-128,-150],[-165,0],[-90,68]],50,o.ao);line(c,[[128,-150],[178,20],[40,92]],50,o.ao);el(c,22,92,30,24,C.skin);el(c,-72,70,28,23,C.skin);
 if(o.binh){c.save();c.translate(-136,-34);c.rotate(-.95);rr(c,-24,-80,48,92,14,'rgba(255,255,255,.95)');rr(c,-24,-44,48,56,12,'#fbf1da');rr(c,-27,10,54,18,6,'#8fc4b8');el(c,0,36,11,14,'#e3b27e');c.restore();line(c,[[-128,-150],[-205,-105],[-182,-72]],44,o.ao);el(c,-172,-62,27,24,C.skin)}c.restore()};
const ME={ao:C.jade,toc:C.hair,khan:'#f5c77e'},ME2={ao:'#c9694a',toc:'#4a342a',khan:'#bfe0d6',ph:2,binh:1};
const lo=(c,t)=>{nen(c,'#dbeae6','#f6e3c2');rr(c,120,470,230,300,16,'#8a5c3a');rr(c,136,486,198,268,8,gr(c,486,754,'#31566b','#5f8a99'));el(c,270,560,32,32,'#fff3cf');rr(c,229,486,10,268,0,'#8a5c3a');plant(c,900,1290,.95,t);rr(c,-200,1280,1500,900,0,'#c9966a');el(c,540,1300,330,70,'rgba(90,50,20,.25)');meBe(c,540,1165,1.1,{...ME,lo:1,nghieng:-.07},t)};
const giot=(c,x,y,s,a=1)=>{c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,-70);c.bezierCurveTo(14,-30,46,-6,46,26);c.arc(0,26,46,0,Math.PI);c.bezierCurveTo(-46,-6,-14,-30,0,-70);c.fillStyle='#eeb03c';c.fill();el(c,-16,24,9,17,'rgba(255,255,255,.55)',.3);c.restore()};
const suaNon=(c,t)=>{nen(c,'#fbf0d8','#f4dcae');line(c,[[560,1078],[700,1046],[1000,1010]],22,'#b9c3c6');line(c,[[570,1072],[700,1041],[990,1006]],6,'rgba(255,255,255,.6)');el(c,440,1106,142,62,'#aab6ba');el(c,440,1096,136,54,'#d3dbdd');const k=pr(t,.6,4.5);el(c,440,1104,34+44*k,12+13*k,'#eeb03c');el(c,424,1098,14+12*k,3+3*k,'rgba(255,255,255,.4)');
 for(let i=0;i<3;i++){const u=(t-.2-i*1.25)/.95;if(u>0&&u<1)giot(c,440,lp(640,1060,u*u),1.05,Math.min(1,u*6))}const n=pr(t,.1,.5);giot(c,440,620+Math.sin(t*2)*6,1.5,n)};
const daKeDa=(c,t)=>{nen(c,'#f8dfc8','#f7ecd6');const h=Math.sin(t*1.3)*4,ao='#f0e2ea',vien='#d9b9c9';c.save();c.translate(540,1190);c.scale(1.22,1.22);
 rr(c,-330,-610,660,460,70,'#fffaf0');rr(c,-300,-580,600,400,60,'#f3e6cf');me(c,{ao,toc:C.hair,nghieng:.08},t);
 poly(c,[[-58,-358],[58,-358],[74,-60],[-74,-60]],C.skin);el(c,0,-352,58,20,C.skin);line(c,[[-60,-358],[-80,-60]],12,vien);line(c,[[60,-358],[80,-60]],12,vien);c.translate(0,h);
 // bé nằm sấp trên ngực mẹ, đầu nghiêng một bên, mũi miệng thoáng
 el(c,14,-110,92,92,'#f0c3a2');
 c.beginPath();c.moveTo(-185,-120);c.quadraticCurveTo(-90,-172,14,-170);c.quadraticCurveTo(110,-172,185,-120);c.lineTo(330,900);c.lineTo(-330,900);c.closePath();c.fillStyle='#8fc4b8';c.fill();line(c,[[-180,-114],[-90,-152],[14,-162],[108,-152],[180,-114]],14,'#b9ddd4');
 el(c,4,-222,70,60,'#5a4031');el(c,-10,-214,60,52,'#f0c3a2');el(c,40,-214,13,17,'#e5b08c');mat(c,-34,-216,false);el(c,-70,-206,9,8,'#f0c3a2');line(c,[[-60,-188],[-48,-186]],5,'#c9705a');el(c,-34,-196,11,7,'rgba(226,120,100,.4)');
 line(c,[[126,-262],[205,-110],[100,-40]],52,ao);el(c,76,-26,36,26,C.skin);line(c,[[-126,-262],[-205,-60],[-90,40]],52,ao);el(c,-66,52,36,26,C.skin);c.restore()};
const DAU=['Bé bú yếu','Khó đánh thức bé','Ít tã ướt','Vàng da trong ngày đầu'];
const baoNgay=(c,t)=>{nen(c,'#e3f2ec','#cfe6de');DAU.forEach((s,i)=>{const k=pr(t,.5+i*.45,.95+i*.45),y=640+i*190;c.save();c.globalAlpha*=k;c.translate((1-k)*-40,0);rr(c,110,y-76,860,152,40,'#fffdf7');el(c,200,y,42,42,'#d9573f');txt(c,'!',200,y+3,58,'#fff',{font:'BVP'});txt(c,s,275,y+3,52,C.ink,{font:'BVP',al:'left'});c.restore()})};
const thuong=(c,t)=>{nen(c,'#fdeccb','#f6d9b4');rr(c,-200,1240,1500,900,0,'#c9966a');el(c,300,1262,230,50,'rgba(90,50,20,.25)');el(c,780,1262,230,50,'rgba(90,50,20,.25)');meBe(c,290,1120,1.02,ME,t);meBe(c,790,1120,1.02,ME2,t);const k=1+Math.sin(t*2.4)*.05;c.save();c.translate(540,560);c.scale(k,k);c.beginPath();c.moveTo(0,46);c.bezierCurveTo(-90,-14,-52,-70,0,-28);c.bezierCurveTo(52,-70,90,-14,0,46);c.fillStyle='#d9573f';c.fill();c.restore()};
const nguon=(c,t,mo)=>{duoi(['Có bé cần bổ sung sữa','theo chỉ định của bác sĩ'],.7,46)(c,t,mo);const k=pr(t,1.4,1.9);if(!k)return;c.save();c.globalAlpha*=k*mo;['Nguồn: sách “68 Ngộ nhận & Giác ngộ về nuôi con sữa mẹ”,','ThS. Lê Nhất Phương Hồng. Đối chiếu WHO, UNICEF.'].forEach((s,i)=>txt(c,s,540,1568+i*38,30,'#fff',{font:'BVP',wt:600}));c.restore()};
const nhe={zoom:[1,1.03],y:[0,0]};
const CANH=[
 {o:0,ve:lo,tieu_de:['Mới sinh, sữa','chỉ có vài giọt?'],co:88,y:290,chu:duoi(['Nhiều mẹ lo','mình chưa có sữa']),may:nhe},
 {o:2,ve:suaNon,tieu_de:['Vài giọt vàng ấy','có thể là sữa non'],co:84,y:290,chu:duoi(['Vài cữ bú đầu chỉ','khoảng 2–10 ml (WHO)'],1.2),may:nhe},
 {o:4,ve:daKeDa,tieu_de:['Ấp con da kề da,','cho bú trong giờ đầu'],co:80,y:250,chu:duoi(['Khi mẹ và bé ổn định,','nhờ nhân viên y tế giúp'],1.2),may:nhe},
 {o:6,ve:baoNgay,tieu_de:['Báo nhân viên y tế','ngay nếu'],co:80,y:330,mau:'#b8452f',may:{zoom:[1,1],y:[0,0]}},
 {o:8,ve:thuong,tieu_de:['Nuôi con cách nào,','mẹ cũng đáng được thương'],co:68,y:290,mau:C.deep,chu:nguon,may:{zoom:[1,1],y:[0,0]}}
];
