// THE SECOND SALVO: overhead lithograph in the snow
const SN='#E9F1ED',IK='#16202C',RK='#617888',TI='#764638',RD='#BC3027',IN='#3E437C',CY='#52D9FF',WH='#FFFFFF',OR='#FFA229',SH='#AEC2C4';seed(12);g.lineCap='round';g.lineJoin='round';
fill(P([[0,0],[W,0],[W,H],[0,H]]),SN);
// soft drifts, cut like paper
for(let k=0;k<13;k++){let x=rr(-50,W),y=rr(0,980),l=rr(180,420),p=new Path2D();p.moveTo(x,y);p.quadraticCurveTo(x+l/2,y-rr(20,46),x+l,y);p.quadraticCurveTo(x+l/2,y-rr(2,10),x,y);fill(p,'#D6E2E0')}
// a ravine
{let p=new Path2D();p.moveTo(850,-20);p.bezierCurveTo(960,180,790,360,900,560);p.bezierCurveTo(980,720,860,860,930,1020);stroke(p,IK,128);stroke(p,'#2C3F52',104);for(let k=0;k<30;k++){}stroke(p,'#24334A',56)}
function box(x,y,w,h,rot,c,l=RK){T(x,y,rot,1,()=>{fill(P([[-w/2+10,-h/2+14],[w/2+10,-h/2+14],[w/2+10,h/2+14],[-w/2+10,h/2+14]]),SH);fill(P([[-w/2,-h/2],[w/2,-h/2],[w/2,0],[-w/2,0]]),c);fill(P([[-w/2,0],[w/2,0],[w/2,h/2],[-w/2,h/2]]),l);stroke(P([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]),IK,6);stroke(P([[-w/2,0],[w/2,0]],false),IK,5);for(let k=-w/2+16;k<w/2;k+=17)stroke(P([[k,4],[k,h/2-4]],false),IK,2.2);fill(P([[w/2-34,-h/2+8],[w/2-16,-h/2+8],[w/2-16,-h/2+24],[w/2-34,-h/2+24]]),IK)})}
function bridge(x,y,rot,l=170){T(x,y,rot,1,()=>{fill(P([[-l/2,-34],[l/2,-34],[l/2,34],[-l/2,34]]),TI);for(let k=-l/2;k<l/2;k+=17)stroke(P([[k,-34],[k,34]],false),IK,3);stroke(P([[-l/2,-34],[l/2,-34]],false),IK,8);stroke(P([[-l/2,34],[l/2,34]],false),IK,8)})}
bridge(868,360,.05);bridge(915,800,-.05);
// roads of planks
function plank(a,b,c,d){let p=new Path2D();p.moveTo(...a);p.bezierCurveTo(...b,...c,...d);stroke(p,IK,40);stroke(p,'#A27A62',31);g.lineCap='butt';g.setLineDash([3,14]);stroke(p,IK,31);g.setLineDash([]);g.lineCap='round'}
plank([330,470],[500,420],[620,340],[785,356]);plank([330,620],[520,700],[640,800],[830,804]);
plank([955,365],[1100,380],[1200,470],[1330,500]);
// your town
box(230,540,210,130,0,'#8C2A24');box(110,350,120,84,0,RK);box(300,330,120,84,0,RK);box(110,740,130,88,0,RK);box(300,770,130,88,0,RK);box(140,910,110,76,0,RK);
{let x=460,y=905;fill(circ(x+8,y+12,42),SH);fill(circ(x,y,42),RK);stroke(circ(x,y,42),IK,6);for(let k=0;k<4;k++){let a=k*Math.PI/2+.4;stroke(P([[x,y],[x+Math.cos(a)*84,y+Math.sin(a)*84]],false),IK,11);stroke(P([[x+Math.cos(a)*22,y+Math.sin(a)*22],[x+Math.cos(a)*82,y+Math.sin(a)*82]],false),WH,5)}fill(circ(x,y,9),IK)}
// their headquarters behind a wall
{let w=[[1330,90],[1330,420]],w2=[[1330,590],[1330,980]];for(let q of[w,w2]){stroke(P(q.map(p=>[p[0]+10,p[1]+12]),false),SH,46);stroke(P(q,false),IK,46);stroke(P(q,false),RK,34);g.setLineDash([22,16]);stroke(P(q,false),'#8BA0AC',12);g.setLineDash([])}}
box(1690,500,230,140,0,'#2F3568');box(1500,250,130,88,0,RK);box(1740,240,130,88,0,RK);box(1520,790,130,88,0,RK);box(1760,800,130,88,0,RK);box(1840,650,100,72,0,RK);
function man(x,y,c,a,s=1){T(x,y,a,s,()=>{fill(ell(4,7,12,18),SH);stroke(P([[2,12],[40,8]],false),IK,6);fill(ell(0,0,11,18),c);stroke(ell(0,0,11,18),IK,4);fill(P([[-20,-10],[-8,-10],[-8,10],[-20,10]]),TI);stroke(P([[-20,-10],[-8,-10],[-8,10],[-20,10]]),IK,4);fill(circ(2,0,9),IK);fill(circ(2,0,5),c);for(let d of[-1,1]){fill(ell(1,d*13,8,5.5),WH);stroke(ell(1,d*13,8,5.5),IK,2)}})}
function gun(x,y,a,c){T(x,y,a,1,()=>{stroke(P([[-10,0],[-70,-30]],false),IK,14);stroke(P([[-10,0],[-70,30]],false),IK,14);stroke(P([[-10,0],[-66,-28]],false),TI,7);stroke(P([[-10,0],[-66,28]],false),TI,7);for(let d of[-1,1]){fill(ell(-4,d*32,20,8),TI);stroke(ell(-4,d*32,20,8),IK,6)}fill(P([[-24,-15],[66,-9],[66,9],[-24,15]]),RK);stroke(P([[-24,-15],[66,-9],[66,9],[-24,15]]),IK,6);fill(P([[-24,-15],[-6,-14],[-6,14],[-24,15]]),c);stroke(P([[-24,-15],[-6,-14],[-6,14],[-24,15]]),IK,5)})}
// a crater is a clock
let _h;function clock(x,y,r,left,c,men){let t=1-left/60;seed(x|0);let pts=[];for(let k=0;k<26;k++){let a=k/26*6.283,q=r*(1+(k%2?.10:-.05)+rr(-.03,.03));pts.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}
 for(let k=0;k<13;k++){let a=k/13*6.283+.2,q=r*rr(1.16,1.5);fill(P([[x+Math.cos(a-.09)*r*1.02,y+Math.sin(a-.09)*r*1.02],[x+Math.cos(a)*q,y+Math.sin(a)*q],[x+Math.cos(a+.09)*r*1.02,y+Math.sin(a+.09)*r*1.02]]),IK)}
 fill(P(pts),IK);fill(circ(x,y,r*.6),'#0B1119');stroke(circ(x,y,r*.93),'#1F5468',13);{let p=new Path2D();p.arc(x,y,r*.93,-Math.PI/2+t*6.283,Math.PI*1.5);stroke(p,CY,13)}
 for(let k=0;k<12;k++){let a=k*Math.PI/6;stroke(P([[x+Math.cos(a)*r*.80,y+Math.sin(a)*r*.80],[x+Math.cos(a)*r*(k%3?.74:.68),y+Math.sin(a)*r*(k%3?.74:.68)]],false),WH,k%3?3:6)}
 let a=-Math.PI/2+t*6.283;if(t>.75)for(let k=0;k<9;k++){let b=k*.7+.3,q=[[x+Math.cos(b)*r*.9,y+Math.sin(b)*r*.9],[x+Math.cos(b+.10)*r*.66,y+Math.sin(b+.10)*r*.66],[x+Math.cos(b-.04)*r*.44,y+Math.sin(b-.04)*r*.44]];stroke(P(q,false),CY,4)}
 _h=[x,y,r,a];if(men)men();stroke(P([[x-Math.cos(a)*r*.12,y-Math.sin(a)*r*.12],[x+Math.cos(a)*r*.84,y+Math.sin(a)*r*.84]],false),IK,15);stroke(P([[x-Math.cos(a)*r*.12,y-Math.sin(a)*r*.12],[x+Math.cos(a)*r*.84,y+Math.sin(a)*r*.84]],false),WH,8);fill(circ(x,y,9),WH);stroke(circ(x,y,9),IK,4);stroke(circ(x,y-r*1.0,12),c,8)}
