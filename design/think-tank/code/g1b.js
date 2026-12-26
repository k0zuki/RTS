
// KEEP HER PLACE: two salt towns, cut open, at supper time
const SK='#351D35',RU='#AB4936',SA='#F1DFB8',BL='#225EAC',WH='#FFFFFF',GO='#FFBF29',TE='#58CBAB',PI='#EF798A',DR='#7E3230',DD='#5A2530';seed(12);g.lineCap='round';g.lineJoin='round';
function rough(pts,j=3,step=26){let o=[];for(let i=0;i<pts.length;i++){let a=pts[i],b=pts[(i+1)%pts.length],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/step));for(let k=0;k<n;k++)o.push([a[0]+(b[0]-a[0])*k/n+rr(-j,j),a[1]+(b[1]-a[1])*k/n+rr(-j,j)])}return P(o)}
// sky
fill(P([[0,0],[W,0],[W,H],[0,H]]),SK);for(let i=0;i<16;i++){g.globalAlpha=.5;fill(ell(rr(0,W),rr(10,330),rr(150,340),rr(8,22)),i%2?'#5B2D4C':'#7A3A56')}g.globalAlpha=1;
fill(circ(985,205,58),'#F1DFB8');fill(circ(1010,190,52),SK);
// far wall of the pit
fill(rough([[700,360],[860,330],[1040,345],[1240,320],[1240,900],[700,900]],6),'#4B2439');fill(rough([[720,520],[960,480],[1220,515],[1220,900],[720,900]],6),'#5E2B3C');
// the two cliffs in steps
const LFT=[[0,96],[470,96],[486,330],[610,336],[622,568],[748,574],[760,900],[0,900]],RGT=[[W,96],[1450,96],[1434,330],[1310,336],[1298,568],[1172,574],[1160,900],[W,900]];
for(let q of[LFT,RGT]){let p=rough(q,5);fill(p,RU);g.save();g.clip(p);for(let i=0;i<260;i++){let x=rr(0,W),y=rr(90,900),l=rr(30,120);g.globalAlpha=.25;stroke(P([[x,y],[x+rr(-10,10),y+l]],false),i%3?DR:'#C96A4B',rr(2,9))}g.globalAlpha=1;g.restore()}
// veins of salt
function vein(pts){stroke(P(pts,false),SA,rr(9,13));}
vein([[0,346],[140,338],[330,344],[486,330],[610,336]]);vein([[0,580],[260,574],[470,582],[622,568],[748,574]]);vein([[0,96],[240,102],[470,96]]);vein([[W,346],[1700,338],[1434,330],[1310,336]]);vein([[W,580],[1500,576],[1298,568],[1172,574]]);vein([[W,96],[1450,96]]);
fill(rough([[740,868],[900,850],[1040,862],[1180,868],[1180,905],[740,905]],4),SA);
// rooms
function room(x,y,w,h,lit){let p=rough([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],2.5);fill(p,lit?'#E08A2E':DD);if(lit){g.save();g.clip(p);let q=g.createRadialGradient(x+w/2,y+h*.35,10,x+w/2,y+h*.4,w*.75);q.addColorStop(0,'#FFD769');q.addColorStop(.5,GO);q.addColorStop(1,'#D9772B');g.fillStyle=q;g.fillRect(x-5,y-5,w+10,h+10);g.restore()}stroke(p,SK,7);fill(P([[x-3,y+h-7],[x+w+3,y+h-7],[x+w+3,y+h+4],[x-3,y+h+4]]),SA)}
// people from the side. s=1 is about 74 px
function man(x,y,c,o={}){let gh=o.guest,b=gh?BL:c,sk=gh?BL:(o.sk||'#8E4B34'),d=o.d||1,s=o.s||1;T(x,y,0,s,()=>{g.scale(d,1);
 if(o.sit){stroke(P([[-4,-30],[16,-28],[17,0]],false),gh?BL:SK,9);stroke(P([[-18,0],[-18,-60]],false),SA,5);stroke(P([[-20,-24],[8,-24],[8,0]],false),SA,5)}else{stroke(P([[-6,-28],[-9,0]],false),gh?BL:SK,9);stroke(P([[6,-28],[10,0]],false),gh?BL:SK,9)}
 let t=P([[-13,-24],[-10,-52],[9,-52],[14,-22]]);fill(t,o.poncho?c:(gh?BL:SA));if(!gh&&!o.poncho)fill(P([[0,-50],[9,-50],[14,-20],[-2,-20]]),c);
 fill(circ(1,-63,10.5),sk);if(!gh)fill(P([[-10,-64],[-7,-75],[6,-76],[11,-68],[0,-66]]),SK);if(o.bun)fill(circ(-8,-74,6),b);
 if(gh&&o.t=='crank'){stroke(circ(1,-38,8.5),WH,2.6);for(let k=0;k<3;k++){let a=k*1.05;stroke(P([[1-Math.cos(a)*8.5,-38-Math.sin(a)*8.5],[1+Math.cos(a)*8.5,-38+Math.sin(a)*8.5]],false),WH,2.2)}stroke(P([[4,-70],[-1,-61],[2,-47]],false),WH,3)}else if(gh)stroke(P([[4,-70],[-1,-61],[4,-50],[-3,-40],[2,-28]],false),WH,3);
 let ar=(q)=>stroke(P(q,false),gh?BL:sk,6.5);
 if(o.t=='peel'){ar([[4,-46],[22,-40]]);stroke(P([[6,-38],[62,-42]],false),SK,5);fill(ell(68,-42,16,5),SA);fill(ell(68,-48,12,7),'#C97B33')}
 if(o.t=='crank'){ar([[4,-46],[24,-44]])}
 if(o.t=='pike'){ar([[4,-46],[18,-40]]);stroke(P([[18,0],[18,-104]],false),SK,5);fill(P([[18,-124],[26,-102],[10,-102]]),SA)}
 if(o.t=='knife'){ar([[4,-46],[24,-50]]);fill(P([[24,-54],[50,-64],[28,-46]]),WH)}
 if(o.t=='pick'){ar([[4,-46],[16,-60]]);stroke(P([[8,-44],[30,-84]],false),SK,5);let p=new Path2D();p.moveTo(10,-92);p.quadraticCurveTo(34,-94,50,-70);stroke(p,SA,7)}
 if(o.t=='sack'){ar([[4,-46],[10,-66]]);fill(ell(-4,-78,20,12,-.2),SA);stroke(ell(-4,-78,20,12,-.2),SK,3)}
 if(o.t=='plate'){ar([[4,-46],[24,-46]]);fill(ell(30,-50,14,5),BL);stroke(P([[26,-52],[34,-48]],false),WH,2.5)}
 if(o.t=='cut'){ar([[4,-46],[24,-22]]);stroke(P([[20,-26],[58,20]],false),WH,6);stroke(P([[26,-10],[56,-4]],false),WH,0.01);stroke(P([[24,-22],[66,2]],false),WH,6);stroke(circ(18,-30,6),WH,4)}
 if(o.t=='shears'){ar([[4,-46],[22,-56]]);stroke(P([[22,-56],[54,-72]],false),WH,5);stroke(P([[22,-56],[56,-54]],false),WH,5)}})}
