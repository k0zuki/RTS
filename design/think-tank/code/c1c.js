
// SOUNDING 2: the pumps are stopped, the village holds its breath
const M=[126,226,198],AM='#F4B649',RE='#E9523C',WHT='#EAF3E8',BG='#04080E',MINT='#7EE2C6';
let im=g.createImageData(W,H),h=(x,y)=>fbm(x/330+9.2,y/330+4.4);
let src=[{x:1390,y:395,R:235,p:.95}]; // the only noise: the patrol
for(let y=0;y<H;y++)for(let x=0;x<W;x++){let a=h(x,y),b=h(x+1.5,y),d=h(x,y+1.5),gr=Math.hypot(b-a,d-a)/1.5+1e-5,N=17,t=a*N,f=Math.abs(t-Math.round(t))/(gr*N),maj=Math.round(t)%4==0;
 let known=Math.max(0,1-Math.max(0,Math.hypot((x-900)/1150,(y-540)/760)-.78)*7);known=Math.max(0,Math.min(1,known));let v=.30*known;for(let r of src){let q=Math.hypot(x-r.x,y-r.y);if(q<r.R)v=Math.max(v,r.p*(1-q/r.R*.35))}
 let l=Math.max(0,1-f/(maj?1.6:1))*v*(maj?1:.55),i=(y*W+x)*4;[4,8,14].forEach((k,j)=>im.data[i+j]=k+M[j]*l*.95+v*M[j]*.05);im.data[i+3]=255}
g.putImageData(im,0,0);g.lineCap='round';
// village, silent: outlines only
const cx=560,cy=590;let B=[[cx,cy,70,0],[cx-165,cy-85,46,1],[cx-140,cy+120,46,2],[cx+115,cy-150,46,3],[cx+165,cy+95,50,4],[cx-10,cy+205,40,5],[cx-40,cy-200,36,6]];
for(let b of B.slice(1)){let p=P([[cx,cy],[b[0],b[1]]],false);stroke(p,BG,26);stroke(p,'#6A4A1C',18);stroke(p,BG,12)}
B.forEach(b=>{fill(circ(b[0],b[1],b[2]+7),BG);stroke(circ(b[0],b[1],b[2]),'#A87A2C',4);fill(circ(b[0],b[1],b[2]-7),'#1C140A')});
const IC='#D79E3C';function ic(i,x,y,s=1.35){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=IC;g.fillStyle=IC;g.lineWidth=5;g.beginPath();
 if(i==1){g.moveTo(-13,13);g.lineTo(9,-9);g.stroke();fill(P([[2,-17],[17,-2],[10,5],[-5,-10]]),IC)}
 if(i==2){for(let k=-1;k<2;k++){g.moveTo(k*10,14);g.quadraticCurveTo(k*10-9,0,k*10,-6);g.quadraticCurveTo(k*10+7,-12,k*10,-18)}g.stroke()}
 if(i==3){fill(circ(0,-6,9),IC);fill(P([[-14,16],[-10,2],[10,2],[14,16]]),IC)}
 if(i==4){g.arc(0,0,15,0,7);g.stroke();for(let k=0;k<3;k++){let a=k*2.09-.5;stroke(P([[0,0],[Math.cos(a)*13,Math.sin(a)*13]],false),IC,6)}}
 if(i==5){g.moveTo(-12,0);g.lineTo(12,0);g.moveTo(0,-12);g.lineTo(0,12);g.stroke()} if(i==6){g.rect(-10,-10,20,20);g.stroke()}g.restore()}
B.slice(1).forEach(b=>ic(b[3],b[0],b[1],b[2]/36));
ic; // pumps are stopped: a bar across the fan
stroke(P([[cx+165-30,cy+95+30],[cx+165+30,cy+95-30]],false),RE,7);
// the breath: one ring of air round the bell
stroke(circ(cx,cy,92),'#152A30',14);{let p=new Path2D();p.arc(cx,cy,92,-Math.PI/2,-Math.PI/2+Math.PI*2*.27);stroke(p,WHT,14)}
txt('AIR',cx-112,cy-6,WHT,30,'right','Arial');txt('0:48',cx-112,cy+34,WHT,42,'right','Arial');
// behind the glass: two people at supper, not talking
{g.save();g.clip(circ(cx,cy,62));let q=g.createRadialGradient(cx,cy-20,4,cx,cy,70);q.addColorStop(0,'#8A5A18');q.addColorStop(1,'#2A1A08');g.fillStyle=q;g.fillRect(cx-70,cy-70,140,140);
 for(let d of[-1,1]){fill(P([[cx+d*50,cy+62],[cx+d*46,cy+6],[cx+d*36,cy-6],[cx+d*22,cy+2],[cx+d*18,cy+62]]),'#120A03');fill(circ(cx+d*31,cy-17,14),AM);fill(circ(cx+d*25,cy-18,2.4),'#120A03');stroke(P([[cx+d*30,cy+8],[cx+d*12,cy+24]],false),'#120A03',8)}
 fill(P([[cx-60,cy+28],[cx+60,cy+28],[cx+60,cy+36],[cx-60,cy+36]]),AM);fill(ell(cx-13,cy+25,9,4),WHT);fill(ell(cx+13,cy+25,9,4),WHT);fill(circ(cx,cy-44,6),'#FFE3A0');g.restore();stroke(circ(cx,cy,63),AM,4)}