// the hole in their wall: seven seconds, and your people are standing in it
clock(1330,505,118,7,RD,()=>{[[1275,470],[1290,535],[1335,560],[1385,520],[1365,455]].forEach((p,i)=>man(p[0],p[1],RD,rr(-.2,.2),1.02))});
[[1165,455],[1190,505],[1130,400]].forEach(p=>man(p[0],p[1],RD,.25,1.02));[[1470,470],[1478,540],[1530,505],[1540,430]].forEach(p=>man(p[0],p[1],IN,Math.PI,1.02));
// shots from outside stop on the rim
for(let q of[[1462,452,1436,462],[1466,520,1444,518],[1500,490,1450,490]]){stroke(P([[q[0]-4,q[1]],[q[2]+10,q[3]]],false),OR,5);for(let k=-1;k<2;k++)stroke(P([[q[2]+4,q[3]],[q[2]+18,q[3]+k*13]],false),OR,4)}
// an old one: flooded, no more cover
{let x=1140,y=170,p=[];seed(8);for(let k=0;k<22;k++){let a=k/22*6.283,q=84*(1+(k%2?.08:-.05));p.push([x+Math.cos(a)*q,y+Math.sin(a)*q*.98])}fill(P(p),RK);stroke(P(p),IK,6);fill(circ(x,y,64),'#4F8FA6');for(let k=0;k<4;k++)stroke(P([[x-38+k*8,y-26+k*17],[x+4+k*8,y-26+k*17]],false),'#A9D4DF',5)}
// the bridge: fresh, theirs
clock(1000,800,92,46,IN);[[770,775],[765,830],[715,790]].forEach(p=>man(p[0],p[1],RD,0,1.02));[[1120,770],[1130,830]].forEach(p=>man(p[0],p[1],IN,Math.PI,1.02));
// one falling a second time, right now
{let x=560,y=560;seed(3);for(let L of[[150,OR],[104,'#FFD37A'],[58,WH]]){let p=[];for(let k=0;k<28;k++){let a=k/28*6.283,q=L[0]*(k%2?1.16:.72)*rr(.86,1.14);p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}fill(P(p),L[1]);if(L[0]==150)stroke(P(p),IK,7)}for(let k=0;k<12;k++){let a=k*.53,q=rr(165,215);stroke(P([[x+Math.cos(a)*q,y+Math.sin(a)*q],[x+Math.cos(a)*(q+rr(14,30)),y+Math.sin(a)*(q+rr(14,30))]],false),IK,9)}}
man(700,470,RD,-.6);man(730,560,RD,0);
gun(560,250,.12,RD);gun(500,790,.05,RD);gun(1560,630,Math.PI-.1,IN);gun(1570,905,Math.PI+.15,IN);
// mine
{let x=640,y=120;for(let q of[[0,0,70],[-72,26,44],[66,24,48]]){let p=P([[x+q[0]-q[2],y+q[1]+q[2]*.6],[x+q[0]-q[2]*.4,y+q[1]-q[2]*.7],[x+q[0]+q[2]*.4,y+q[1]-q[2]*.6],[x+q[0]+q[2],y+q[1]+q[2]*.6]]);fill(p,RK);stroke(p,IK,6)}fill(P([[x-24,y+42],[x-18,y+4],[x+18,y+4],[x+24,y+42]]),IK)}
// four clocks, always seen
fill(P([[0,1000],[W,1000],[W,H],[0,H]]),IK);[[RD,7],[RD,0],[IN,46],[IN,-1]].forEach((q,i)=>{let x=760+i*135,y=1040;stroke(circ(x,y,27),'#33485A',8);if(q[1]>=0){let p=new Path2D();p.arc(x,y,27,-Math.PI/2+(1-q[1]/60)*6.283,Math.PI*1.5);if(q[1]>0)stroke(p,CY,8);else stroke(circ(x,y,27),OR,8)}fill(circ(x,y,11),q[0]);txt(q[1]<0?'–':String(q[1]),x+40,y+11,q[1]==7?CY:WH,32)});
txt('IRON 60   WOOD 110   FOOD 90',60,1053,WH,30);txt('GET OUT OR GET THROUGH',W-60,1053,CY,34,'right');
