// THREADBARE: everything is stitched wool on linen
const L='#DCCFB2',BL='#23405C',RD='#A8382B',OC='#C98F2D',GN='#5B6F3A',BR='#5A3A26',LB='#7FA3AD',PK='#D9A088',DK='#2A211C',WT='#F2EAD6';
function shade(c,k){let n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
fill(P([[0,0],[W,0],[W,H],[0,H]]),L);for(let x=0;x<W;x+=4){g.globalAlpha=.10+.08*hash(x,1);g.fillStyle='#8B7850';g.fillRect(x,0,1.6,H)}for(let y=0;y<H;y+=4){g.globalAlpha=.10+.08*hash(y,2);g.fillStyle='#FFF7E0';g.fillRect(0,y,W,1.6)}g.globalAlpha=1;
function st(pts,col,ang=0,out=DK,ow=4){let p=P(pts),xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),x0=Math.min(...xs)-4,x1=Math.max(...xs)+4,y0=Math.min(...ys)-4,y1=Math.max(...ys)+4,cx=(x0+x1)/2,cy=(y0+y1)/2,r=Math.hypot(x1-x0,y1-y0)/2;g.save();g.clip(p);fill(p,shade(col,.8));g.translate(cx,cy);g.rotate(ang);g.lineCap='round';for(let y=-r;y<r;y+=3.4){let x=-r-rr(0,12);while(x<r){let l=rr(10,18);g.strokeStyle=shade(col,rr(.86,1.16));g.lineWidth=2.9;g.beginPath();g.moveTo(x,y+rr(-.5,.5));g.lineTo(x+l,y+rr(-.5,.5));g.stroke();x+=l+1.4}}g.restore();if(out)rope([...pts,pts[0]],out,ow)}
function rope(pts,col,w=4){g.lineCap='round';for(let i=1;i<pts.length;i++){let[a,b]=pts[i-1],[c,d]=pts[i],len=Math.hypot(c-a,d-b),n=Math.max(1,Math.round(len/7)),ux=(c-a)/len,uy=(d-b)/len;for(let k=0;k<n;k++){let t0=k/n*len,t1=(k+1)/n*len;g.strokeStyle=shade(col,rr(.85,1.25));g.lineWidth=w;g.beginPath();g.moveTo(a+ux*t0-uy*1.1,b+uy*t0+ux*1.1);g.lineTo(a+ux*(t1-1)+uy*1.1,b+uy*(t1-1)-ux*1.1);g.stroke()}}}
function C(x,y,r,n=14,sy=1){let a=[];for(let i=0;i<n;i++)a.push([x+Math.cos(i/n*6.283)*r,y+Math.sin(i/n*6.283)*r*sy]);return a}
const m=(pts,x,y,s,d=1)=>pts.map(q=>[x+q[0]*s*d,y+q[1]*s]);
function person(x,y,s,d,col,age,tool,leg=BL){let M=p=>m(p,x,y,s,d);if(age=='child')s*=.66;
 rope(M([[-4,-28],[-11,0],[-5,0]]),leg,7*s);rope(M([[5,-28],[12,0],[18,0]]),leg,7*s);st(M([[-13,-58],[10,-58],[18,-22],[-19,-22]]),col,1.4,DK,3);
 st(m(C(0,0,11),x+1*d*s,y-69*s,s),PK,0,DK,3);if(age=='old'){st(M([[-2,-64],[13,-64],[9,-40],[2,-46]]),WT,1.5,DK,2);st(M([[-13,-70],[-8,-82],[9,-82],[11,-74]]),WT,0,DK,2);rope(M([[16,-46],[25,0]]),BR,5*s)}else st(M([[-13,-70],[-9,-84],[8,-84],[12,-75]]),age=='child'?OC:BR,0,DK,2);
 if(tool=='axe'){rope(M([[8,-50],[24,-46],[32,-86]]),BR,5*s);st(M([[26,-92],[46,-96],[44,-74],[29,-78]]),LB,0,DK,2)}
 if(tool=='spear'){rope(M([[-34,-48],[62,-60]]),BR,5*s);st(M([[62,-66],[80,-62],[62,-54]]),LB,0,DK,2);st(m(C(0,0,17,16,1.25),x-2*d*s,y-42*s,s),OC,.6,DK,3);st(m(C(0,0,5,8),x-2*d*s,y-42*s,s),RD,0,DK,2)}
 if(tool=='shield'){st(M([[-6,-62],[26,-62],[25,-34],[10,-14],[-4,-34]]),WT,1.57,DK,3);rope(M([[10,-60],[10,-20]]),RD,5*s);rope(M([[-3,-46],[23,-46]]),RD,5*s);rope(M([[-10,-50],[-20,-96]]),LB,6*s);st(M([[-12,-66],[-12,-84],[0,-92],[13,-84],[13,-66]]),LB,0,DK,3)}
 if(tool=='hoe'){rope(M([[8,-50],[30,-40],[36,-4],[46,-2]]),BR,5*s)}}
