// TURNSIDE: a village on a very small world. The day is a place that moves
const cx=960,cy=560,Rr=370;const DAY='#F2C46D',N='#131A3A',SK='#0A0E22',LG='#FFF3D2',CO='#E8623D',TE='#3FA7A0',SO='#3A2540',ROK='#5B3452',DEEP='#25182F';
fill(P([[0,0],[W,0],[W,H],[0,H]]),SK);seed(3);for(let i=0;i<220;i++){let x=rr(0,W),y=rr(0,H);if(Math.hypot(x-cx,y-cy)>Rr+60)fill(circ(x,y,rr(.8,2.4)),'rgba(255,243,210,'+rr(.3,.9)+')')}
const sun=-Math.PI*.80; // direction of the sun
// day air: a half ring, three flat steps
function half(r,col){let p=new Path2D();p.arc(cx,cy,r,sun-Math.PI/2,sun+Math.PI/2);p.closePath();fill(p,col)}
half(Rr+250,'#2B2A4C');half(Rr+190,'#6B4158');half(Rr+125,'#C56B4F');half(Rr+66,DAY);
{let x=cx+Math.cos(sun)*810,y=cy+Math.sin(sun)*560;fill(circ(x,y,100),'#6B4158');fill(circ(x,y,76),'#F2C46D');fill(circ(x,y,54),LG)}
// ground
fill(circ(cx,cy,Rr),SO);fill(circ(cx,cy,Rr-26),ROK);fill(circ(cx,cy,Rr-120),'#432843');fill(circ(cx,cy,Rr-220),DEEP);
for(let i=0;i<120;i++){let a=rr(0,6.28),r=rr(90,Rr-40);T(cx+Math.cos(a)*r,cy+Math.sin(a)*r,a+rr(-.5,.5),1,()=>fill(P([[-10,-3],[9,-5],[12,4],[-8,5]]),'rgba(255,200,160,.07)'))}
fill(circ(cx,cy,74),CO);fill(circ(cx,cy,54),'#F2C46D');fill(circ(cx,cy,30),LG);
{let p=new Path2D();p.arc(cx,cy,Rr,sun-Math.PI/2,sun+Math.PI/2);g.strokeStyle=TE;g.lineWidth=14;g.stroke(p);p=new Path2D();p.arc(cx,cy,Rr,sun+Math.PI/2,sun+Math.PI*1.5);g.strokeStyle='#8FA6D8';g.stroke(p)}
function on(a,f,s=1,lift=7){T(cx+Math.cos(a)*(Rr+lift),cy+Math.sin(a)*(Rr+lift),a+Math.PI/2,s,f)}
const lit=a=>Math.cos(a-sun)>-.02;const D=d=>d*Math.PI/180;
function tun(pts,col='#120B1A',w=30){g.lineCap='round';g.lineJoin='round';let p=new Path2D();pts.forEach((q,i)=>{let x=cx+Math.cos(D(q[0]))*q[1],y=cy+Math.sin(D(q[0]))*q[1];i?p.lineTo(x,y):p.moveTo(x,y)});stroke(p,col,w)}
// tunnels
tun([[-150,Rr],[-150,270],[-168,220],[-140,190]]);tun([[-150,270],[-128,265]]);tun([[-140,190],[-100,150],[-52,140],[-20,176]]);
tun([[42,Rr],[42,280],[20,240]]);tun([[42,280],[62,240]]);
function room(d,r,col,ic){let x=cx+Math.cos(D(d))*r,y=cy+Math.sin(D(d))*r;fill(circ(x,y,30),'#120B1A');fill(circ(x,y,23),col);txt(ic,x,y+9,SO,26,'center','Arial')}
room(-168,220,DAY,'+');room(-126,262,DAY,'◆');room(20,238,TE,'◆');room(63,238,TE,'+');
function hut(a,col,roof,w=1,h=1,big){on(a,()=>{let l=lit(a);g.scale(w,h);fill(P([[-24,0],[-24,-30],[24,-30],[24,0]]),l?col:SO);let d=P([[-30,-28],[0,-62],[30,-28]]);fill(d,l?roof:'#28305C');fill(P([[-7,0],[-7,-18],[7,-18],[7,0]]),l?SO:DAY);if(!l){fill(P([[10,-24],[18,-24],[18,-14],[10,-14]]),DAY);fill(P([[-18,-24],[-10,-24],[-10,-14],[-18,-14]]),DAY)}},1.12)}
function hall(a,col,roof){on(a,()=>{let l=lit(a);fill(P([[-52,0],[-46,-62],[46,-62],[52,0]]),l?col:SO);fill(P([[-60,-58],[-26,-104],[26,-104],[60,-58]]),l?roof:'#28305C');fill(P([[-5,-100],[5,-100],[5,-150],[-5,-150]]),l?SO:'#8FA6D8');fill(P([[5,-150],[46,-138],[5,-124]]),roof);fill(P([[-13,0],[-13,-30],[0,-42],[13,-30],[13,0]]),l?SO:DAY);for(let k of[-1,1])fill(circ(k*30,-36,8),l?SO:DAY)},1.1)}
hall(D(-150),LG,CO);hut(D(-167),LG,CO);hut(D(-178),LG,CO);hut(D(-133),LG,CO);hut(D(-123),LG,CO,1,1.25);
hall(D(38),LG,TE);hut(D(22),LG,TE);hut(D(12),LG,TE,1,1.25);hut(D(55),LG,TE);hut(D(66),LG,TE);
function tree(a,s=1){on(a,()=>{let l=lit(a);fill(P([[-4,0],[4,0],[3,-24],[-3,-24]]),SO);fill(circ(0,-40,20),l?TE:'#28305C');fill(circ(-10,-30,13),l?'#2F837E':'#1F274E')},s)}
[-110,-104,-99,168,162,150,120,112,106,86].forEach((d,i)=>tree(D(d),.85+.3*hash(i,1)));
function man(a,col,d,tool,lift=7,rad){let f=()=>{g.scale(d,1);g.lineCap='round';stroke(P([[-4,-14],[-9,0]],false),SO,6);stroke(P([[4,-14],[10,0]],false),SO,6);fill(P([[-11,-12],[-8,-36],[8,-36],[12,-12]]),col);fill(circ(0,-44,10),LG);fill(P([[-11,-45],[0,-60],[11,-45]]),col);if(tool=='spear'){stroke(P([[-16,-26],[40,-32]],false),SO,5);stroke(P([[-16,-26],[40,-32]],false),LG,3);fill(P([[38,-39],[54,-34],[39,-26]]),LG)}if(tool=='lamp'){stroke(P([[8,-28],[22,-36]],false),LG,4);let q=g.createRadialGradient(24,-30,2,24,-30,60);q.addColorStop(0,'rgba(255,220,130,.75)');q.addColorStop(1,'rgba(255,220,130,0)');fill(circ(24,-30,60),q);fill(circ(24,-30,7),LG)}if(tool=='pick'){stroke(P([[4,-26],[26,-48]],false),LG,4);stroke(P([[14,-54],[28,-50],[34,-36]],false),LG,5)}};on(a,f,1.15,lift)}
man(D(-90),CO,1,'spear');man(D(-84),CO,1,'spear');man(D(-78),CO,1,'spear');man(D(-71),CO,1,'spear');
man(D(-36),TE,-1,'spear');man(D(-30),TE,-1,'lamp');man(D(-24),TE,-1,'spear');
man(D(-142),CO,1,null);man(D(-160),CO,-1,null);man(D(46),TE,1,'lamp');
// diggers underneath, on their way to come up behind the enemy
function under(d,r,col,rot,dir){T(cx+Math.cos(D(d))*r,cy+Math.sin(D(d))*r,rot,.62,()=>{g.scale(dir,1);stroke(P([[-4,-14],[-9,0]],false),LG,6);stroke(P([[4,-14],[10,0]],false),LG,6);fill(P([[-11,-12],[-8,-36],[8,-36],[12,-12]]),col);fill(circ(0,-44,10),LG);stroke(P([[4,-26],[26,-48]],false),LG,4);stroke(P([[14,-54],[28,-50],[34,-36]],false),LG,5)})}
under(-20,166,CO,.5,1);under(-34,140,CO,.4,1);under(-54,132,CO,.2,1);
// the edge of night
for(let s of[-1,1]){let a=sun+s*Math.PI/2;let x0=cx+Math.cos(a)*(Rr+16),y0=cy+Math.sin(a)*(Rr+16),x1=cx+Math.cos(a)*(Rr+240),y1=cy+Math.sin(a)*(Rr+240);g.setLineDash([4,12]);stroke(P([[x0,y0],[x1,y1]],false),LG,3);g.setLineDash([])}
{let a=sun+Math.PI/2-.0;txt('NIGHT ARRIVES IN 1:10',cx+Math.cos(a)*(Rr+262)+8,cy+Math.sin(a)*(Rr+262)+4,LG,24,'left','Arial')}
txt('WARMTH',60,1000,LG,20,'left','Arial');for(let i=0;i<16;i++){fill(circ(72+i*26,1030,9),i<11?CO:'#28305C')}
txt('PEOPLE 13 / 24',60,70,LG,26,'left','Arial');
