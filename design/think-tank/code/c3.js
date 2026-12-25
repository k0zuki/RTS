// FELL FROM HEAVEN: woodcut world, one colour that does not belong
const PAP='#E8DFCB',INK='#15110E',AC='#C6FF1A';let A,B; // A = light, B = dark in the current pass
function hatch(p,col,ang,gap,w,wob=2){g.save();g.clip(p);g.strokeStyle=col;let ca=Math.cos(ang),sa=Math.sin(ang);for(let t=-1400;t<1400;t+=gap){g.lineWidth=w*rr(.7,1.3);g.beginPath();for(let s=-1400;s<=1400;s+=60){let x=CX+s*ca-t*sa+rr(-wob,wob),y=CY+s*sa+t*ca+rr(-wob,wob);s==-1400?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()}g.restore()}
let CX=0,CY=0;
function hut(x,y,s,L,D,big){T(x,y,0,s,()=>{CX=0;CY=0;let w=big?120:58,h=big?62:34,r=big?120:58;
 let wall=P([[-w,0],[-w+4,-h],[w-6,-h-3],[w,0]]);fill(wall,L);hatch(wall,D,Math.PI/2,big?11:9,3,1.5);stroke(wall,D,5);
 let roof=P([[-w-20,-h+4],[-w*.35,-h-r+6],[w*.42,-h-r],[w+20,-h+2]]);fill(roof,D);hatch(roof,L,1.15,9,2.6,1.5);stroke(roof,D,6);
 fill(P([[-12,0],[-12,-26],[0,-34],[12,-26],[12,0]]),D);
 for(let k of[-1,1]){let bx=k*w*.4;stroke(P([[bx,-h-r+8],[bx+k*18,-h-r-22],[bx+k*34,-h-r-16]],false),D,8)}
 if(big){for(let k of[-1,1]){let f=P([[k*w*.62-17,0],[k*w*.62-20,-74],[k*w*.62,-98],[k*w*.62+20,-74],[k*w*.62+17,0]]);fill(f,L);stroke(f,D,5);fill(P([[k*w*.62-12,-68],[k*w*.62-2,-62],[k*w*.62-12,-59]]),D);fill(P([[k*w*.62+12,-68],[k*w*.62+2,-62],[k*w*.62+12,-59]]),D);for(let q=-3;q<=3;q++)stroke(P([[k*w*.62+q*4,-46],[k*w*.62+q*4.6,-6]],false),D,2.5)}}})}
function tower(x,y,s,L,D){T(x,y,0,s,()=>{CX=0;CY=0;let w=P([[-34,0],[-34,-190],[34,-190],[34,0]]);fill(w,L);hatch(w,D,0,12,2.4,1);stroke(w,D,6);fill(P([[-42,-188],[0,-290],[42,-188]]),D);let o=P([[-18,-120],[-18,-158],[0,-176],[18,-158],[18,-120]]);fill(o,D);fill(P([[-10,-128],[-7,-150],[7,-150],[10,-128]]),AC);
 let n=P([[34,0],[34,-90],[150,-90],[150,0]]);fill(n,L);hatch(n,D,Math.PI/2,13,2.6,1);stroke(n,D,6);let r=P([[30,-88],[60,-150],[128,-150],[158,-88]]);fill(r,D);hatch(r,L,1.3,10,2,1);for(let k=0;k<3;k++)fill(P([[58+k*32,-30],[58+k*32,-62],[65+k*32,-72],[72+k*32,-62],[72+k*32,-30]]),k==1?AC:D);fill(P([[-3,-290],[3,-290],[3,-330],[-3,-330]]),D);fill(P([[-14,-316],[14,-316],[14,-310],[-14,-310]]),D)})}
function pine(x,y,s,L,D){T(x,y,0,s,()=>{stroke(P([[0,0],[0,-104]],false),D,7);for(let k=0;k<8;k++){let w=40-k*4.6,yy=-18-k*12;for(let q of[-1,1]){g.lineCap='round';stroke(P([[0,yy-9],[q*w*.6,yy-1],[q*w,yy+5]],false),D,6)}}})}
function man(x,y,s,L,D,k,d=1){T(x,y,0,s,()=>{g.scale(d,1);g.lineCap='round';stroke(P([[-5,-20],[-11,0]],false),D,7);stroke(P([[5,-20],[13,0]],false),D,7);
 let b=P([[-14,-18],[-11,-46],[10,-46],[15,-18]]);fill(b,L);stroke(b,D,5);CX=0;CY=-30;hatch(b,D,Math.PI/2,6,1.8,.6);
 if(k=='balt'){fill(circ(0,-56,11),L);stroke(circ(0,-56,11),D,4);fill(P([[-13,-58],[0,-76],[13,-60]]),D);fill(P([[2,-52],[12,-50],[8,-38],[1,-44]]),D);stroke(P([[14,-36],[32,-62]],false),D,5);fill(P([[22,-66],[40,-76],[44,-58],[32,-52]]),D);let sh=circ(-12,-30,14);fill(sh,L);stroke(sh,D,5);fill(circ(-12,-30,4),D)}
 if(k=='order'){let h=P([[-11,-46],[-12,-68],[0,-74],[12,-68],[11,-46]]);fill(h,L);stroke(h,D,5);stroke(P([[-6,-60],[11,-60]],false),D,4);stroke(P([[-14,-34],[-24,-74]],false),D,5);let sh=P([[0,-46],[24,-46],[22,-22],[12,-10],[2,-22]]);fill(sh,L);stroke(sh,D,5);stroke(P([[12,-44],[12,-14]],false),D,4);stroke(P([[3,-36],[21,-36]],false),D,4)}
 if(k=='carry'){fill(circ(0,-56,10),L);stroke(circ(0,-56,10),D,4);fill(P([[-12,-58],[0,-72],[12,-58]]),D);stroke(P([[8,-40],[26,-44]],false),D,5)}
 if(k=='fused'){let h=P([[-11,-46],[-12,-68],[0,-74],[12,-68],[11,-46]]);fill(h,D);stroke(h,AC,3);stroke(P([[-4,-60],[11,-60]],false),AC,4);let a=new Path2D();a.moveTo(12,-38);a.bezierCurveTo(50,-70,70,-30,92,-74);stroke(a,D,17);stroke(a,AC,9);fill(circ(92,-74,9),AC);stroke(circ(92,-74,14),AC,3)}})}
let spill=new Path2D(),pts=[];for(let i=0;i<120;i++){let a=i/120*Math.PI*2,r=300*(1+.42*Math.cos(a)+.06*Math.cos(3*a+1))+70*fbm(Math.cos(a)*2+4,Math.sin(a)*2+4)+(hash(i,3)-.5)*26;pts.push([1130+Math.cos(a)*r*1.55,600+Math.sin(a)*r*.92])}
spill=P(pts);
function scene(L,D,inv){seed(5);fill(P([[0,0],[W,0],[W,H],[0,H]]),L);
 for(let i=0;i<620;i++){let x=rr(0,W),y=rr(0,H),l=rr(14,46);g.globalAlpha=inv?.5:.55;stroke(P([[x,y],[x+l,y+rr(-2,2)]],false),inv?AC:D,rr(1,2.2))}g.globalAlpha=1;
 let rd=new Path2D();rd.moveTo(420,560);rd.bezierCurveTo(700,560,760,720,1060,690);g.setLineDash([16,12]);stroke(rd,D,5);g.setLineDash([]);
 for(let i=0;i<46;i++){let x=rr(20,900),y=i<26?rr(90,250):rr(960,1070);pine(x,y,rr(.8,1.25),L,D)}for(let i=0;i<16;i++)pine(rr(1250,1900),rr(110,190),rr(.8,1.1),L,D);for(let i=0;i<9;i++)pine(rr(1100,1880),rr(1010,1075),rr(.8,1.2),L,D);
 hut(330,560,1.12,L,D,1);hut(560,400,1.15,L,D);hut(120,430,1.05,L,D);hut(150,760,1.15,L,D);hut(420,800,1.2,L,D);hut(650,860,1,L,D);
 tower(1560,560,1.15,L,D);hut(1800,700,1.05,L,D);hut(1500,800,1.05,L,D);
 [[640,640],[700,690],[620,720],[690,760]].forEach(p=>man(p[0],p[1],1,L,D,'balt'));
 [[560,560],[500,610]].forEach(p=>man(p[0],p[1],.9,L,D,'carry'));
 [[900,640,'balt'],[930,720,'balt'],[985,790,'balt'],[860,780,'balt']].forEach(p=>man(p[0],p[1],1.05,L,D,p[2]));
 [[1390,640],[1350,720],[1420,770],[1320,820]].forEach(p=>man(p[0],p[1],1.05,L,D,'order',-1));}
scene(PAP,INK,false);g.save();g.clip(spill);scene(INK,PAP,true);g.restore();stroke(spill,INK,12);stroke(spill,AC,4);
// the thing from heaven: a perfect ring, the only perfect shape in the world
g.save();g.beginPath();g.rect(0,0,W,650);g.clip();stroke(circ(1120,560,170),INK,74);stroke(circ(1120,560,170),AC,5);stroke(circ(1120,560,205),AC,5);stroke(circ(1120,560,135),AC,5);for(let k=0;k<24;k++){let a=k*Math.PI/12;stroke(P([[1120+Math.cos(a)*150,560+Math.sin(a)*150],[1120+Math.cos(a)*190,560+Math.sin(a)*190]],false),AC,k%3?3:9)}g.restore();
for(let k=0;k<7;k++)stroke(P([[930+k*8,652+k*7],[1310-k*10,652+k*7]],false),AC,3-k*.3);
// men who carry pieces home, and one who has already changed
man(1010,700,1.05,INK,PAP,'carry',-1);man(945,708,1.05,INK,PAP,'carry',-1);stroke(P([[925,664],[1035,656]],false),AC,12);
man(1255,730,1.35,INK,PAP,'fused',-1);
fill(P([[0,1010],[W,1010],[W,H],[0,H]]),INK);txt('MEN 14 / 50',60,1056,PAP,28);txt('GRAIN 220   TIMBER 140   IRON 35',330,1056,PAP,28);txt('PIECES OF HEAVEN 3',1130,1056,AC,28);
let bar=P([[1500,1034],[1860,1034],[1860,1058],[1500,1058]]);stroke(bar,PAP,3);fill(P([[1500,1034],[1622,1034],[1622,1058],[1500,1058]]),AC);