function house(x,y,s,col,rf,door=BR){let M=p=>m(p,x,y,s);st(M([[-60,0],[-60,-54],[60,-54],[60,0]]),col,1.57);st(M([[-74,-50],[-44,-118],[44,-118],[74,-50]]),rf,.95);for(let k=-1;k<=1;k++)rope(M([[-60+15*(k+2),-66+0],[-46+20*(k+1),-112]]),shade(rf,.6),2.5);st(M([[-13,0],[-13,-34],[0,-44],[13,-34],[13,0]]),door,1.57,DK,3)}
function hall(x,y,s,col,rf){let M=p=>m(p,x,y,s);st(M([[-110,0],[-110,-76],[110,-76],[110,0]]),col,1.57);st(M([[-134,-70],[-78,-164],[78,-164],[134,-70]]),rf,.95);for(let k=0;k<4;k++){let a=-82+k*55;st(M([[a-12,-4],[a-12,-42],[a,-56],[a+12,-42],[a+12,-4]]),k%2?RD:DK,1.57,DK,3)}for(let d of[-1,1]){rope(m([[72,-160],[104,-200],[128,-194],[120,-184]],x,y,s,d),OC,8)}}
function tree(x,y,s,c1=GN){let M=p=>m(p,x,y,s);rope(M([[0,0],[-4,-40],[4,-70]]),BR,9);rope(M([[2,-60],[-28,-92],[-10,-120],[-34,-138]]),BR,6);rope(M([[2,-60],[30,-94],[12,-118],[34,-140]]),BR,6);[[-34,-138],[34,-140],[0,-112],[-30,-90],[32,-92],[0,-150]].forEach(q=>st(m(C(0,0,15,9,.7),x+q[0]*s,y+q[1]*s,s),c1,.5,DK,3))}

function band(y,h){rope([[0,y],[W,y]],RD,6);rope([[0,y+h],[W,y+h]],RD,6)}
// upper border: three panels for each generation
band(18,190);
function motif(x,y,k,full=1){ // the trick, as a sign
 if(k=='hook'){rope([[x-40,y+34],[x+18,y-30]],BR,7);if(full)rope([[x+18,y-30],[x+38,y-34],[x+46,y-14],[x+34,y-4]],LB,8)}
 if(k=='wall'){[-28,0,28].forEach(q=>st(m(C(0,0,17,12,1.2),x+q,y,1),OC,.4,DK,3))}
 if(k=='fire'){st([[x-20,y+30],[x-24,y],[x-6,y-34],[x+6,y-10],[x+16,y-22],[x+24,y+8],[x+16,y+30]],RD,1.5,OC,4)}
 if(k=='horse'){st([[x-34,y+4],[x-24,y-16],[x+14,y-16],[x+24,y-36],[x+42,y-26],[x+28,y-4],[x+20,y+14],[x-28,y+14]],BL,.2,DK,3);rope([[x-24,y+14],[x-28,y+36]],DK,5);rope([[x+18,y+14],[x+22,y+36]],DK,5)}
 if(k=='gap'){g.setLineDash([4,10]);stroke(P([[x-40,y+34],[x+18,y-30],[x+38,y-34],[x+46,y-14]],false),'#6E5B3A',4);g.setLineDash([])}}
