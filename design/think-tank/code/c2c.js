// BORROWED FACES: big flat masks, tiny bodies, storybook snow
const S='#EFE7D6',I='#1C1720',RD='#D5362B',OC='#E5A22A',TE='#1E7F7B',WH='#FFF9EC',GR='#C9BFAE',BR='#7A4A2B';
fill(P([[0,0],[W,0],[W,H],[0,H]]),S);seed(11);
for(let i=0;i<9;i++){let x=rr(0,W),y=rr(0,H);fill(ell(x,y,rr(150,330),rr(40,90)),'#E6DCC8')}
// path as footprints
for(let i=0;i<150;i++){let t=i/150,x=480+t*930+rr(-22,22),y=560+Math.sin(t*4)*70+rr(-20,20);fill(ell(x,y,7,4),GR)}
function tree(x,y,s){T(x,y,0,s,()=>{fill(ell(0,4,34,8),GR);fill(P([[-6,0],[6,0],[4,-40],[-4,-40]]),I);for(let k=0;k<3;k++)fill(P([[-38+k*8,-24-k*34],[38-k*8,-24-k*34],[0,-84-k*30]]),I);fill(P([[-14,-118],[14,-118],[0,-146]]),WH)})}

function slit(dx,y,w,hh,r=0){for(let s of[-1,1])fill(ell(s*dx,y,w,hh,s*r),I)}
function jaw(y,w,crook=0){let p=P([[-w,y],[w,y+crook],[w-5,y+15+crook],[-w+5,y+13]]);fill(p,I);for(let i=0;i<5;i++){let x=-w+3+i*(2*w-6)/5;fill(P([[x,y+1+crook*i/5],[x+(2*w-6)/5-1.6,y+1+crook*i/5],[x+(2*w-6)/5-2.4,y+(i%2?9:7)+crook*i/5],[x+1,y+(i%2?8:10)+crook*i/5]]),WH)}}
let M={
 bear(){fill(P([[-32,-16],[-24,-40],[-8,-28]]),BR);stroke(P([[-32,-16],[-24,-40],[-8,-28]]),I,4);fill(P([[32,-16],[28,-36],[8,-28]]),BR);stroke(P([[32,-16],[28,-36],[8,-28]]),I,4);let p=P([[-30,-22],[28,-26],[33,8],[18,34],[-16,36],[-33,10]]);fill(p,BR);stroke(p,I,5);slit(13,-6,8,4,.35);fill(P([[-6,2],[7,1],[1,10]]),I);jaw(14,18,-3)},
 goat(){for(let s of[-1,1]){let p=new Path2D();p.moveTo(s*8,-22);p.quadraticCurveTo(s*10,-66,s*42,-60);p.quadraticCurveTo(s*24,-46,s*22,-16);p.closePath();fill(p,GR);stroke(p,I,4)}let p=P([[-24,-26],[24,-22],[15,26],[2,42],[-13,28]]);fill(p,WH);stroke(p,I,5);slit(11,-6,7,3.5,-.4);jaw(16,11,2);fill(P([[-5,40],[7,40],[3,62]]),I)},
 crow(){let p=P([[-30,-6],[-20,-30],[8,-32],[24,-14],[18,20],[-14,24]]);fill(p,I);let b=P([[2,-12],[64,16],[10,18]]);fill(b,GR);stroke(b,I,4);stroke(P([[6,6],[56,15]],false),I,3);fill(ell(2,-14,7,3.4,.3),WH);for(let k=0;k<4;k++)fill(P([[-22+k*9,-26],[-34+k*12,-54+k*3],[-12+k*9,-28]]),I)},
 hare(){for(let s of[-1,1]){let p=ell(s*12,-46,8,30,s*.2+(s>0?.25:0));fill(p,GR);stroke(p,I,4)}let p=P([[-24,-20],[24,-20],[26,6],[10,28],[-10,28],[-26,6]]);fill(p,GR);stroke(p,I,5);slit(11,-5,6,4,.2);jaw(9,9)},
 owl(){let p=P([[-34,-38],[-14,-26],[14,-26],[34,-36],[28,14],[0,34],[-28,14]]);fill(p,GR);stroke(p,I,5);slit(13,-4,10,10);fill(P([[-6,6],[6,6],[1,26]]),WH);stroke(P([[-6,6],[6,6],[1,26]]),I,3)},
 sun(){for(let k=0;k<14;k++){let a=k*Math.PI/7,L=k%2?62:48;let p=P([[Math.cos(a-.17)*30,Math.sin(a-.17)*30],[Math.cos(a+.06)*L,Math.sin(a+.06)*L],[Math.cos(a+.17)*30,Math.sin(a+.17)*30]]);fill(p,OC);stroke(p,I,3)}fill(circ(0,0,33),OC);stroke(circ(0,0,33),I,5);slit(13,-7,8,5.5,.25);jaw(9,16,2)}};
