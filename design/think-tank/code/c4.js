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
// borders
function band(y,h){rope([[0,y],[W,y]],RD,6);rope([[0,y+h],[W,y+h]],RD,6)}
band(22,120);band(922,136);for(let x=0;x<W+200;x+=240){rope([[x,30],[x+46,136]],BL,5);rope([[x,930],[x+46,1050]],BL,5)}
// upper border: the family. lower border: the deeds
[['old',RD],['man',GN],['man',BL],['child',RD],['old',OC],['man',RD],['child',GN],['child',BL]].forEach((q,i)=>{let x=146+i*240;person(x,132,1.05,i%2?-1:1,q[1],q[0],i==1?'axe':i==5?'spear':null,DK);if(i<7)rope([[x+34,84],[x+92,84]],OC,4)});
rope([[125,44],[170,120]],DK,6);rope([[170,44],[125,120]],DK,6);
person(130,1042,1,1,RD,'man','axe');st(m([[-46,0],[-20,-26],[34,-18],[54,0]],250,1042,1),GN,.4);person(372,1042,1,1,GN,'man','spear');person(480,1042,1,-1,BL,'man','shield');house(640,1042,.78,OC,RD);[[590,990],[655,948],[690,985]].forEach(q=>st([[q[0]-12,q[1]],[q[0]-6,q[1]-20],[q[0]+4,q[1]-34],[q[0]+12,q[1]-10],[q[0]+8,q[1]]],RD,1.4,OC,3));
person(850,1042,1,1,OC,'old');person(930,1042,1,-1,RD,'child');tree(1090,1042,.62);
// ground: rolling lines
[[0,360],[0,560],[0,760]].forEach((q,r)=>{let a=[];for(let x=0;x<=W;x+=60)a.push([x,q[1]+Math.sin(x/170+r*2)*13+20]);rope(a,[GN,OC,GN][r],7);rope(a.map(p=>[p[0],p[1]+9]),BL,3)});
{let a=[];for(let x=0;x<=W;x+=60)a.push([x,890+Math.sin(x/190)*8]);rope(a,OC,7)}
hall(300,556,1.05,OC,RD);house(120,366,.86,LB,OC);house(330,362,.86,OC,BL);house(540,374,.86,LB,RD);house(130,762,.9,OC,GN);house(640,560,.9,LB,GN);tree(800,372,.95);tree(910,362,.8);tree(1010,768,.95,OC);tree(1720,372,.95,OC);tree(1820,366,.8);tree(60,900,.8);
hall(1690,566,1.0,WT,BL);house(1480,372,.85,WT,RD);house(1800,770,.9,WT,RD);house(1590,892,.84,WT,BL);
person(310,776,1,1,GN,'man','hoe');person(400,780,1,1,BL,'man','hoe');person(490,560,1,1,RD,'old');person(548,566,1,-1,GN,'child');
person(820,574,1.08,1,RD,'man','axe');person(890,580,1.08,1,GN,'man','spear');person(790,768,1.08,1,RD,'man','spear');person(880,772,1.08,1,OC,'man','axe');
person(1130,580,1.08,-1,RD,'man','shield');person(1210,574,1.08,-1,BL,'man','shield');person(1160,770,1.08,-1,RD,'man','shield');person(1250,768,1.08,-1,BL,'man','shield');
// a dead man is a hole: the threads are pulled out
{let x=1010,y=584,s=1.1;g.lineCap='round';let pt=m([[-13,-58],[10,-58],[18,-22],[-19,-22]],x,y,s);g.setLineDash([3,9]);stroke(P(pt),'#6E5B3A',3);stroke(P(C(x,y-76,12)),'#6E5B3A',3);g.setLineDash([]);for(let k=0;k<7;k++){let q=new Path2D();let sx=x-16+k*6,sy=y-54+k*7;q.moveTo(sx,sy);q.bezierCurveTo(sx+rr(20,60),sy-rr(20,60),sx+rr(-10,60),sy+rr(20,60),sx+rr(20,90),y+rr(-6,18));stroke(q,k%2?RD:shade(RD,1.25),3)}}
// the needle is the cursor
{T(1010,430,.62,1,()=>{let n=new Path2D();n.moveTo(0,74);n.lineTo(-6,-56);n.quadraticCurveTo(0,-74,6,-56);n.closePath();fill(n,'#F4F0E4');stroke(n,DK,3);fill(ell(0,-54,2.2,9),DK)});let t=new Path2D();t.moveTo(1042,388);t.bezierCurveTo(1140,300,960,250,890,330);t.bezierCurveTo(840,400,900,470,890,500);stroke(t,OC,5)}