function knot(x,y,s,d=1,half,big=1){st(m([[-18,-43],[-4,-43],[-4,-32],[-18,-32]],x,y,s,d),'#F2EAD6',0,DK,2);if(half){rope(m([[-16,-41],[-6,-34]],x,y,s,d),'#E8402E',5);rope(m([[-6,-34],[2,-24]],x,y,s,d),'#E8402E',3)}else{rope(m([[-16,-41],[-6,-34]],x,y,s,d),'#E8402E',5);rope(m([[-6,-41],[-16,-34]],x,y,s,d),'#E8402E',5)}}
function panel(i,who,kind,k,live){let x=30+i*196+Math.floor(i/3)*52,y=34;let c0=live?OC:BL;rope([[x,y],[x+184,y],[x+184,y+158],[x,y+158],[x,y]],c0,live?8:4);person(x+50,y+146,1.25,1,who[0],who[1],who[2],DK);if(i==3)knot(x+50,y+146,1.25);if(i==6)knot(x+50,y+146,.82,1,true);motif(x+130,y+78,k)}
panel(0,[OC,'old'],1,'wall');panel(1,[GN,'old'],1,'fire');panel(2,[BL,'old'],1,'horse');
panel(3,[RD,'man'],1,'hook',true);panel(4,[GN,'man'],1,'wall');panel(5,[OC,'man'],1,'fire');
panel(6,[GN,'child'],1,'gap');panel(7,[BL,'child'],1,'horse');
{let x=30+8*196+104;g.setLineDash([5,12]);stroke(P([[x,34],[x+184,34],[x+184,192],[x,192]]),'#6E5B3A',4);g.setLineDash([])}
band(960,98);
// stitched words, as on the old cloth
g.font='bold 50px Georgia,serif';g.textAlign='center';g.fillStyle=BL;g.fillText('HIC ALDONA DOMVM REDIT',W/2,1029);g.save();g.setLineDash([5,3]);g.strokeStyle='#4E7291';g.lineWidth=2.4;g.strokeText('HIC ALDONA DOMVM REDIT',W/2,1029);g.restore();
// three rows of ground, a river, a bridge in the middle row
const row=(y,r)=>{let a=[];for(let x=0;x<=W;x+=60)a.push([x,y+Math.sin(x/190+r*2)*9]);return a};
[430,690,930].forEach((y,r)=>{let a=row(y,r);rope(a,[GN,OC,GN][r],8);rope(a.map(p=>[p[0],p[1]+10]),BL,3)});
for(let k=0;k<6;k++){let a=[];for(let y=250;y<=945;y+=30)a.push([1105+k*26+Math.sin(y/42+k)*8,y]);rope(a,k%2?BL:LB,7)}
st([[1040,672],[1080,640],[1255,640],[1300,672],[1300,700],[1240,700],[1220,672],[1115,672],[1095,700],[1040,700]],BR,0,DK,4);
// home
hall(250,682,1.12,OC,RD);house(110,424,.95,LB,OC);house(330,424,.95,OC,BL);house(120,922,1,OC,GN);house(560,426,.95,LB,RD);tree(690,430,1.05);tree(880,430,.95,OC);tree(960,928,1.05,OC);tree(60,690,.0001);
const sash=(x,y,s,d)=>{};
function kin(x,y,s,d,col,age,tool){person(x,y,s,d,col,age,tool);sash(x,y,age=='child'?s*.66:s,d)}
// Aldona walks home, her daughter waits at the hall
function aldona(x,y,s,d){kin(x,y,s,d,RD,'man',null);rope(m([[14,-48],[30,-104]],x,y,s,d),BR,6);rope(m([[30,-104],[46,-112],[56,-96],[46,-86]],x,y,s,d),LB,7)}
{let e=new Path2D();e.moveTo(958,560);e.bezierCurveTo(915,500,860,500,808,560);stroke(e,DK,8);stroke(e,'#E8402E',5);e=new Path2D();e.moveTo(955,610);e.bezierCurveTo(925,700,880,735,812,672);stroke(e,DK,8);stroke(e,'#F2EAD6',5)}aldona(770,690,1.75,-1);knot(770,690,1.75,-1);kin(455,694,1.75,1,GN,'child');knot(455,694,1.75*.66,1,true);person(520,690,1.35,1,GN,'man','hoe');person(330,926,1.35,1,BL,'man','hoe');
{g.setLineDash([12,12]);let p=new Path2D();p.moveTo(700,706);p.lineTo(520,706);stroke(p,OC,5);g.setLineDash([])}
// the bridge: her place is empty

