// BORROWED FACES: big flat masks, tiny bodies, storybook snow
const S='#EFE7D6',I='#1C1720',RD='#D5362B',OC='#E5A22A',TE='#1E7F7B',WH='#FFF9EC',GR='#C9BFAE',BR='#7A4A2B';
fill(P([[0,0],[W,0],[W,H],[0,H]]),S);seed(11);
for(let i=0;i<9;i++){let x=rr(0,W),y=rr(0,H);fill(ell(x,y,rr(150,330),rr(40,90)),'#E6DCC8')}
// path as footprints
for(let i=0;i<150;i++){let t=i/150,x=480+t*930+rr(-22,22),y=560+Math.sin(t*4)*70+rr(-20,20);fill(ell(x,y,7,4),GR)}
function tree(x,y,s){T(x,y,0,s,()=>{fill(ell(0,4,34,8),GR);fill(P([[-6,0],[6,0],[4,-40],[-4,-40]]),I);for(let k=0;k<3;k++)fill(P([[-38+k*8,-24-k*34],[38-k*8,-24-k*34],[0,-84-k*30]]),I);fill(P([[-14,-118],[14,-118],[0,-146]]),WH)})}
[[90,250],[170,190],[250,240],[60,900],[150,980],[260,930],[1010,120],[1090,90],[1170,140],[1090,190],[930,980],[1010,1020],[1830,980],[1750,1030],[880,170],[1260,1000]].forEach(t=>tree(t[0],t[1],rr(.9,1.25)));
let M={
 bear(){fill(circ(-22,-20,11),I);fill(circ(22,-20,11),I);fill(ell(0,0,31,29),BR);stroke(ell(0,0,31,29),I,5);fill(ell(0,11,15,12),OC);fill(ell(0,5,7,5),I);eyes(12,-6,5);teeth(18,7)},
 goat(){for(let s of[-1,1]){let p=new Path2D();p.moveTo(s*8,-22);p.quadraticCurveTo(s*14,-60,s*40,-52);p.quadraticCurveTo(s*24,-44,s*22,-16);p.closePath();fill(p,OC);stroke(p,I,4)}let p=P([[-24,-24],[24,-24],[14,22],[0,36],[-14,22]]);fill(p,WH);stroke(p,I,5);fill(P([[-6,34],[6,34],[0,56]]),I);eyes(10,-6,5);fill(P([[-5,16],[5,16],[0,22]]),RD)},
 owl(){let p=P([[-32,-36],[-14,-24],[14,-24],[32,-36],[28,14],[0,32],[-28,14]]);fill(p,GR);stroke(p,I,5);for(let s of[-1,1]){fill(circ(s*13,-4,12),WH);stroke(circ(s*13,-4,12),I,4);fill(circ(s*13,-4,5),I)}fill(P([[-6,6],[6,6],[0,20]]),OC)},
 crow(){let p=new Path2D();p.ellipse(-2,-4,28,26,0,0,7);fill(p,I);let b=P([[6,-10],[58,8],[8,14]]);fill(b,OC);stroke(b,I,4);fill(circ(4,-10,7),WH);fill(circ(6,-10,3),I);fill(P([[-20,-24],[-34,-46],[-8,-30]]),I);fill(P([[-10,-28],[-12,-52],[4,-30]]),I)},
 hare(){for(let s of[-1,1]){let p=ell(s*12,-44,8,28,s*.16);fill(p,WH);stroke(p,I,4);fill(ell(s*12,-42,3,18,s*.16),RD)}fill(circ(0,0,25),WH);stroke(circ(0,0,25),I,5);eyes(10,-3,4);fill(P([[-4,7],[4,7],[0,12]]),RD)},
 sun(){for(let k=0;k<12;k++){let a=k*Math.PI/6;let p=P([[Math.cos(a-.2)*30,Math.sin(a-.2)*30],[Math.cos(a)*54,Math.sin(a)*54],[Math.cos(a+.2)*30,Math.sin(a+.2)*30]]);fill(p,k%2?RD:OC);stroke(p,I,3)}fill(circ(0,0,32),OC);stroke(circ(0,0,32),I,5);eyes(12,-6,6);teeth(8,10)}};
