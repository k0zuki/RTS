//img: /home/user/RTS/design/think-tank/art/C4/cut/young.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/elder.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/daughter.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/aldona.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/axe.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/archer.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/shield.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/farmer.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/child.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/teacher.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/rider.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/hall.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/farm.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/smithy.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/tower.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/bridge.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/oak.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/hay.png
//img: /home/user/RTS/design/think-tank/art/C4/cut/camp.png
const L='#DCCFB2',BL='#23405C',RD='#A8382B',OC='#C98F2D',GN='#5B6F3A',BR='#5A3A26',LB='#7FA3AD',DK='#2A211C',WT='#F2EAD6';
function shade(c,k){let n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
function linen(x0,y0,w,h){fill(P([[x0,y0],[x0+w,y0],[x0+w,y0+h],[x0,y0+h]]),L);for(let x=x0;x<x0+w;x+=4){g.globalAlpha=.10+.08*hash(x,1);g.fillStyle='#8B7850';g.fillRect(x,y0,1.6,h)}for(let y=y0;y<y0+h;y+=4){g.globalAlpha=.10+.08*hash(y,2);g.fillStyle='#FFF7E0';g.fillRect(x0,y,w,1.6)}g.globalAlpha=1}
function rope(pts,col,w=4){g.lineCap='round';let sg=Math.max(7,w*1.1);for(let i=1;i<pts.length;i++){let[a,b]=pts[i-1],[c,d]=pts[i],len=Math.hypot(c-a,d-b)||1,n=Math.max(1,Math.round(len/sg)),ux=(c-a)/len,uy=(d-b)/len;for(let k=0;k<n;k++){let t0=k/n*len,t1=(k+1)/n*len;g.strokeStyle=shade(col,rr(.82,1.22));g.lineWidth=w;g.beginPath();g.moveTo(a+ux*t0-uy*1.4,b+uy*t0+ux*1.4);g.lineTo(a+ux*(t1-1)+uy*1.4,b+uy*(t1-1)-ux*1.4);g.stroke()}}}
function curve(p0,p1,p2,p3,n=26){let o=[];for(let i=0;i<=n;i++){let t=i/n,u=1-t;o.push([0,1].map(k=>u*u*u*p0[k]+3*u*u*t*p1[k]+3*u*t*t*p2[k]+t*t*t*p3[k]))}return o}
// a road of couched wool, several strands wide
function road(pts,w=17){rope(pts,DK,w+7);for(let k=-1;k<=1;k++)rope(pts.map(p=>[p[0],p[1]+k*w*.34]),k?OC:'#DDAA50',w*.36)}
// sprite standing on its feet
function S(n,x,y,h,o={}){let i=IMGS[n],w=h*i.width/i.height;g.save();g.translate(x,y);g.rotate(o.rot||0);if(o.flip)g.scale(-1,1);g.globalAlpha=o.a??1;g.drawImage(i,-w/2,-h,w,h);g.restore()}
// a hole where somebody was: the outline of the person, open to the dark, threads loose
function hole(n,x,y,h,flip,s=5){let i=IMGS[n],w=h*i.width/i.height,mk=grow=>{let k=document.createElement('canvas');k.width=w+60;k.height=h+60;let q=k.getContext('2d');for(let a=0;a<12;a++){q.drawImage(i,30+Math.cos(a*.524)*grow,30+Math.sin(a*.524)*grow,w,h)}q.globalCompositeOperation='source-in';q.fillStyle=grow>4?'#B49F72':'#17110D';q.fillRect(0,0,k.width,k.height);return k};g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.drawImage(mk(7),-w/2-30,-h-30);g.drawImage(mk(1.5),-w/2-30,-h-30);seed(s*97+3);for(let k=0;k<6;k++){let a=[.5,1.25,2.0,2.7,3.6,5.6][k]+rr(-.15,.15),x0=Math.cos(a)*w*.22,y0=-h*.42+Math.sin(a)*h*.36,l=rr(.16,.24)*h,q=new Path2D();q.moveTo(x0,y0);q.quadraticCurveTo(x0+Math.cos(a)*l*.7+rr(-9,9),y0+Math.sin(a)*l*.5-6,x0+Math.cos(a)*l+rr(-9,9),y0+Math.sin(a)*l*.6+rr(4,h*.14));stroke(q,DK,5);stroke(q,[WT,RD,OC,WT,LB][k%5],2.8)}g.restore()}
const ground=(y,r,a=9,x0=0,x1=W)=>{let o=[];for(let x=x0;x<=x1;x+=40)o.push([x,y+Math.sin(x/190+r*2)*a]);return o};const gy=(x,y,r,a=9)=>y+Math.sin(x/190+r*2)*a;
function sew(t,x,y,s,c=BL,al='center'){g.font=`bold ${s}px Georgia,serif`;g.textAlign=al;g.fillStyle=c;g.fillText(t,x,y);g.save();g.setLineDash([5,3]);g.strokeStyle=shade(c,1.6);g.lineWidth=s*.045;g.strokeText(t,x,y);g.restore()}
function panel(x,y,w,h,n,sh,done,live,o={}){rope([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],live?OC:done?BL:'#A08F68',live?9:4);if(!done){g.setLineDash([5,10]);stroke(P([[x+10,y+10],[x+w-10,y+10],[x+w-10,y+h-10],[x+10,y+h-10]]),'#A08F68',2);g.setLineDash([])}}
function needle(x,y,rot,s,th){if(th)rope(th,OC,4);T(x,y,rot,s,()=>{let n=new Path2D();n.moveTo(0,-74);n.lineTo(-6,56);n.quadraticCurveTo(0,74,6,56);n.closePath();fill(n,'#F4F0E4');stroke(n,DK,3);fill(ell(0,54,2.2,9),DK)})}
function river(x,y0,y1,n=7,dx=20){for(let k=0;k<n;k++){let a=[];for(let y=y0;y<=y1;y+=22)a.push([x+(k-(n-1)/2)*dx+Math.sin(y/42+k)*8,y]);rope(a,k%2?BL:LB,8)}}
// THREADBARE 7: after the match. The whole war on one cloth, and it is yours
fill(P([[0,0],[W,0],[W,H],[0,H]]),'#241A16');for(let i=0;i<70;i++){g.globalAlpha=.22;stroke(P([[0,i*16+rr(-4,4)],[W,i*16+rr(-4,4)]],false),i%2?'#3A2A21':'#17100D',rr(1,4))}g.globalAlpha=1;
const X0=70,WW=W-140,HH=286,YY=[104,420,736];
YY.forEach((y0,r)=>{g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=26;g.shadowOffsetY=10;fill(P([[X0,y0],[X0+WW,y0],[X0+WW,y0+HH],[X0,y0+HH]]),L);g.restore();linen(X0,y0,WW,HH);
 for(let x=X0+4;x<X0+WW;x+=13){stroke(P([[x,y0],[x+rr(-3,3),y0-rr(5,12)]],false),'#B9A77F',2);stroke(P([[x,y0+HH],[x+rr(-3,3),y0+HH+rr(5,12)]],false),'#B9A77F',2)}
 rope([[X0,y0+12],[X0+WW,y0+12]],RD,6);rope([[X0,y0+HH-12],[X0+WW,y0+HH-12]],RD,6)});
const base=r=>YY[r]+HH-30,cap=(t,x,r,c=BL)=>sew(t,x,YY[r]+46,23,c);
function snow(r,x0,x1){for(let k=0;k<(x1-x0)/9;k++){let x=rr(x0,x1),y=rr(YY[r]+60,base(r)-14);rope([[x-4,y],[x+4,y]],WT,3);rope([[x,y-4],[x,y+4]],WT,3)}rope([[x0,base(r)-1],[x1,base(r)-1]],WT,14)}
[0,1,2].forEach(r=>road(ground(base(r),0,0,X0+8,X0+WW-8),11));const at=(n,x,r,h,o)=>S(n,x,base(r)+3,h,o);
// one: Aldona
cap('A HOUSE',220,0);at('hall',205,0,150);at('farmer',335,0,100);cap('A SMITHY',480,0);at('smithy',470,0,138);at('axe',590,0,100);
river(870,YY[0]+70,base(0)+8,5,15);at('bridge',870,0,66);cap('ALDONA HOLDS THE BRIDGE',870,0,RD);at('young',775,0,146);S('rider',1010,base(0)-16,132,{flip:1,rot:.62});at('rider',1130,0,128,{flip:1});
cap('SHE GOES HOME',1360,0);at('aldona',1430,0,128,{flip:1});at('child',1310,0,88);cap('AND TEACHES',1660,0);at('oak',1580,0,150);at('aldona',1690,0,126);at('child',1785,0,88,{flip:1});
// two: the daughter
cap('THE RIDERS COME BACK',250,1,RD);[150,265,380].forEach(x=>at('rider',x,1,128));cap('THE HALL BURNS',600,1,RD);at('hall',600,1,150);{seed(5);for(let k=0;k<9;k++){let x=530+k*18,y=base(1)-72-(k%3)*16,h=rr(34,72),f=q=>[[x-11,y],[x-7,y-h*.5],[x,y-h],[x+6,y-h*.55],[x+12,y]].map(p=>[p[0]+q,p[1]]);fill(P(f(0)),k%2?RD:OC);rope([...f(0),f(0)[0]],k%2?'#7E261C':'#E3B04E',4)}}
at('shield',735,1,116);cap('HERE TWO OF US FELL',960,1);hole('shield',900,base(1)+2,132,0,4);hole('axe',1030,base(1)+2,120,0,6);cap('THE DAUGHTER KNOWS THE HOOK',1330,1,RD);at('daughter',1290,1,158);S('rider',1440,base(1)-16,128,{flip:1,rot:.55});cap('THEY BUILD AGAIN',1690,1);at('hall',1640,1,142);at('tower',1785,1,176);
// three: winter
cap('WINTER',190,2);at('farm',190,2,138);at('hay',310,2,70);cap('ALDONA IS SIXTY',490,2);at('elder',440,2,122);at('child',560,2,84,{flip:1});cap('THE LAST CAMP',800,2,RD);at('camp',800,2,168,{flip:1});at('archer',970,2,120,{flip:1});at('axe',680,2,112);
snow(2,X0+10,1060);cap('SPRING',1190,2);at('oak',1190,2,168);cap('THREE PANELS FOR THE NEXT WAR',1570,2);
[['aldona',1],['shield',0],['child',1]].forEach((q,i)=>{let x=1340+i*165,y=YY[2]+66;panel(x,y,146,176,0,0,1,i==0);if(i==1)hole(q[0],x+73,y+164,128,0,9);else S(i==2?'daughter':i==0?'elder':q[0],x+73,y+166,i==0?122:148)});
txt('THE CLOTH OF ALDONA’S FAMILY',X0,66,'#E9DDBF',38);txt('38 minutes · 76 years · lost and kept',W-X0,64,'#C9B27C',27,'right');
