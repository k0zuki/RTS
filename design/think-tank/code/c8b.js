// THE LONG ROAD HOME: a town on wheels, painted like a Persian miniature
const LA='#1F3F8F',SK='#D9A441',PA='#F2E3BF',PI='#E9A79A',GR='#5E8C61',DG='#2F5D4A',RD='#BE2F2B',TU='#3FA7A3',IN='#1C1A2B',WH='#FFF8E6',BR='#7A4A2A',OR='#E5762E';seed(14);g.lineCap='round';g.lineJoin='round';
fill(P([[0,0],[W,0],[W,H],[0,H]]),PA);
// night land in the picture field
const X0=70,Y0=62,X1=W-70,Y1=838;g.save();g.beginPath();g.rect(X0,Y0,X1-X0,Y1-Y0);g.clip();
fill(P([[X0,Y0],[X1,Y0],[X1,Y1],[X0,Y1]]),LA);for(let i=0;i<120;i++)fill(circ(rr(X0,X1),rr(Y0,220),rr(1.2,3.2)),SK);{fill(circ(1640,130,38),SK);fill(circ(1656,122,33),LA)}
function hill(pts,c){let p=new Path2D();p.moveTo(X0,Y1);p.lineTo(X0,pts[0]);let n=pts.length-1;for(let i=1;i<=n;i++){let x=X0+(X1-X0)*i/n,xp=X0+(X1-X0)*(i-1)/n;p.bezierCurveTo((x+xp)/2,pts[i-1],(x+xp)/2,pts[i],x,pts[i])}p.lineTo(X1,Y1);p.closePath();fill(p,c);stroke(p,IN,4)}
hill([250,190,260,210,270,200],'#7D6BA8');hill([300,270,320,280,330,270],PI);hill([370,350,372,352,380,360],'#E8C27A');
function tuft(x,y,c){for(let k=-2;k<3;k++)stroke(P([[x,y],[x+k*5,y-13+Math.abs(k)*3]],false),c,2.6);fill(circ(x,y-16,4),RD);fill(circ(x-9,y-11,3.2),WH)}
for(let y=400;y<830;y+=50)for(let x=100;x<1840;x+=74){let a=x+((y/50|0)%2)*37+rr(-8,8),b=y+rr(-6,6);if(Math.hypot((a-960)/480,(b-610)/215)>1.02)tuft(a,b,GR)}
function cyp(x,y,s){T(x,y,0,s,()=>{stroke(P([[0,0],[0,-20]],false),BR,8);let p=new Path2D();p.moveTo(0,-160);p.bezierCurveTo(34,-90,32,-24,0,-14);p.bezierCurveTo(-32,-24,-34,-90,0,-160);fill(p,DG);stroke(p,IN,4);for(let k=0;k<5;k++){let q=new Path2D();q.moveTo(-14,-38-k*20);q.quadraticCurveTo(0,-30-k*20,14,-38-k*20);stroke(q,GR,3)}})}
[[130,470,1],[205,440,.85],[1800,450,1],[1735,430,.8],[300,420,.7],[1610,425,.7]].forEach(c=>cyp(...c));
// firelight inside the ring
{let q=g.createRadialGradient(960,610,30,960,610,470);q.addColorStop(0,'#FFE9A8');q.addColorStop(.55,'#F0BE62');q.addColorStop(1,'rgba(232,194,122,0)');g.save();g.translate(0,610);g.scale(1,.46);g.translate(0,-610);g.fillStyle=q;g.beginPath();g.arc(960,610,470,0,7);g.fill();g.restore()}
// a wagon is a building
function wagon(x,y,k,s=1,hurt){T(x,y,0,s,()=>{fill(ell(0,4,74,12),'rgba(28,26,43,.35)');for(let q of[-42,42]){fill(circ(q,-16,21),PA);stroke(circ(q,-16,21),IN,5);for(let a=0;a<4;a++){let t=a*Math.PI/4;stroke(P([[q-Math.cos(t)*19,-16-Math.sin(t)*19],[q+Math.cos(t)*19,-16+Math.sin(t)*19]],false),BR,3)}}
 let b=P([[-66,-28],[66,-28],[72,-62],[-72,-62]]);let C={smith:'#6E6A78',kit:OR,tow:BR,tent:RD,herd:GR,heal:TU,grain:SK,chief:RD}[k];fill(b,C);stroke(b,IN,5);for(let q=-54;q<60;q+=18)fill(circ(q,-45,4),k=='grain'?RD:SK);
 if(k=='smith'){fill(P([[-30,-62],[-22,-92],[24,-92],[32,-62]]),'#4A4654');stroke(P([[-30,-62],[-22,-92],[24,-92],[32,-62]]),IN,5);fill(P([[-10,-64],[-4,-84],[4,-76],[12,-86],[14,-64]]),OR);for(let q=0;q<4;q++)stroke(circ(30+q*7,-104-q*15,6+q*2),'#6E6A78',4)}
 if(k=='kit'){fill(ell(0,-74,30,20),'#4A4654');stroke(ell(0,-74,30,20),IN,5);fill(ell(0,-84,26,8),SK);stroke(ell(0,-84,26,8),IN,4);for(let q=-1;q<2;q++){let p=new Path2D();p.moveTo(q*13,-98);p.quadraticCurveTo(q*13+9,-110,q*13,-122);stroke(p,WH,4)}}
 if(k=='tow'){let p=P([[-26,-62],[-20,-140],[20,-140],[26,-62]]);fill(p,BR);stroke(p,IN,5);stroke(P([[-23,-88],[24,-114]],false),SK,4);stroke(P([[23,-88],[-22,-114]],false),SK,4);let q=P([[-34,-138],[34,-138],[34,-162],[-34,-162]]);fill(q,SK);stroke(q,IN,5);for(let e of[-14,14]){fill(circ(e,-176,10),'#E3B58B');stroke(circ(e,-176,10),IN,4);fill(P([[e-11,-178],[e,-196],[e+11,-178]]),RD)}}
 if(k=='tent'||k=='chief'){let H2=k=='chief'?150:122,p=new Path2D();p.moveTo(-64,-62);p.quadraticCurveTo(-52,-104,0,-H2);p.quadraticCurveTo(52,-104,64,-62);p.closePath();fill(p,k=='chief'?WH:PI);stroke(p,IN,5);for(let q=-1;q<2;q++){let e=new Path2D();e.moveTo(q*32,-64);e.quadraticCurveTo(q*26,-96,0,-H2+4);stroke(e,RD,6)}fill(P([[-13,-62],[0,-96],[13,-62]]),IN);if(k=='chief'){stroke(P([[0,-150],[0,-186]],false),IN,5);fill(P([[0,-186],[40,-176],[0,-164]]),RD)}}
 if(k=='grain'){for(let q of[-34,0,34]){fill(ell(q,-76,20,18),PA);stroke(ell(q,-76,20,18),IN,4)}fill(ell(-17,-98,18,15),PA);stroke(ell(-17,-98,18,15),IN,4)}
 if(k=='heal'){let p=new Path2D();p.moveTo(-58,-62);p.quadraticCurveTo(0,-140,58,-62);p.closePath();fill(p,WH);stroke(p,IN,5);stroke(circ(0,-84,13),TU,6)}
 if(hurt){for(let q=0;q<6;q++){let a=-60+q*24;fill(P([[a-13,-56],[a-3,-104-(q%3)*22],[a+4,-80],[a+15,-98],[a+16,-56]]),q%2?RD:OR)}}})}
