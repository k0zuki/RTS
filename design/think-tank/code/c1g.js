//img: /home/user/RTS/design/think-tank/art/C1/cut/hammer.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/harpoon.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/horn.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/boots.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/tank.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/diver.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/efork.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/eclaw.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/dome.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/pump.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/suits.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/bell.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/garden.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/wreck.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/cyl.png
//img: /home/user/RTS/design/think-tank/art/C1/cut/decoy.png
const M=[126,226,198],AM='#F4B649',RE='#E9523C',WHT='#EAF3E8',BG='#04080E',MINT='#7EE2C6';
// the seabed: dim ink where it was once heard, bright where something is loud now
function sea(src,ox,oy,base=.34){let im=g.createImageData(W,H),h=(x,y)=>fbm(x/360+ox,y/360+oy);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){let a=h(x,y),b=h(x+1.5,y),d=h(x,y+1.5),gr=Math.hypot(b-a,d-a)/1.5+1e-5,N=17,t=a*N,f=Math.abs(t-Math.round(t))/(gr*N),maj=Math.round(t)%4==0,v=base,lit=0;
 for(let r of src){let q=Math.hypot(x-r.x,y-r.y);if(q<r.R){v=Math.max(v,1-q/r.R*.35);lit=Math.max(lit,(1-q/r.R)*(r.k||.16)+.05)}}
 let l=Math.max(0,1-f/(maj?1.7:1.05))*v*(maj?1:.6),i=(y*W+x)*4;[4,8,14].forEach((k,j)=>im.data[i+j]=k+M[j]*(l*.95+lit*.55));im.data[i+3]=255}g.putImageData(im,0,0);g.lineCap='round';g.lineJoin='round'}
const RED={};function red(n){if(RED[n])return RED[n];let i=IMGS[n],k=document.createElement('canvas');k.width=i.width;k.height=i.height;let q=k.getContext('2d');q.drawImage(i,0,0);let d=q.getImageData(0,0,k.width,k.height),D=d.data;for(let p=0;p<D.length;p+=4){let r=D[p],a=D[p+1],b=D[p+2];if(r>a*1.12&&a>b*1.1){D[p+1]=a*.44;D[p+2]=b*.85+8}}q.putImageData(d,0,0);return RED[n]=k}
function S(n,x,y,h,rot=0,o={}){let i=o.red?red(n):IMGS[n],w=h*i.width/i.height;g.save();g.translate(x,y);g.rotate(rot);if(o.flip)g.scale(-1,1);g.globalAlpha=o.a??1;g.drawImage(i,-w/2,-h/2,w,h);g.restore()}
function pipe(a,b,c=AM){let p=P([a,b],false);stroke(p,BG,34);stroke(p,c,24);stroke(p,BG,15);g.setLineDash([3,22]);stroke(p,c,24);g.setLineDash([])}
function ring(x,y,r,c,w=6){stroke(circ(x,y,r),c,w)}
function dots(pts,c,w=5){let p=new Path2D();p.moveTo(...pts[0]);p.bezierCurveTo(...pts[1],...pts[2],...pts[3]);g.setLineDash([3,17]);stroke(p,c,w);g.setLineDash([])}
// the big one: seen from above, drawn only by its own sound
function beast(path,wid,c=MINT,w=4){let n=path.length,L=[],Rr=[];for(let i=0;i<n;i++){let a=path[Math.max(0,i-1)],b=path[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),t=i/(n-1),q=wid*Math.pow(Math.sin(Math.PI*Math.min(1,t*.86+.12)),.75)*(1-t*.55);L.push([path[i][0]-dy/l*q,path[i][1]+dx/l*q]);Rr.push([path[i][0]+dy/l*q,path[i][1]-dx/l*q])}
 let o=new Path2D();L.forEach((p,i)=>i?o.lineTo(...p):o.moveTo(...p));Rr.reverse().forEach(p=>o.lineTo(...p));o.closePath();Rr.reverse();fill(o,'#07141A');
 let hd=path[0],nx=path[2],an=Math.atan2(hd[1]-nx[1],hd[0]-nx[0]);
 for(let i=5;i<n-3;i+=2){let a=L[i],b=Rr[i],m=path[Math.min(n-1,i+3)],q=new Path2D();q.moveTo(...a);q.quadraticCurveTo(m[0],m[1],...b);stroke(q,i%4==1?c:'#3E766A',i%4==1?3.4:2.2)}
 stroke(P(path.slice(4),false),'#3E766A',3);stroke(o,BG,w+7);stroke(o,c,w);
 for(let k of[6,12])for(let s of[L,Rr]){let a=s[k],b=s[k+3],m=path[k],dx=a[0]-m[0],dy=a[1]-m[1],l=Math.hypot(dx,dy),e=[b[0]+dx/l*wid*(k==6?1.25:.8)-Math.cos(an)*wid*.7,b[1]+dy/l*wid*(k==6?1.25:.8)-Math.sin(an)*wid*.7],q=new Path2D();q.moveTo(...a);q.quadraticCurveTo(a[0]+dx/l*wid*.8,a[1]+dy/l*wid*.8,...e);q.quadraticCurveTo(b[0]+dx/l*wid*.25,b[1]+dy/l*wid*.25,...b);fill(q,'#07141A');stroke(q,c,w);for(let j=1;j<4;j++){let t=j/4;stroke(P([[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],[e[0]+(a[0]-e[0])*(1-t)*.35,e[1]+(a[1]-e[1])*(1-t)*.35]],false),'#3E766A',2)}}
 T(hd[0],hd[1],an,wid/70,()=>{let j=new Path2D();j.moveTo(-96,-50);j.bezierCurveTo(-50,-60,-28,-84,6,-76);j.bezierCurveTo(52,-66,104,-44,150,-20);j.quadraticCurveTo(80,-20,18,0);j.quadraticCurveTo(80,20,150,20);j.bezierCurveTo(104,44,52,66,6,76);j.bezierCurveTo(-28,84,-50,60,-96,50);fill(j,'#07141A');stroke(j,c,w*1.1);for(let s of[-1,1]){for(let k=0;k<7;k++){let x=136-k*15,y=19.5-k*1.5-(k>4?(k-4)*2.6:0);fill(P([[x+6,s*y],[x-6,s*y],[x-3,s*(y-13+k)]]),WHT)}fill(ell(14,s*46,15,8,s*.5),BG);fill(ell(14,s*46,11,5,s*.5),RE);for(let k=0;k<3;k++){let q=new Path2D();q.moveTo(-34-k*15,s*(66-k*6));q.quadraticCurveTo(-46-k*15,s*46,-40-k*15,s*24);stroke(q,'#3E766A',3)}}})}
