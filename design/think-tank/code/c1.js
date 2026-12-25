// SOUNDING: seen from straight above, only sound draws the world
const K={ink:[4,8,14],mint:[126,226,198],amb:'#F4B649',red:'#E9523C',wh:'#EAF3E8',mid:'#2C6E70'};
let rings=[{x:610,y:600,R:820,L:430,p:1},{x:985,y:310,R:250,L:170,p:.95},{x:1120,y:690,R:130,L:110,p:.8},{x:1230,y:640,R:120,L:110,p:.7}];
function V(x,y){let v=0;for(let r of rings){let d=Math.hypot(x-r.x,y-r.y);if(d<r.R)v=Math.max(v,r.p*Math.exp(-(r.R-d)/r.L)*(1-.35*d/900))}let d=Math.hypot(x-610,y-600);v=Math.max(v,.75*Math.exp(-Math.pow(d/210,2)));return v}
let im=g.createImageData(W,H),h=(x,y)=>fbm(x/330+3,y/330+7);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){let a=h(x,y),b=h(x+1.5,y),d=h(x,y+1.5),gr=Math.hypot(b-a,d-a)/1.5+1e-5,N=22,t=a*N,f=Math.abs(t-Math.round(t))/(gr*N),v=V(x,y);
 let maj=Math.round(t)%4==0,l=Math.max(0,1-f/(maj?1.7:1))*v*(maj?1:.62);let s=(b-a+d-a)*60*v; let gl=v*.07+Math.max(0,s)*.12;
 let i=(y*W+x)*4;for(let k=0;k<3;k++)im.data[i+k]=K.ink[k]+(K.mint[k])*(l*.9+gl);im.data[i+3]=255}
g.putImageData(im,0,0);
function ringD(x,y,rs,col,w,a=1){rs.forEach((r,i)=>{g.globalAlpha=a*(1-i/(rs.length+1));stroke(circ(x,y,r),col,w)});g.globalAlpha=1}
stroke(circ(610,600,820),'rgba(190,250,230,.9)',3);
ringD(985,310,[250,195,140,85],K.amb,3,.9);
ringD(1120,690,[130,90,55],K.amb,2,.8);ringD(1230,640,[120,80,45],K.amb,2,.7);
// enemy noises: rings without outlines
ringD(1630,250,[120,82,46],K.red,3,1);ringD(1735,820,[70,42],K.red,3,.9);ringD(1480,900,[40,22],K.red,3,.8);
[[1630,250],[1735,820],[1480,900]].forEach(p=>{txt('?',p[0],p[1]+10,K.red,30,'center','Arial')});
// village of bells joined by tubes
let B=[[610,600,62,'BELL'],[470,520,40],[485,690,40],[705,470,40],[745,680,44],[600,770,34],[590,440,30]];
g.lineCap='round';for(let b of B.slice(1)){let p=P([[610,600],[b[0],b[1]]],false);stroke(p,'#0A1016',22);stroke(p,'#C98A2E',16);stroke(p,'#3A2A14',10);g.setLineDash([3,11]);stroke(p,'#F4B649',10);g.setLineDash([])}
B.forEach((b,i)=>{let[x,y,r]=b;let q=g.createRadialGradient(x,y,r*.2,x,y,r*2.4);q.addColorStop(0,'rgba(244,182,73,.33)');q.addColorStop(1,'rgba(244,182,73,0)');fill(circ(x,y,r*2.4),q);
 fill(circ(x,y,r+6),'#0A1016');fill(circ(x,y,r),'#8C5A1E');fill(circ(x,y,r-6),'#2B1C0C');fill(circ(x,y,r-10),'#F4B649');
 for(let k=0;k<8;k++){let a=k*Math.PI/4+.2;fill(circ(x+Math.cos(a)*(r-3),y+Math.sin(a)*(r-3),3),'#FFE1A0')}});