function rider(x,y,c,d=1,s=1){T(x,y,0,s,()=>{g.scale(d,1);let h=P([[-44,-26],[-34,-46],[18,-46],[34,-74],[50,-70],[60,-54],[44,-50],[32,-22],[-36,-20]]);[[-32,-24,-46,2],[-20,-24,-14,2],[18,-24,14,2],[28,-26,48,-4]].forEach(l=>{stroke(P([[l[0],l[1]],[l[2],l[3]]],false),IN,11);stroke(P([[l[0],l[1]],[l[2],l[3]]],false),WH,6)});let ta=new Path2D();ta.moveTo(-42,-36);ta.quadraticCurveTo(-66,-34,-62,-4);stroke(ta,IN,8);fill(h,WH);stroke(h,IN,4.5);let b=P([[-13,-42],[-9,-82],[13,-82],[17,-42]]);fill(b,c);stroke(b,IN,4.5);fill(circ(3,-93,11),'#E3B58B');stroke(circ(3,-93,11),IN,4);fill(P([[-10,-95],[3,-118],[16,-95]]),SK);stroke(P([[-10,-95],[3,-118],[16,-95]]),IN,3.5);stroke(P([[6,-70],[40,-84]],false),IN,5);let q=new Path2D();q.arc(36,-84,24,-1.3,1.3);stroke(q,BR,5)})}
function foot(x,y,c,t,d=1,s=1){T(x,y,0,s,()=>{g.scale(d,1);stroke(P([[-5,-16],[-7,0]],false),IN,8);stroke(P([[6,-16],[9,0]],false),IN,8);let b=P([[-15,-12],[-10,-46],[10,-46],[16,-12]]);fill(b,c);stroke(b,IN,4);fill(circ(1,-55,10),'#E3B58B');stroke(circ(1,-55,10),IN,4);fill(ell(1,-63,11,6),t=='cook'?WH:RD);if(t=='spear'){stroke(P([[17,0],[23,-92]],false),IN,5);fill(P([[23,-106],[29,-88],[17,-88]]),WH)}if(t=='sack'){fill(ell(-6,-66,16,11),PA);stroke(ell(-6,-66,16,11),IN,3.5)}})}
// the ring, back half first
const K=['tow','tent','chief','grain','smith','kit','heal','tow'];const num=(n,x,y,c=SK)=>{fill(circ(x,y,20),IN);fill(circ(x,y,16),c);txt(String(n),x,y+9,c==RD?WH:IN,26,'center')};let ring=K.map((k,i)=>{let a=-Math.PI/2+i*Math.PI/4;return{k,x:960+Math.cos(a)*400,y:640+Math.sin(a)*178,i}}).filter(w=>w.i!=4).sort((a,b)=>a.y-b.y);
// the ring curls clockwise from the well
{let p=new Path2D();p.ellipse(960,652,400,178,0,-1.35,Math.PI*1.5-.25);g.setLineDash([4,20]);stroke(p,BR,6);g.setLineDash([])}
{let x=846,y=462;fill(ell(x,y,30,13),'#8D8A96');stroke(ell(x,y,30,13),IN,5);fill(ell(x,y-2,19,7),LA);stroke(P([[x-27,y],[x-27,y-56]],false),IN,8);stroke(P([[x+27,y],[x+27,y-56]],false),IN,8);fill(P([[x-42,y-54],[x,y-84],[x+42,y-54]]),RD);stroke(P([[x-42,y-54],[x,y-84],[x+42,y-54]]),IN,5)}
ring.filter(w=>w.y<639).forEach(w=>{wagon(w.x,w.y,w.k,1.08);num(w.i+1,w.x-66,w.y-88)});
// inside
{for(let k=0;k<9;k++){let a=k*.7;fill(P([[960-26+k*6,640],[950+k*5,560+Math.abs(k-4)*13],[960-10+k*6,640]]),k%2?OR:RD)}stroke(P([[925,646],[995,632]],false),BR,11);stroke(P([[925,632],[995,646]],false),BR,11)}
foot(860,668,TU,'cook');foot(1050,672,'#7D6BA8',0,-1);foot(800,630,OR,'sack');foot(1100,628,GR,0,-1);foot(905,720,RD,0,1);foot(1015,722,TU,0,-1);
for(let q of[[720,680],[765,705],[1180,690]]){fill(ell(q[0],q[1]-16,25,15),WH);stroke(ell(q[0],q[1]-16,25,15),IN,4);fill(circ(q[0]+24,q[1]-22,8),IN);stroke(P([[q[0]-12,q[1]-3],[q[0]-12,q[1]+6]],false),IN,4);stroke(P([[q[0]+12,q[1]-3],[q[0]+12,q[1]+6]],false),IN,4)}
ring.filter(w=>w.y>=639).forEach(w=>{wagon(w.x,w.y,w.k,1.14);num(w.i+1,w.x-68,w.y-92)});{const x=1075,y=822;fill(ell(x,y+8,62,11),'rgba(28,26,43,.3)');stroke(P([[x-44,y-14],[x+40,y-8]],false),IN,13);stroke(P([[x-44,y-14],[x+40,y-8]],false),'#5B4436',7);fill(circ(x-46,y-14,21),'#6E6A78');stroke(circ(x-46,y-14,21),IN,5);for(let k=0;k<4;k++){let t=k*.785;stroke(P([[x-46-Math.cos(t)*18,y-14-Math.sin(t)*18],[x-46+Math.cos(t)*18,y-14+Math.sin(t)*18]],false),IN,3)}for(let k=0;k<4;k++)stroke(circ(x+20+k*6,y-34-k*18,6+k*2.5),'#8D8A96',4)}num(5,960,752,RD);
// the gap where the smith's wagon was lost yesterday: three spears hold it
foot(905,836,RD,'spear',1,1.1);foot(960,844,RD,'spear',1,1.1);foot(1015,836,RD,'spear',-1,1.1);
// night riders
[[230,560],[330,640],[180,690],[300,745],[160,800],[390,810]].forEach(p=>rider(p[0],p[1],'#4A4654',1,.95));[[1690,640],[1770,740]].forEach(p=>rider(p[0],p[1],'#4A4654',-1,.95));
[[395,640,500,650],[455,790,585,770]].forEach(a=>{stroke(P([[a[0],a[1]-40],[a[2],a[3]-60]],false),IN,5);});
g.restore();
// the frame, and below it the order of tomorrow's march
stroke(P([[X0,Y0],[X1,Y0],[X1,Y1],[X0,Y1]]),IN,5);stroke(P([[X0-14,Y0-14],[X1+14,Y0-14],[X1+14,Y1+14],[X0-14,Y1+14]]),SK,12);stroke(P([[X0-24,Y0-24],[X1+24,Y0-24],[X1+24,Y1+24],[X0-24,Y1+24]]),RD,4);
txt("THE ORDER ON THE ROAD",74,922,IN,26);txt('IS THE RING AT NIGHT',74,954,IN,26);txt('PEOPLE 34',74,1012,RD,30);txt('4 DAYS TO WATER',74,1050,LA,30);
K.forEach((k,i)=>{let x=560+i*162;if(i==4){for(let q of[-26,26]){fill(circ(x+q,1034,13),PA);stroke(circ(x+q,1034,13),IN,4);stroke(P([[x+q-11,1034],[x+q+11,1034]],false),BR,2.5);stroke(P([[x+q,1023],[x+q,1045]],false),BR,2.5)}stroke(P([[x-26,1034],[x+26,1034]],false),BR,6);for(let q=0;q<3;q++)stroke(circ(x-8+q*9,1008-q*17,6+q*2),'#8D8A96',4)}else wagon(x,1046,k,.62);num(i+1,x-54,960,i==4?RD:SK)});stroke(P([[480,1056],[1850,1056]],false),BR,6);