function eyes(dx,y,r){for(let s of[-1,1]){fill(circ(s*dx,y,r+2),WH);fill(circ(s*dx,y,r),I)}}
function teeth(y,w){fill(P([[-w,y],[w,y],[w-3,y+7],[-w+3,y+7]]),I);for(let i=0;i<3;i++)fill(P([[-w+3+i*(2*w-6)/3,y],[-w+3+(i+1)*(2*w-6)/3,y],[-w+3+(i+.5)*(2*w-6)/3,y+5]]),WH)}
function body(col,lean=0,arm){fill(ell(0,52,22,6),'#CFC4AF');fill(P([[-6,34],[-12,52],[-5,52],[0,38]]),I);fill(P([[2,34],[10,52],[17,52],[8,36]]),I);let p=P([[-13,8],[13,8],[19,42],[-19,42]]);fill(p,col);stroke(p,I,4);if(arm){g.save();g.translate(16,22);g.rotate(arm);stroke(P([[0,0],[34,0]],false),I,5);fill(P([[26,-10],[42,-7],[42,7],[26,10]]),WH);stroke(P([[26,-10],[42,-7],[42,7],[26,10]]),I,3);g.restore()}}
function who(x,y,m,col,s=.8,dir=1,arm=0,rot=0){s*=1.18;T(x,y,rot,1,()=>{g.scale(s*dir,s);body(col,0,arm);if(m){g.save();g.translate(0,-14);g.scale(.98,.98);M[m]();g.restore()}else{fill(circ(0,-4,13),'#E9B98E');stroke(circ(0,-4,13),I,4);fill(circ(3,-5,2),I);fill(circ(10,-5,2),I);fill(P([[-13,-8],[13,-8],[8,-19],[-8,-19]]),I)}})}
// houses are masks, the door is the mouth
function house(x,y,m,s,col){T(x,y,0,s,()=>{fill(ell(0,40,62,12),GR);let p=P([[-50,40],[-50,-20],[0,-62],[50,-20],[50,40]]);fill(p,col);stroke(p,I,5);fill(P([[-60,-14],[0,-66],[60,-14],[52,-6],[0,-50],[-52,-6]]),I);fill(P([[-58,-20],[0,-70],[58,-20],[0,-60]]),WH);g.save();g.translate(0,-4);g.scale(.82,.82);M[m]();g.restore();let d=new Path2D();d.moveTo(-15,40);d.lineTo(-15,28);d.quadraticCurveTo(0,14,15,28);d.lineTo(15,40);fill(d,I)})}

const HX=330,HY=560;
[[80,230],[160,170],[250,215],[60,940],[150,1000],[250,960],[1000,130],[1080,95],[1160,150],[1090,200],[960,205],[900,985],[985,1030],[1070,985],[1840,960],[1760,1010],[1290,960],[1250,130],[700,130],[620,170]].forEach(t=>tree(t[0],t[1],rr(1,1.35)));
house(HX,HY,'bear',2.5,RD);house(590,330,'crow',1.4,'#B52C24');house(150,820,'hare',1.35,'#B52C24');house(420,880,'goat',1.4,'#B52C24');
house(1690,470,'goat',2.5,TE);house(1480,250,'crow',1.35,'#186763');house(1800,800,'owl',1.35,'#186763');house(1530,850,'bear',1.4,'#186763');
// the Sun thaws the way: green behind it, thorns of ice in front
{let q=new Path2D();q.moveTo(1420,610);q.bezierCurveTo(1250,560,1120,650,865,590);g.lineCap='round';stroke(q,'#B9A67A',74);stroke(q,'#7E8B4A',56);seed(8);for(let k=0;k<70;k++){let t=R(),x=1420-555*t,y=600+Math.sin(t*5.5)*16+rr(-22,22);stroke(P([[x,y],[x+rr(-4,4),y-12]],false),'#4E6130',3)}
 for(let k=0;k<13;k++){let x=672+Math.sin(k*2.2)*26,y=470+k*26,h=rr(56,92);let p=P([[x-17,y],[x-5,y-h],[x+4,y-h*.55],[x+13,y-h*.8],[x+20,y]]);fill(p,k%2?'#BFD6DC':'#DDEBEC');stroke(p,I,4)}}
