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
// THREADBARE 6: three roads with crossings, and the whole village behind them
linen(0,0,W,H);
const Y=[425,680,930];river(1080,222,955,8,20);
// crossings between the roads: people may change
[[ [560,425],[700,500],[640,600],[800,680] ],[ [470,680],[640,740],[560,850],[760,930] ],[ [1240,680],[1400,620],[1330,490],[1490,425] ],[ [1310,930],[1480,860],[1400,750],[1560,680] ]].forEach(c=>road(curve(...c),16));
Y.forEach((y,r)=>road(ground(y,r),r==1?20:15));
const at=(n,x,r,h,o)=>S(n,x,gy(x,Y[r],r)+4,h,o);
at('bridge',1085,0,82);at('bridge',1085,1,96);at('bridge',1085,2,82);
// your valley
at('oak',760,0,150);at('farm',130,0,160);at('smithy',330,0,160);at('hay',660,0,70);at('hall',215,1,235);at('farm',120,2,160);at('hay',262,2,86);at('hay',335,2,70);at('oak',610,2,140);at('tower',885,2,205);
// people at work
at('farmer',480,0,104);at('farmer',400,2,104);at('farmer',490,2,104,{flip:1});at('teacher',372,1,104);at('child',470,1,84);
// the front
at('shield',960,0,118);at('axe',870,0,112);
hole('aldona',952,gy(952,Y[1],1)+3,122,0,3);at('archer',822,1,116);
// Aldona walks home to her daughter
at('aldona',650,1,132,{flip:1});{const e=curve([640,690],[600,722],[330,728],[228,694]);for(let k=0;k<e.length-1;k+=2)rope([e[k],e[k+1]],RD,6);}
at('shield',985,2,118);
// the others
at('camp',1790,0,185);at('camp',1800,1,235);at('camp',1790,2,185);at('oak',1590,0,140,{flip:1});
at('rider',1230,0,128,{flip:1});S('rider',1100,gy(1100,680,1)-86,132,{flip:1});at('rider',1290,1,136,{flip:1});at('rider',1440,1,136,{flip:1});at('rider',1600,1,136,{flip:1});at('rider',1260,2,128,{flip:1});at('rider',1640,2,128,{flip:1});
S('rider',1378,566,112,{flip:1,rot:.62});
hole('rider',1470,gy(1470,Y[2],2)+3,124,1,8);
// the border: three generations, three tricks each
rope([[0,14],[W,14]],RD,7);rope([[0,206],[W,206]],RD,7);
const G=[['teacher',0,1],['farmer',0,1],['archer',0,1],['aldona',1,1],['shield',0,1],['axe',0,1],['child',0,0],[null,0,0],[null,0,0]];
G.forEach((q,i)=>{let x=26+i*196+Math.floor(i/3)*56,y=30;panel(x,y,184,160,0,0,q[2],q[1]);if(q[0]){let p=i==6;S(q[0],x+(p?66:92),y+152,p?104:138,{a:1})}
 if(i==6){let X=x+122,Yy=y+150;rope([[X,Yy],[X+22,Yy-70]],BR,7);g.setLineDash([4,9]);stroke(P([[X+24,Yy-76],[X+32,Yy-108],[X+48,Yy-114],[X+54,Yy-98]],false),'#6E5B3A',5);g.setLineDash([])}});
needle(705,292,-.5,.6,curve([724,330],[800,420],[640,440],[668,556]));
rope([[0,968],[W,968]],RD,7);rope([[0,1066],[W,1066]],RD,7);sew('ALDONA GOES HOME TO TEACH',60,1036,42,BL,'left');sew('YEAR 34     FAMILY 11     THE BRIDGE IS OPEN',W-60,1034,32,RD,'right');