{seed(31);const X0=985,Y0=688,S=1.95;let bodyP=[[-7,0],[-9,-20],[-17,-21],[-14,-46],[-13,-58],[-6,-64],[-10,-72],[-8,-84],[1,-89],[10,-84],[12,-73],[7,-64],[14,-58],[15,-46],[18,-21],[10,-20],[9,0]];
 let q0=bodyP.map(p=>[X0+p[0]*S+rr(-3,3),Y0+p[1]*S+rr(-3,3)]);stroke(P(q0),'#B9A77F',16);fill(P(q0),'#17120E');stroke(P(q0),'#17120E',5);
 for(let k=0;k<q0.length;k++){let A=q0[k],B=q0[(k+1)%q0.length];for(let t=.4;t<1;t+=9){if(k%2&&k!=9)continue;let x=A[0]+(B[0]-A[0])*t,y=A[1]+(B[1]-A[1])*t,dx=x-X0,dy=y-(Y0-46*S),n=Math.hypot(dx,dy)||1,l=rr(34,62),q=new Path2D();q.moveTo(x,y);q.quadraticCurveTo(x+dx/n*l*.6+rr(-8,8),y+dy/n*l*.6+rr(-8,8),x+dx/n*l+rr(-10,10),y+dy/n*l*.7+rr(6,26));stroke(q,DK,6);stroke(q,['#F2EAD6',RD,OC,'#F2EAD6'][(k/2|0)%4],3.6)}}
 // the road stitch hangs loose on both sides
 for(let d of[-1,1]){let q=new Path2D();q.moveTo(985+d*62,694);q.quadraticCurveTo(985+d*36,700,985+d*30,744);stroke(q,OC,8)}}
person(1190,650,1.55,-1,BL,'man','shield');person(1345,684,1.55,-1,RD,'man','shield');person(1430,686,1.55,-1,BL,'man','shield');
person(1450,426,1.35,-1,RD,'man','shield');kin(990,424,1.35,1,GN,'man','spear');kin(860,928,1.35,1,BL,'man','spear');
hall(1700,690,1.08,WT,BL);house(1620,426,.95,WT,RD);house(1810,428,.95,WT,BL);house(1740,930,1,WT,RD);house(1530,930,.95,WT,BL);tree(1360,930,1);
// a hole in the cloth where a man was
{let x=1330,y=930,s=1.35;}
// the needle points at her panel
// the hook is only half stitched, from her panel towards her daughter's
{let a=30+3*196+52;rope([[a+20,214],[a+20,232],[a+330,232]],LB,7);g.setLineDash([5,11]);stroke(P([[a+345,232],[a+664,232],[a+664,212]],false),'#6E5B3A',5);g.setLineDash([])}
{T(760,276,-.45,.62,()=>{let n=new Path2D();n.moveTo(0,-74);n.lineTo(-6,56);n.quadraticCurveTo(0,74,6,56);n.closePath();fill(n,'#F4F0E4');stroke(n,DK,3);fill(ell(0,54,2.2,9),DK)});let t=new Path2D();t.moveTo(783,312);t.bezierCurveTo(850,370,700,400,760,470);t.bezierCurveTo(790,510,770,540,770,560);stroke(t,OC,5)}
