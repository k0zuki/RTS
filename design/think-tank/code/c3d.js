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

seed(5);const L=PAP,D=INK;fill(P([[0,0],[W,0],[W,H],[0,H]]),L);
for(let i=0;i<420;i++){let x=rr(0,W),y=rr(0,H),l=rr(14,46);g.globalAlpha=.35;stroke(P([[x,y],[x+l,y+rr(-2,2)]],false),D,rr(1,2))}g.globalAlpha=1;
for(let i=0;i<26;i++)pine(rr(20,820),rr(70,190),rr(.9,1.3),L,D);for(let i=0;i<14;i++)pine(rr(1120,1900),rr(70,165),rr(.9,1.2),L,D);
// barley: rows of small strokes
function field(x,y,w,h){for(let r=0;r<h/22;r++)for(let k=0;k<w/13;k++){let a=x+k*13+(r%2)*6,b=y+r*22;stroke(P([[a,b],[a+2,b-14]],false),D,2.4);stroke(P([[a+2,b-14],[a+6,b-9]],false),D,2);stroke(P([[a+2,b-14],[a-3,b-10]],false),D,2)}stroke(P([[x-10,y-24],[x+w+6,y-24],[x+w+6,y+h-6],[x-10,y+h-6]]),D,3)}
field(395,690,300,130);field(1190,880,300,100);
// river with a bridge
{let q=new Path2D();q.moveTo(985,0);q.bezierCurveTo(930,260,1040,430,985,640);q.bezierCurveTo(950,800,1010,900,975,1010);stroke(q,D,86);stroke(q,L,76);for(let k=-2;k<3;k++){g.save();g.translate(k*14,0);g.setLineDash([46,30]);g.lineDashOffset=k*23;stroke(q,D,2.2);g.restore()}g.setLineDash([])}
// the burning line: a burned black furrow, one bright core
function furrow(pts,cut){let q=new Path2D();q.moveTo(...pts[0]);for(let i=1;i<pts.length;i+=3)q.bezierCurveTo(...pts[i],...pts[i+1],...pts[i+2]);g.lineCap='round';
 stroke(q,D,30);seed(9);for(let k=0;k<2;k++){g.save();g.setLineDash([5,17]);g.lineDashOffset=k*9;stroke(q,D,40+k*10);g.restore()}g.setLineDash([]);return q}
let a1=furrow([[330,640],[380,760],[500,745],[590,752],[700,765],[800,720],[905,650]]);
let br=()=>{let p=P([[915,612],[1050,596],[1050,688],[915,700]]);fill(p,L);stroke(p,D,6);for(let k=1;k<8;k++)stroke(P([[915+k*17,611-k*2],[915+k*17,699-k*1.6]],false),D,3)};br();
let a2=furrow([[905,652],[960,640],[1010,640],[1060,640],[1110,640],[1130,640],[1165,646]]);
let b1=furrow([[1295,652],[1330,655],[1370,660],[1400,662]]);
stroke(a1,AC,10);stroke(a2,AC,10);
let o1=furrow([[1640,600],[1650,700],[1660,790],[1720,830],[1760,845],[1785,860],[1790,890]]);stroke(o1,AC,10);
// the cut end lies dead: same furrow, no light
stroke(b1,'#6B6355',8);
// halls
hut(300,640,1.35,L,D,1);{fill(circ(300,470,27),D);fill(circ(300,470,17),AC)}
hut(120,420,1.15,L,D);hut(560,480,1.15,L,D);hut(130,900,1.2,L,D);hut(300,960,1.05,L,D);hut(720,400,1.05,L,D);
tower(1640,610,1.4,L,D);
function keep(x,y,s){T(x,y,0,s,()=>{CX=0;CY=0;let w=P([[-46,0],[-46,-60],[46,-60],[46,0]]);fill(w,D);stroke(w,D,5);for(let r=0;r<4;r++)for(let k=0;k<5;k++)stroke(P([[-42+k*18+(r%2)*8,-8-r*14],[-32+k*18+(r%2)*8,-8-r*14]],false),L,2);let rf=P([[-56,-58],[0,-112],[56,-58]]);fill(rf,D);hatch(rf,L,1.1,9,2,1);stroke(rf,D,5);fill(P([[-9,0],[-9,-26],[0,-36],[9,-26],[9,0]]),L)})}
keep(1430,400,1.15);keep(1840,470,1.1);keep(1850,740,1);
// people: Balts are white with black lines, the Order is black with white lines
const Balt=(x,y,k,d=1,s=1.5)=>{T(x,y,0,s,()=>{g.scale(d,1);let o=[P([[-5,-20],[-11,0]],false),P([[5,-20],[13,0]],false),P([[-14,-18],[-11,-46],[10,-46],[15,-18]]),circ(0,-58,14),circ(-14,-30,15),P([[8,-30],[30,-60]],false),P([[22,-66],[42,-76],[44,-60],[32,-48]])];o.forEach((q,i)=>{stroke(q,L,i<2||i==5?15:10);if(i>1&&i!=5)fill(q,L)})});man(x,y,s,L,D,k,d)};
function O(x,y,k,d=-1,s=1.5){T(x,y,0,s,()=>{g.scale(d,1);let sol=k=='order';
 stroke(P([[-5,-20],[-10,0]],false),D,10);stroke(P([[5,-20],[12,0]],false),D,10);
 let b=P([[-16,-14],[-13,-48],[12,-48],[17,-14]]);fill(b,D);
 if(sol){let h=P([[-12,-46],[-13,-66],[0,-75],[13,-66],[12,-46]]);stroke(h,L,3);fill(h,D);fill(P([[0,-63],[12,-63],[12,-58],[0,-58]]),L);
  stroke(P([[-14,-34],[-26,-66]],false),D,6);
  let q=P([[4,-46],[30,-46],[28,-22],[17,-9],[6,-22]]);stroke(q,L,3.5);fill(q,D);stroke(P([[17,-43],[17,-14]],false),L,4.5);stroke(P([[7,-34],[27,-34]],false),L,4.5)}
 else{let h=P([[-13,-44],[-13,-66],[0,-76],[13,-66],[13,-44]]);fill(h,D);fill(circ(3,-58,7),L);stroke(P([[-12,-26],[14,-26]],false),L,3)}})}