function icon(i,x,y){g.save();g.translate(x,y);g.strokeStyle='#2B1C0C';g.fillStyle='#2B1C0C';g.lineWidth=6;g.beginPath();
 if(i==0){g.moveTo(-26,22);g.quadraticCurveTo(-20,-30,0,-32);g.quadraticCurveTo(20,-30,26,22);g.closePath();g.fill();g.beginPath();g.arc(0,28,8,0,7);g.fill()}
 if(i==1){g.moveTo(-14,12);g.lineTo(12,-14);g.moveTo(2,-16);g.lineTo(16,-2);g.stroke()} if(i==2){g.moveTo(-14,8);g.quadraticCurveTo(0,-20,14,8);g.stroke();g.beginPath();g.moveTo(0,-6);g.lineTo(0,16);g.stroke()}
 if(i==3){g.arc(0,0,12,0,7);g.stroke();g.beginPath();g.arc(0,0,3,0,7);g.fill()} if(i==4){g.moveTo(0,-18);g.lineTo(0,18);g.moveTo(0,18);g.lineTo(-10,6);g.moveTo(0,18);g.lineTo(10,6);g.stroke()}
 if(i==5){g.moveTo(-12,0);g.lineTo(12,0);g.moveTo(0,-12);g.lineTo(0,12);g.stroke()} if(i==6){g.rect(-9,-9,18,18);g.stroke()} g.restore()}
B.forEach((b,i)=>icon(i,b[0],b[1]));
// divers: seen from above: round helmet, shoulders, tool
function diver(x,y,a,kind,col='#F4B649',s=1.35){T(x,y,a,s,()=>{fill(ell(0,0,10,17),'#05080D');fill(ell(0,0,8,15),col);
 if(kind=='harpoon'){stroke(P([[2,12],[36,12]],false),'#EAF3E8',3);fill(P([[36,7],[46,12],[36,17]]),'#EAF3E8')}
 if(kind=='hammer'){stroke(P([[2,12],[24,14]],false),'#EAF3E8',3);fill(P([[20,5],[29,5],[29,23],[20,23]]),'#EAF3E8')}
 if(kind=='horn'){fill(P([[6,8],[30,0],[30,24]]),'#EAF3E8')}
 fill(circ(0,0,9),'#05080D');fill(circ(0,0,7.5),'#EAF3E8');stroke(P([[3,-5],[3,5]],false),'#05080D',3)})}
[[1080,660,.1,'harpoon'],[1100,715,.1,'harpoon'],[1145,680,.0,'harpoon'],[1210,620,.1,'hammer'],[1240,665,.1,'horn'],[935,330,-.6,'hammer'],[1010,345,-1.4,'hammer'],[985,265,1.4,'hammer'],[830,560,-.3,''],[870,535,-.3,'']].forEach(d=>diver(...d));
// own mine: crystal vein
[[975,305],[1000,300],[985,322]].forEach((p,i)=>fill(P([[p[0],p[1]-18],[p[0]+9,p[1]],[p[0],p[1]+12],[p[0]-9,p[1]]]),'#EAF3E8'));
// enemies caught by the ping
[[1385,560,3.1],[1412,610,3.1],[1378,655,3.2],[1425,520,3]].forEach(e=>{diver(e[0],e[1],e[2],'harpoon',K.red);});
// a very large outline just at the edge of the ping
g.globalAlpha=.75;let q=new Path2D();q.moveTo(1180,985);q.bezierCurveTo(1230,900,1330,880,1395,800);q.bezierCurveTo(1410,860,1390,900,1360,930);q.bezierCurveTo(1330,980,1270,1020,1180,985);stroke(q,'rgb(170,240,220)',3);for(let k=0;k<9;k++){let x=1215+k*18,y=978-k*13;stroke(P([[x,y],[x+8,y-26]],false),'rgb(170,240,220)',2)}g.globalAlpha=1;
// interface
let bx=60,by=1010;txt('LOUDNESS',bx,by-18,'#7EE2C6',20,'left','Arial');for(let i=0;i<30;i++){g.fillStyle=i<19?(i>15?K.red:K.amb):'#12262B';g.fillRect(bx+i*13,by,9,24)}
txt('AIR 7:20',480,by+22,K.wh,26,'left','Arial');txt('DIVERS 10 / 30',640,by+22,K.wh,26,'left','Arial');
txt('SPACE: RING THE BELL',W-60,by+22,'#7EE2C6',24,'right','Arial');
