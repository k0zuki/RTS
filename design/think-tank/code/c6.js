// THE WOOD IS THE WALL: straight from above. The forest is your wall, and your timber
const DK='#0F2A22',F1='#17453A',F2='#1F5A47',F3='#2C7458',GD='#C9B27C',GL='#D9C693',ST='#F3E3B0',SR='#C98B3C',RD='#C8372D',WH='#F6F1E2',BK='#141414',YE='#F6B93B',LG='#9CC45A';seed(3);g.lineCap='round';g.lineJoin='round';
fill(P([[0,0],[W,0],[W,H],[0,H]]),GD);for(let i=0;i<900;i++){g.globalAlpha=.35;fill(ell(rr(0,W),rr(0,H),rr(3,16),rr(2,6)),i%2?GL:'#B79F68')}g.globalAlpha=1;
// distance to a poly line
function dl(x,y,L){let m=1e9;for(let i=0;i<L.length-1;i++){let a=L[i],b=L[i+1],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t))}return m}
const road=[[1560,560],[1500,820],[1290,930],[1040,880],[860,960],[640,900],[520,760]],cut=[[600,520],[760,455],[900,430],[1030,470],[1130,455]],rest=[[1130,455],[1260,430],[1380,470]];
const river=[[1010,-20],[960,140],[1050,260],[1000,330]];
function house(x,y,w,h,rot,c,c2){T(x,y,rot,1,()=>{fill(P([[-w/2+8,-h/2+12],[w/2+8,-h/2+12],[w/2+8,h/2+12],[-w/2+8,h/2+12]]),'rgba(20,20,10,.35)');fill(P([[-w/2,-h/2],[w/2,-h/2],[w/2,0],[-w/2,0]]),c2);fill(P([[-w/2,0],[w/2,0],[w/2,h/2],[-w/2,h/2]]),c);for(let k=-w/2+9;k<w/2;k+=11)stroke(P([[k,-h/2+3],[k,h/2-3]],false),'rgba(20,20,20,.28)',2.5);stroke(P([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]),BK,5);stroke(P([[-w/2-10,0],[w/2+10,0]],false),BK,8);stroke(P([[-w/2-10,0],[w/2+10,0]],false),WH,3.5)})}
function shieldB(x,y,r=17){fill(circ(x+4,y+6,r),'rgba(20,20,10,.35)');fill(circ(x,y,r),RD);stroke(circ(x,y,r),BK,4);fill(circ(x,y,r*.34),YE);for(let k=0;k<8;k++){let a=k*Math.PI/4;stroke(P([[x+Math.cos(a)*r*.46,y+Math.sin(a)*r*.46],[x+Math.cos(a)*r*.76,y+Math.sin(a)*r*.76]],false),YE,3)}}
function shieldO(x,y,a=0,r=17){T(x,y,a,r/17,()=>{let q=P([[-15,-17],[15,-17],[15,3],[0,21],[-15,3]]);g.save();g.translate(4,6);fill(q,'rgba(20,20,10,.35)');g.restore();fill(q,WH);stroke(q,BK,4);stroke(P([[0,-13],[0,14]],false),BK,5);stroke(P([[-10,-5],[10,-5]],false),BK,5)})}
function peasant(x,y,a,tool){T(x,y,a,1,()=>{fill(ell(3,5,13,9),'rgba(20,20,10,.35)');fill(ell(0,0,8,14),RD);stroke(ell(0,0,8,14),BK,3.5);fill(circ(0,0,7.5),ST);stroke(circ(0,0,7.5),BK,3.5);if(tool){stroke(P([[2,9],[26,9]],false),BK,6);stroke(P([[2,9],[26,9]],false),SR,3);fill(P([[20,2],[31,4],[31,16],[20,16]]),'#C9CED2');stroke(P([[20,2],[31,4],[31,16],[20,16]]),BK,3)}})}
function stump(x,y,r){fill(circ(x+3,y+4,r+2),'rgba(20,20,10,.35)');fill(circ(x,y,r),ST);stroke(circ(x,y,r),'#6B4420',4);stroke(circ(x,y,r*.6),SR,2.4);stroke(circ(x,y,r*.28),SR,2.4)}
function tree(x,y,r,mark){fill(circ(x+7,y+10,r),'rgba(8,20,14,.5)');let n=9,p=[];for(let k=0;k<n*2;k++){let a=k*Math.PI/n+x,q=k%2?r*.84:r*1.06;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}fill(P(p),mark?'#8A6A1E':R()>.5?F1:F2);stroke(P(p),DK,4);let c=mark?YE:F3;for(let k=0;k<8;k++){let a=k*Math.PI/4+x;stroke(P([[x+Math.cos(a)*r*.2,y+Math.sin(a)*r*.2],[x+Math.cos(a)*r*.68,y+Math.sin(a)*r*.68]],false),c,3)}fill(circ(x,y,r*.16),c)}
// river
{let p=P(river,false);stroke(p,'#0F4B5C',62);stroke(p,'#2C8A9C',50);stroke(p,'#7CC6CB',4)}
// old road
{let p=new Path2D();p.moveTo(...road[0]);for(let i=1;i<road.length-1;i++){let m=[(road[i][0]+road[i+1][0])/2,(road[i][1]+road[i+1][1])/2];p.quadraticCurveTo(...road[i],...m)}p.lineTo(...road.at(-1));stroke(p,'#A88F58',62);stroke(p,GL,48)}
// trees everywhere else
let TR=[];for(let y=-20;y<1010;y+=43)for(let x=-20;x<W+30;x+=47){let a=x+((y/43|0)%2)*23+rr(-9,9),b=y+rr(-8,8);let v=Math.hypot((a-430)/255,(b-590)/235),o=Math.hypot((a-1650)/235,(b-410)/225);if(v<1||o<1)continue;if(dl(a,b,road)<54||dl(a,b,cut)<48||dl(a,b,river)<52)continue;TR.push([a,b,rr(25,33),dl(a,b,rest)<34])}
// stumps: every tree you took is a step of the enemy's road
for(let i=0;i<30;i++){let t=i/30*4,k=Math.min(3,t|0),f=t-k,a=cut[k],b=cut[k+1];stump(a[0]+(b[0]-a[0])*f+rr(-6,6),a[1]+(b[1]-a[1])*f+(i%3-1)*28+rr(-5,5),rr(10,14))}
TR.forEach(t=>tree(...t));
// young trees planted across an old gap
for(let k=0;k<11;k++){let x=905+(k%4)*34+rr(-5,5),y=880+(k/4|0)*34+rr(-5,5);fill(circ(x+3,y+4,11),'rgba(20,20,10,.3)');fill(circ(x,y,10),LG);stroke(circ(x,y,10),DK,3)}
// your village
house(420,560,190,104,-.08,'#A92E26','#D2453A');house(250,470,92,62,.2,'#8C5A2B','#B07A3E');house(600,690,92,62,-.35,'#8C5A2B','#B07A3E');house(300,700,96,64,.1,'#8C5A2B','#B07A3E');house(470,410,86,58,-.05,'#8C5A2B','#B07A3E');house(470,760,80,56,.25,'#8C5A2B','#B07A3E');
fill(circ(560,560,24),'#5B3718');for(let k=0;k<9;k++){let a=k*.7;fill(P([[560+Math.cos(a-.2)*10,560+Math.sin(a-.2)*10],[560+Math.cos(a)*rr(18,30),560+Math.sin(a)*rr(18,30)],[560+Math.cos(a+.2)*10,560+Math.sin(a+.2)*10]]),k%2?YE:'#E8622A')}
// logs
for(let k=0;k<5;k++){stroke(P([[640,470+k*13],[712,452+k*13]],false),BK,13);stroke(P([[640,470+k*13],[712,452+k*13]],false),SR,8)}
// the enemy: towers of stone and a road of his own
for(let q of[[1660,400,170,120],[1530,330,80,80],[1790,330,80,80],[1530,500,80,80],[1790,500,80,80]]){let x=q[0],y=q[1],w=q[2],h=q[3];fill(P([[x-w/2+9,y-h/2+13],[x+w/2+9,y-h/2+13],[x+w/2+9,y+h/2+13],[x-w/2+9,y+h/2+13]]),'rgba(20,20,10,.35)');let p=P([[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]]);fill(p,'#8D9196');stroke(p,BK,5);stroke(P([[x-w/2+13,y-h/2+13],[x+w/2-13,y-h/2+13],[x+w/2-13,y+h/2-13],[x-w/2+13,y+h/2-13]]),'#D4D6D3',4)}stroke(P([[1660,362],[1660,438]],false),BK,13);stroke(P([[1632,386],[1688,386]],false),BK,13);
// the column on the old road, and hunters in the trees beside it
[[1500,770],[1478,812],[1440,838],[1448,882],[1400,870],[1396,914],[1350,892],[1342,934],[1296,908],[1290,950]].forEach((p,i)=>shieldO(p[0],p[1],.9,16));shieldO(1245,925,1.4,22);
[[1200,850],[1130,800],[1185,985],[1105,965]].forEach(p=>{fill(circ(p[0],p[1],25),DK);for(let s of[-1,1]){fill(ell(p[0]+s*8,p[1],6,4),YE)}});
[[1172,872,1228,908],[1155,812,1232,892]].forEach(q=>{stroke(P([[q[0],q[1]],[q[2],q[3]]],false),BK,6);stroke(P([[q[0],q[1]],[q[2],q[3]]],false),WH,3)});
// your wall of people at the mouth of the road, woodcutters at the end of the new gap
[[610,860],[645,890],[600,905],[660,935],[625,945]].forEach(p=>shieldB(p[0],p[1]));shieldB(540,650);shieldB(505,662);
peasant(1090,440,.2,1);peasant(1100,492,-.3,1);peasant(1040,425,2.9);peasant(930,470,3.1);peasant(800,440,3);peasant(960,905,1.2);peasant(330,600,.4);peasant(520,480,2);
// what happens if you cut the last three
{g.setLineDash([4,20]);let p=new Path2D();p.moveTo(1500,440);p.bezierCurveTo(1360,480,1260,400,1140,455);p.bezierCurveTo(1000,500,880,400,640,520);stroke(p,BK,13);stroke(p,RD,8);g.setLineDash([])}
fill(P([[0,1000],[W,1000],[W,H],[0,H]]),DK);txt('WOOD 340   FOOD 120   IRON 15',60,1053,WH,30);txt('THREE TREES FROM BEING OPEN',W/2+40,1053,YE,34,'center');txt('SOLDIERS 9 / 50',W-60,1053,WH,30,'right');