[[610,610],[840,560],[655,905],[720,620]].forEach(p=>Balt(p[0],p[1],'balt'));Balt(1110,540,'balt');Balt(1110,830,'balt');
[[1530,560],[1560,690],[1440,510]].forEach(p=>O(p[0],p[1],'order'));O(1590,860,'order');
// the axeman with the arm from heaven. His line has just been cut: the arm is dark
{let x=1400,y=690;T(x,y,0,1.9,()=>{stroke(P([[-5,-20],[-11,0]],false),D,7);stroke(P([[5,-20],[13,0]],false),D,7);let b=P([[-14,-18],[-11,-46],[10,-46],[15,-18]]);fill(b,L);stroke(b,D,5);CX=0;CY=-30;hatch(b,D,Math.PI/2,6,1.8,.6);fill(circ(0,-56,11),L);stroke(circ(0,-56,11),D,4);fill(P([[-13,-58],[0,-76],[13,-60]]),D);fill(P([[2,-52],[12,-50],[8,-38],[1,-44]]),D);
 let a=new Path2D();a.moveTo(12,-40);a.bezierCurveTo(46,-44,52,-22,50,0);stroke(a,D,20);stroke(a,'#A59C88',11);for(let k=0;k<4;k++)stroke(P([[26+k*7,-46+k*7],[34+k*5,-32+k*7]],false),D,3);let ax=P([[34,-6],[66,-2],[80,16],[62,34],[36,28],[44,12]]);fill(ax,'#A59C88');stroke(ax,D,6);stroke(P([[56,34],[70,42]],false),D,4)})}
// the farmer with the spade in the gap
O(1262,612,'carry',-1,1.5);stroke(P([[1238,545],[1226,650]],false),L,14);stroke(P([[1238,545],[1226,650]],false),D,8);fill(P([[1211,646],[1239,648],[1233,690],[1215,688]]),D);
for(let k=0;k<9;k++){let a=k*.7;stroke(P([[1180+Math.cos(a)*14,650+Math.sin(a)*14],[1180+Math.cos(a)*(k%2?46:34),650+Math.sin(a)*(k%2?40:28)]],false),AC,5)}
// the Order's own weapon works: a bell on a pole, line intact
{let x=1762,y=935;O(x,y,'order',-1,1.8);T(x-60,y-120,0,1.15,()=>{stroke(P([[24,100],[2,-10]],false),D,9);let q=new Path2D();q.moveTo(-26,34);q.quadraticCurveTo(-20,-16,0,-20);q.quadraticCurveTo(20,-16,26,34);q.closePath();stroke(q,D,12);fill(q,AC);for(let k=0;k<2;k++){let r=new Path2D();r.arc(0,14,52+k*22,2.5,3.8);stroke(r,D,10);stroke(r,AC,5)}})}
fill(P([[0,1010],[W,1010],[W,H],[0,H]]),INK);txt('MEN 17 / 50',60,1056,PAP,28);txt('GRAIN 220    TIMBER 140    IRON 35',330,1056,PAP,28);
stroke(circ(1840,1045,17),'#6B6355',5);stroke(P([[1824,1061],[1856,1029]],false),'#6B6355',5);