who(545,560,'bear',RD,.95,1,-.4);who(585,700,'goat',RD,.95,1,-.3);
who(800,335,'crow',RD,.88,1);who(1010,740,'bear',RD,.95,1,-.5);who(1060,440,'goat',RD,.92,1,-.3);
who(1170,520,'bear',TE,.95,-1,-.5);who(1260,700,'goat',TE,.95,-1,-.4);who(1170,800,'crow',TE,.9,-1);who(1320,600,'bear',TE,.95,-1,-.3);who(1290,470,'hare',TE,.88,-1);
who(320,750,null,RD,.85,1);who(260,745,null,RD,.7,1);who(1600,650,null,TE,.85,-1);
// the run: a bare face carries the Sun
const RX=865,RY=560;{let q=new Path2D();q.moveTo(RX+30,RY-10);q.bezierCurveTo(RX+90,RY-40,RX+110,RY+50,RX+190,RY+10);q.bezierCurveTo(RX+120,RY+70,RX+80,RY-6,RX+26,RY+16);fill(q,RD);stroke(q,I,3)}
// carried, not worn: both arms round it, a bare worried face over the rim
T(RX+16,RY,.16,1.9,()=>{for(let q of[-9,9]){stroke(P([[q,-14],[q+(q>0?9:-9),2]],false),I,8)}let b=P([[-15,-46],[13,-46],[20,-10],[-20,-10]]);fill(b,RD);stroke(b,I,4);fill(circ(-1,-58,13),'#EBC29A');stroke(circ(-1,-58,13),I,4);let h=P([[-14,-60],[-11,-73],[3,-76],[13,-68],[12,-59],[4,-66]]);fill(h,I);fill(circ(-7,-57,2),I);fill(circ(1,-57,2),I);stroke(P([[-7,-50],[-1,-52]],false),I,2.4)});
T(RX-36,RY-46,-.42,1.02,()=>M.sun());
for(let q of[[[RX+22,RY-74],[RX-20,RY-92],[RX-52,RY-70]],[[RX+26,RY-46],[RX+2,RY-12],[RX-44,RY-10]]]){stroke(P(q,false),I,17);stroke(P(q,false),RD,10);let e=q[2];fill(circ(e[0],e[1],7),'#EBC29A');stroke(circ(e[0],e[1],7),I,3)}
// night, with the Sun as the only day
let n=document.createElement('canvas');n.width=W;n.height=H;let k=n.getContext('2d');k.fillStyle='#676DA0';k.fillRect(0,0,W,H);function hole(x,y,r,c0,soft){let q=k.createRadialGradient(x,y,r*soft,x,y,r);q.addColorStop(0,c0);q.addColorStop(1,'rgba(103,109,160,0)');k.fillStyle=q;k.beginPath();k.arc(x,y,r,0,7);k.fill()}
hole(RX,RY,430,'#FFFFFF',.86);hole(HX,HY+90,210,'rgba(255,214,150,.85)',.1);hole(1690,590,210,'rgba(255,214,150,.85)',.1);
g.globalCompositeOperation='multiply';g.drawImage(n,0,0);g.globalCompositeOperation='source-over';stroke(circ(RX,RY,398),'rgba(229,162,42,.75)',4);
// what the Sun remembers
fill(P([[0,1000],[W,1000],[W,H],[0,H]]),I);T(74,1041,0,.52,()=>M.sun());txt('THE SUN REMEMBERS',130,1052,OC,28);
function mem(x,t){fill(circ(x,1040,24),'#3A3140');g.save();g.translate(x,1040);g.strokeStyle=OC;g.fillStyle=OC;g.lineWidth=4;if(t==0){fill(ell(0,2,15,10),OC);stroke(P([[-6,-4],[-2,6]],false),I,3);stroke(P([[2,-5],[6,5]],false),I,3)}if(t==1){let p=new Path2D();p.arc(-4,0,14,-1.2,1.2);stroke(p,OC,4);stroke(P([[-12,0],[14,0]],false),OC,3)}g.restore()}
mem(500,0);txt('a baker',535,1050,WH,26);mem(690,1);txt('a hunter',725,1050,WH,26);
txt('BRING IT HOME BEFORE DAWN',W-60,1052,WH,28,'right');