function spline(pts,n=40){let o=[];for(let i=0;i<=n;i++){let t=i/n*(pts.length-1),k=Math.min(pts.length-2,t|0),f=t-k,p=j=>pts[Math.max(0,Math.min(pts.length-1,j))],c=[0,1].map(q=>{let a=p(k-1)[q],b=p(k)[q],d=p(k+1)[q],e=p(k+2)[q];return .5*((2*b)+(-a+d)*f+(2*a-5*b+4*d-e)*f*f+(-a+3*b-3*d+e)*f*f*f)});o.push(c)}return o}
const ARIAL='Arial';const say=(t,x,y,c,s,al)=>txt(t,x,y,c,s,al,ARIAL);
const up=0,ri=Math.PI/2,le=-Math.PI/2,dn=Math.PI;
// SOUNDING 5: the pumps are stopped. Everybody holds their breath
sea([{x:1420,y:330,R:265}],9.2,4.4,.36);
const cx=520,cy=560;
function bend(a,b,k,c){let mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],p=new Path2D();p.moveTo(...a);p.bezierCurveTo(a[0]+dx*.1-dy*k,a[1]+dy*.1+dx*k,b[0]-dx*.1+dy*k*.6,b[1]-dy*.1-dx*k*.6,...b);stroke(p,BG,36);stroke(p,c,24);stroke(p,BG,15);g.lineCap='butt';g.setLineDash([9,34]);stroke(p,c,27);g.setLineDash([]);g.lineCap='round'}
function rocks(x,y,s){seed(x|0);for(let k=0;k<4;k++){let q=[],X=x+rr(-44,44)*s,Y=y+rr(-24,24)*s,r=rr(20,38)*s;for(let j=0;j<8;j++){let a=j*.785+rr(-.2,.2);q.push([X+Math.cos(a)*r*rr(.8,1.15),Y+Math.sin(a)*r*.75*rr(.8,1.1)])}fill(P(q),'#0A1C22');stroke(P(q),'#3E766A',3);stroke(P([[X-r*.3,Y-r*.3],[X+r*.1,Y+r*.05],[X-r*.05,Y+r*.35]],false),'#28544C',2)}}
function kelp(x,y,h,n=4){seed(x*3|0);for(let k=0;k<n;k++){let a=x+(k-(n-1)/2)*15,p=new Path2D(),t=rr(-26,26),H1=h*rr(.7,1.1);p.moveTo(a,y);p.bezierCurveTo(a-24,y-H1*.35,a+26+t,y-H1*.65,a+t,y-H1);stroke(p,'#28544C',7);stroke(p,'#4F8F80',2.4)}}
rocks(330,420,1.2);rocks(392,720,1);rocks(690,520,.8);rocks(600,820,.9);kelp(150,520,120);kelp(880,1010,150);kelp(690,300,110,3);bend([cx,cy],[cx-250,cy-150],.34,'#8E6626');bend([cx,cy],[cx-255,cy+165],-.34,'#8E6626');bend([cx,cy],[cx+20,cy-270],.2,'#8E6626');bend([cx,cy],[cx+255,cy+150],.36,'#8E6626');bend([cx,cy],[cx+10,cy+280],-.22,'#8E6626');
S('garden',cx-265,cy-158,132,0,{a:.8});S('suits',cx-270,cy+175,140,0,{a:.8});S('pump',cx+275,cy+165,150,0,{a:.34});S('bell',cx+20,cy-300,128,-ri,{a:.8});S('cyl',cx-26,cy+300,84,0,{a:.8});S('cyl',cx+42,cy+318,84,0,{a:.8});
// the breath of the whole village, around the roof
stroke(circ(cx,cy,152),'#12262B',20);{let p=new Path2D();p.arc(cx,cy,152,-ri,-ri+Math.PI*2*.27);stroke(p,WHT,20)}S('dome',cx,cy,250);
// behind the glass: supper, nobody speaks
{g.save();let r=47;g.clip(circ(cx,cy,r));fill(circ(cx,cy,r),'#6E4614');fill(circ(cx,cy+3,20),AM);for(let k=0;k<5;k++){let a=k*1.257-.3,x=cx+Math.cos(a)*32,y=cy+3+Math.sin(a)*32;fill(circ(x,y,11),BG);fill(circ(x,y,8.5),k%2?'#E8C9A0':'#B9773F');fill(circ(cx+Math.cos(a)*13,cy+3+Math.sin(a)*13,3.6),WHT)}g.restore();stroke(circ(cx,cy,r),BG,7);stroke(circ(cx,cy,r+2),AM,3)}
say('AIR',cx-172,cy-22,WHT,32,'right');say('0:48',cx-172,cy+26,WHT,50,'right');
// your guards: standing still
S('harpoon',770,430,104,ri*.72);S('boots',800,545,88,ri);S('harpoon',742,300,104,ri*.5);
// three people at the wreck, hammer lowered
S('wreck',1120,850,330,.35,{a:.95});S('diver',985,790,72,ri*1.2);S('tank',1060,952,84,-1.9);S('hammer',1215,740,98,-2.5);dots([[1010,940],[930,930],[800,900],[720,800]],AM,5);
// the patrol walks past: one ring
ring(1420,330,265,RE,7);
S('eclaw',1300,300,118,le);S('efork',1385,205,112,le-.1);S('efork',1395,430,112,le+.1);S('horn',1500,320,112,le,{red:1});S('eclaw',1570,410,112,le,{});S('efork',1560,215,108,le);
g.setLineDash([12,14]);stroke(circ(1790,560,58),RE,5);g.setLineDash([]);dots([[1620,440],[1700,460],[1760,480],[1780,498]],RE,5);say('1 min ago',1790,655,RE,26,'center');
// and something that is waiting for a sound
beast(spline([[1530,890],[1620,925],[1730,905],[1840,925],[1950,990],[2060,1040]],34),62);
say('PUMPS STOPPED',60,84,WHT,32);say('PEOPLE 26     SUITS 9     TANKS 2',60,1036,AM,30);say('SPACE   start the pumps',60,130,'#8FA69E',28);