function eyes(dx,y,r){for(let s of[-1,1]){fill(circ(s*dx,y,r+2),WH);fill(circ(s*dx,y,r),I)}}
function teeth(y,w){fill(P([[-w,y],[w,y],[w-3,y+7],[-w+3,y+7]]),I);for(let i=0;i<3;i++)fill(P([[-w+3+i*(2*w-6)/3,y],[-w+3+(i+1)*(2*w-6)/3,y],[-w+3+(i+.5)*(2*w-6)/3,y+5]]),WH)}
function body(col,lean=0,arm){fill(ell(0,52,22,6),'#CFC4AF');fill(P([[-6,34],[-12,52],[-5,52],[0,38]]),I);fill(P([[2,34],[10,52],[17,52],[8,36]]),I);let p=P([[-13,8],[13,8],[19,42],[-19,42]]);fill(p,col);stroke(p,I,4);if(arm){g.save();g.translate(16,22);g.rotate(arm);stroke(P([[0,0],[34,0]],false),I,5);fill(P([[26,-10],[42,-7],[42,7],[26,10]]),WH);stroke(P([[26,-10],[42,-7],[42,7],[26,10]]),I,3);g.restore()}}
function who(x,y,m,col,s=.8,dir=1,arm=0,rot=0){T(x,y,rot,1,()=>{g.scale(s*dir,s);body(col,0,arm);if(m){g.save();g.translate(0,-14);g.scale(.98,.98);M[m]();g.restore()}else{fill(circ(0,-4,13),'#E9B98E');stroke(circ(0,-4,13),I,4);fill(circ(3,-5,2),I);fill(circ(10,-5,2),I);fill(P([[-13,-8],[13,-8],[8,-19],[-8,-19]]),I)}})}
// houses are masks, the door is the mouth
function house(x,y,m,s,col){T(x,y,0,s,()=>{fill(ell(0,40,62,12),GR);let p=P([[-50,40],[-50,-20],[0,-62],[50,-20],[50,40]]);fill(p,col);stroke(p,I,5);fill(P([[-60,-14],[0,-66],[60,-14],[52,-6],[0,-50],[-52,-6]]),I);fill(P([[-58,-20],[0,-70],[58,-20],[0,-60]]),WH);g.save();g.translate(0,-4);g.scale(.82,.82);M[m]();g.restore();let d=new Path2D();d.moveTo(-15,40);d.lineTo(-15,28);d.quadraticCurveTo(0,14,15,28);d.lineTo(15,40);fill(d,I)})}
house(300,520,'sun',2.5,RD);house(545,350,'bear',1.35,'#B52C24');house(130,690,'hare',1.2,'#B52C24');house(490,760,'crow',1.35,'#B52C24');house(300,850,'owl',1.2,'#B52C24');
house(1660,470,'sun',2.3,TE);house(1450,250,'goat',1.3,'#186763');house(1800,740,'owl',1.25,'#186763');house(1540,800,'bear',1.3,'#186763');
// queue walking into the bear house: bare faces in, bears out
[[640,470,null],[690,500,null],[736,532,null]].forEach(q=>who(q[0],q[1],q[2],RD,.72,-1));who(470,440,'bear',RD,.78,-1,-.4);
who(395,680,null,RD,.7);who(200,770,'hare',RD,.72);
// fight
who(860,560,'bear',RD,.86,1,-.6);who(905,650,'bear',RD,.86,1,-.2);who(800,640,'crow',RD,.82,1);who(840,730,'goat',RD,.82,1,-.4);who(760,560,'owl',RD,.8,1);
who(1085,560,'goat',TE,.86,-1,-.5);who(1120,650,'goat',TE,.86,-1,-.2);who(1190,590,'bear',TE,.86,-1,-.4);who(1210,700,'owl',TE,.8,-1);who(1060,735,'hare',TE,.8,-1);
// fallen masks and the rush for them
function fallen(x,y,m,rot,rank){for(let k=0;k<16;k++){let a=k*Math.PI/8;stroke(P([[x+Math.cos(a)*48,y+Math.sin(a)*40],[x+Math.cos(a)*60,y+Math.sin(a)*50]],false),RD,4)}T(x,y,rot,.8,()=>M[m]());for(let k=0;k<rank;k++)fill(P([[x-14+k*14,y+46],[x-9+k*14,y+56],[x-19+k*14,y+56]]),OC)}
fallen(985,600,'sun',.5,3);fallen(965,770,'bear',-.7,1);
who(935,860,null,TE,.72,-1);who(895,800,null,RD,.72,1);who(1035,470,null,TE,.72,1);
// interface
fill(P([[0,1012],[W,1012],[W,H],[0,H]]),I);let mx=80;['bear','crow','goat','owl','hare','sun'].forEach((m,i)=>{T(mx+i*150,1050,0,.52,()=>{M[m]()});txt(['4','2','1','3','2','0'][i],mx+42+i*150,1060,WH,30)});
txt('BARE FACES 7',1080,1058,WH,28);txt('YOUR SUN MASK LIES IN THE SNOW',W-50,1058,OC,28,'right');