function oven(x,y){let p=new Path2D();p.moveTo(x-46,y);p.lineTo(x-46,y-70);p.quadraticCurveTo(x,y-124,x+46,y-70);p.lineTo(x+46,y);p.closePath();fill(p,SA);stroke(p,SK,5);let q=new Path2D();q.moveTo(x-24,y-18);q.lineTo(x-24,y-50);q.quadraticCurveTo(x,y-78,x+24,y-50);q.lineTo(x+24,y-18);q.closePath();fill(q,'#E5562B');fill(ell(x,y-24,18,9),GO)}
function wheel(x,y,r){stroke(circ(x,y,r),SK,13);stroke(circ(x,y,r),SA,6);for(let k=0;k<6;k++){let a=k*Math.PI/3+.3;stroke(P([[x,y],[x+Math.cos(a)*r,y+Math.sin(a)*r]],false),SA,5)}fill(circ(x,y,8),SK)}
// ---- home, left
room(60,150,300,172,1);oven(120,312);man(262,314,TE,{guest:1,d:-1,t:'peel',bun:1,s:1.15});fill(ell(330,300,16,9),'#C97B33');fill(ell(322,286,14,8),'#C97B33');
room(390,392,196,166,1);man(438,550,TE,{guest:1,t:'crank',s:1.15});wheel(518,490,42);
// the dining room: the long table
room(40,392,320,166,1);fill(P([[78,500],[322,500],[322,512],[78,512]]),SA);stroke(P([[100,512],[100,548]],false),SA,7);stroke(P([[300,512],[300,548]],false),SA,7);man(70,550,TE,{sit:1,s:1.05,t:'plate'});man(336,550,TE,{sit:1,d:-1,s:1.05,t:'plate'});[140,180,220,260].forEach((x,i)=>{fill(ell(x,496,15,5),i<0?BL:SA);stroke(ell(x,496,15,5),SK,2)});stroke(P([[200,392],[200,430]],false),SK,4);fill(circ(200,436,9),WH);
room(60,630,250,170,0);for(let k=0;k<4;k++){stroke(P([[92+k*34,792],[92+k*34,680]],false),SK,5);fill(P([[92+k*34,660],[100+k*34,684],[84+k*34,684]]),SA)}man(262,792,TE,{t:'pike',s:1.05});
room(350,630,200,170,0);[[392,780],[440,780],[416,744],[488,780]].forEach(p=>{fill(ell(p[0],p[1],28,19),SA);stroke(ell(p[0],p[1],28,19),SK,4)});man(520,792,TE,{t:'sack',s:1});
man(650,566,TE,{t:'pike',s:1.05});man(700,568,TE,{t:'pike',s:1.05});man(580,328,TE,{t:'pick',s:1});
// ---- rivals, right
room(1560,150,300,172,1);oven(1800,312);man(1670,314,PI,{guest:1,t:'peel',s:1.15});
room(1330,392,196,166,1);wheel(1400,490,42);man(1482,550,PI,{guest:1,d:-1,t:'crank',s:1.15});
room(1560,392,320,166,1);fill(P([[1600,500],[1844,500],[1844,512],[1600,512]]),SA);stroke(P([[1620,512],[1620,548]],false),SA,7);stroke(P([[1824,512],[1824,548]],false),SA,7);man(1592,550,PI,{sit:1,s:1.05,poncho:1});man(1854,550,PI,{sit:1,d:-1,s:1.05,poncho:1});man(1716,548,PI,{guest:1,s:1.05});
room(1610,630,250,170,0);room(1370,630,200,170,0);man(1720,792,PI,{poncho:1,d:-1,t:'pike',s:1.05});
// ---- the pit: two hoists. Theirs runs, ours is about to be cut
stroke(P([[560,452],[640,392],[880,392]],false),SK,16);stroke(P([[560,452],[640,392],[880,392]],false),DR,9);
stroke(P([[518,448],[870,400]],false),SA,4);stroke(P([[870,400],[870,610]],false),SA,4);wheel(870,400,15);
{let p=P([[836,632],[904,632],[904,722],[836,722]]);stroke(P([[870,608],[840,632],[900,632],[870,608]],false),SA,5);fill(p,SK);stroke(p,SA,6);[[856,704],[884,704],[870,684]].forEach(q=>fill(ell(q[0],q[1],17,11),SA));stroke(P([[858,632],[858,722]],false),SA,3);stroke(P([[882,632],[882,722]],false),SA,3)}
stroke(P([[1360,452],[1280,392],[1060,392]],false),SK,16);stroke(P([[1360,452],[1280,392],[1060,392]],false),DR,9);stroke(P([[1400,448],[1070,400]],false),SA,4);stroke(P([[1070,400],[1070,770]],false),SA,4);wheel(1070,400,15);{let p=P([[1036,776],[1104,776],[1104,858],[1036,858]]);fill(p,SK);stroke(p,SA,6);man(1070,856,PI,{poncho:1,s:.85})}
man(388,1056,TE,{s:.01}); // their three specialists on our beam, and in the pit
man(742,386,PI,{poncho:1,t:'cut',s:1.12});man(690,388,PI,{poncho:1,d:-1,t:'knife',s:1.05});for(let k=0;k<8;k++){let a=k*.785;stroke(P([[803+Math.cos(a)*13,410+Math.sin(a)*13],[803+Math.cos(a)*(k%2?34:25),410+Math.sin(a)*(k%2?34:25)]],false),GO,5)}
man(930,860,PI,{poncho:1,d:-1,t:'knife',s:1.05});man(800,866,TE,{t:'pick',s:1.05});man(990,860,PI,{poncho:1,d:-1,t:'knife',s:1.05});
// ---- supper along the bottom: six places. A plate needs a living witness beside it
fill(rough([[0,898],[W,898],[W,H],[0,H]],3),SK);stroke(P([[0,898],[W,898]],false),SA,7);
function sign(k,x,y,c){if(k==0){fill(ell(x,y,20,12),c);[-8,0,8].forEach(q=>stroke(P([[x+q-3,y-7],[x+q+3,y+5]],false),BL,3.4))}if(k==1){stroke(circ(x,y,16),c,5);for(let j=0;j<3;j++){let a=j*1.05;stroke(P([[x-Math.cos(a)*16,y-Math.sin(a)*16],[x+Math.cos(a)*16,y+Math.sin(a)*16]],false),c,4)}}if(k==2){stroke(P([[x-12,y+14],[x+8,y-12]],false),c,5);let p=new Path2D();p.moveTo(x-8,y-16);p.quadraticCurveTo(x+14,y-18,x+20,y+4);stroke(p,c,5)}}
for(let i=0;i<6;i++){let x=190+i*262,y=985,on=i<2;fill(rough([[x-112,918],[x+112,918],[x+112,1062],[x-112,1062]],2),on?'#6A3140':'#432338');stroke(rough([[x-112,918],[x+112,918],[x+112,1062],[x-112,1062]],2),on?GO:'#6B4055',on?6:3);
 if(i<3){fill(circ(x-44,y+4,50),i<2?BL:'#34456E');stroke(circ(x-44,y+4,38),i<2?'#6E9BD6':'#50618A',3);sign(i,x-44,y+4,i<2?WH:'#8C9ABC');stroke(P([[x-22,y-36],[x-14,y-12],[x-24,y+4]],false),i<2?WH:'#8C9ABC',3)}else{stroke(circ(x-44,y+4,46),'#6B4055',4)}
 if(on)man(x+54,1056,TE,{s:1.45,sk:i?'#6F3A2A':'#A8603F'});else{stroke(P([[x+34,1050],[x+34,950]],false),'#6B4055',7);stroke(P([[x+34,1004],[x+80,1004],[x+80,1050]],false),'#6B4055',7)}}
txt('THE CABLE!',W-60,975,GO,40,'right');txt('Who gets up',W-60,1016,SA,27,'right');txt('from the table?',W-60,1048,SA,27,'right');
// paper grain over everything
{let im=g.getImageData(0,0,W,H),d=im.data;for(let i=0;i<d.length;i+=4){let n=(R()-.5)*17;d[i]+=n;d[i+1]+=n;d[i+2]+=n}g.putImageData(im,0,0)}