// people from above. The suit is the job
function diver(x,y,a,k,col,s=1.7,still){T(x,y,a,s,()=>{
 if(k=='boots'){fill(ell(-1,0,14,22),BG);fill(ell(-1,0,12,20),col)}else{fill(ell(0,0,11,18),BG);fill(ell(0,0,9,16),col)}
 if(k=='harpoon'){stroke(P([[0,14],[40,14]],false),WHT,3.4);fill(P([[38,8],[50,14],[38,20]]),WHT)}
 if(k=='hammer'){stroke(P([[2,13],[24,15]],false),WHT,3.4);fill(P([[20,4],[31,4],[31,26],[20,26]]),WHT)}
 if(k=='horn'){fill(P([[7,0],[36,-15],[36,15]]),WHT);fill(ell(36,0,4,15),col)}
 if(k=='tank'){fill(P([[-24,-9],[-9,-9],[-9,9],[-24,9]]),WHT);stroke(P([[-24,-9],[-9,-9],[-9,9],[-24,9]]),BG,2)}
 fill(circ(0,0,10),BG);fill(circ(0,0,8),still?BG:WHT);stroke(circ(0,0,8),still?col:WHT,2.4);stroke(P([[3,-5],[3,5]],false),still?col:BG,3)})}
// own salvage crew, standing still beside the wreck
{let w=P([[930,770],[990,735],[1170,748],[1235,790],[1150,832],[985,826]]);stroke(w,'#4F8F80',4);for(let k=0;k<6;k++)stroke(P([[985+k*34,740+k*1.5],[985+k*32,825+k*1.2]],false),'#35665C',3);stroke(P([[1060,742],[1096,650]],false),'#4F8F80',5)}
diver(950,715,.3,'hammer','#B98835',1.7,1);diver(1018,702,.1,'tank','#B98835',1.7,1);diver(905,790,-.5,'harpoon','#B98835',1.7,1);
// guards at the gate
diver(800,470,-.2,'harpoon','#B98835',1.7,1);diver(812,540,-.05,'boots','#B98835',1.7,1);
// the patrol walks: one ring, solid centre
stroke(circ(1390,395,235),RE,5);fill(circ(1390,395,9),RE);
diver(1330,350,2.9,'harpoon',RE);diver(1310,425,3,'harpoon',RE);diver(1400,470,3.05,'horn',RE);diver(1455,375,3,'boots',RE);diver(1395,310,2.9,'hammer',RE);
{let p=new Path2D();p.moveTo(1500,400);p.bezierCurveTo(1590,430,1650,520,1685,700);g.setLineDash([4,16]);stroke(p,RE,4);g.setLineDash([])}
// old news: a broken outline
g.setLineDash([12,12]);stroke(circ(1690,770,60),RE,4);g.setLineDash([]);txt('2 min ago',1690,868,RE,24,'center','Arial');
// something large, heard once
{let q=new Path2D();q.moveTo(1150,1000);q.bezierCurveTo(1300,870,1560,900,1700,960);q.bezierCurveTo(1760,985,1800,960,1835,915);q.bezierCurveTo(1835,985,1835,1010,1850,1050);q.bezierCurveTo(1800,1010,1760,1010,1700,1015);q.bezierCurveTo(1560,1070,1300,1080,1150,1000);g.setLineDash([22,12]);stroke(q,'#5FAF9C',5);g.setLineDash([]);fill(circ(1240,985,6),'#5FAF9C');for(let k=0;k<7;k++){let p=new Path2D();p.arc(1390+k*42,985,34,-.7,.7);stroke(p,'#3E766A',4)}}
txt('SPACE   START THE PUMPS',60,1030,WHT,28,'left','Arial');txt('THEY CANNOT HEAR YOU',60,80,WHT,28,'left','Arial');
