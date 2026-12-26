
// LATE EDITION: a city seen from above, printed as a newspaper
const PA='#F3E6C7',K='#191919',TN='#B7A98C',BU='#2048A7',RE='#BD3028',YE='#FFC52F',WHT='#FFFFFF';
fill(P([[0,0],[W,0],[W,H],[0,H]]),PA);seed(21);
// districts: three by two, divided by tram lines
const X=[40,650,1270,1880],Y=[128,545,960];
function roof(x,y,w,h,c=TN){let p=P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);fill(p,c);g.save();g.clip(p);for(let a=x;a<x+w+8;a+=8)for(let b=y;b<y+h+8;b+=8){let r=1.1+2.1*Math.max(0,((a-x)/w*.6+(b-y)/h*.6-.25));fill(circ(a+((b/8)%2|0)*4,b,r),'rgba(25,25,25,.42)')}g.restore();stroke(p,K,4)}
const plaza=[[1650,280,220,250],[50,130,152,82],[1070,562,152,82],[1295,555,260,160],[1440,645,160,120]]; // keep clear
function clear(x,y,w,h){for(let q of plaza)if(x<q[0]+q[2]&&x+w>q[0]&&y<q[1]+q[3]&&y+h>q[1])return false;return true}
[[70,290,150,165],[1745,680,130,165],[215,335,230,50],[405,335,50,210],[405,495,245,50],[595,495,50,410],[595,855,660,50],[1205,575,50,330],[1205,575,240,50],
[515,280,90,170],[690,250,530,240],[1430,235,160,215],[1370,355,100,90],[50,570,240,130],[260,685,140,110],[220,800,200,90],[1040,145,235,135],[1640,150,230,130],[960,650,190,160],[1430,710,180,170],[1300,570,280,130],[920,600,140,120],[1090,780,140,110],[1770,300,110,240],[340,150,80,170]].forEach(p=>plaza.push(p));
for(let i=0;i<3;i++)for(let j=0;j<2;j++){let x0=X[i]+42,x1=X[i+1]-42,y0=Y[j]+40,y1=Y[j+1]-40;for(let x=x0;x<x1-40;){let w=rr(56,98);if(x+w>x1)w=x1-x;for(let y=y0;y<y1-30;){let h=rr(52,92);if(y+h>y1)h=y1-y;if(h>28&&w>34&&clear(x-6,y-6,w+12,h+12))roof(x,y,w-22,h-20);y+=h}x+=w}}
g.lineCap='butt';function tram(a,b,c,d){stroke(P([[a,b],[c,d]],false),K,22);stroke(P([[a,b],[c,d]],false),PA,14);g.setLineDash([5,9]);stroke(P([[a,b],[c,d]],false),K,12);g.setLineDash([]);stroke(P([[a,b-0],[c,d-0]],false),PA,4)}
tram(X[1],Y[0],X[1],Y[2]);tram(X[2],Y[0],X[2],Y[2]);tram(X[0],Y[1],X[3],Y[1]);stroke(P([[X[0],Y[0]],[X[3],Y[0]],[X[3],Y[2]],[X[0],Y[2]]]),K,8);
// signs
function horse(x,y,s,c=K){T(x,y,0,s,()=>{let p=P([[-34,6],[-30,-12],[8,-14],[20,-38],[26,-44],[28,-36],[44,-26],[40,-18],[27,-20],[22,2],[24,34],[15,34],[11,10],[-16,10],[-22,34],[-31,34],[-28,12]]);fill(p,c);stroke(P([[-32,-8],[-44,4],[-42,18]],false),c,6)})}
function wheel(x,y,s,c=K){T(x,y,0,s,()=>{stroke(circ(-22,10,19),c,6);stroke(circ(24,10,19),c,6);stroke(P([[-22,10],[-6,-18],[14,-18],[24,10]],false),c,5);stroke(P([[-22,10],[2,10],[14,-18]],false),c,5);stroke(P([[-14,-24],[2,-24]],false),c,6);stroke(P([[14,-18],[12,-30],[22,-32]],false),c,5)})}
function rifle(x,y,s,c=K){T(x,y,-.6,s,()=>{fill(P([[-44,2],[-20,-6],[24,-6],[24,1],[-16,3],[-38,16]]),c);fill(P([[24,-5],[54,-3],[24,0]]),c);stroke(P([[-6,2],[-2,12]],false),c,5)})}
function shield(x,y,s,c=K){T(x,y,0,s,()=>{let p=new Path2D();p.moveTo(0,-32);p.lineTo(28,-22);p.quadraticCurveTo(28,20,0,36);p.quadraticCurveTo(-28,20,-28,-22);p.closePath();fill(p,c);fill(circ(-6,-6,5),PA);stroke(P([[-2,-2],[14,14]],false),PA,5)})}
function ballot(x,y,s,c=K,two){T(x,y,0,s,()=>{fill(P([[-30,-4],[30,-4],[26,34],[-26,34]]),c);fill(P([[-14,2],[14,2],[14,8],[-14,8]]),PA);for(let k of two?[-1,1]:[0])T(k*11,-18,k*.2,1,()=>{fill(P([[-10,-18],[10,-18],[10,14],[-10,14]]),c);fill(P([[-6,-14],[6,-14],[6,10],[-6,10]]),PA);stroke(P([[-4,-2],[-1,3],[5,-8]],false),c,3)})})}
function law(x,y,a,b,fresh){let w=210,h=108;T(x,y,-.03,1,()=>{fill(P([[8,8],[w+8,8],[w+8,h+8],[8,h+8]]),'rgba(25,25,25,.35)');let p=P([[0,0],[w,0],[w,h],[0,h]]);fill(p,fresh?YE:PA);stroke(p,K,6);stroke(P([[w/2,10],[w/2,h-10]],false),K,3);a(w*.25,h*.52,1);b(w*.75,h*.5,1)})}
// pieces from above are flat discs with one big sign. Squares are yours, stars are theirs
function unit(x,y,t,side,glow,s=1){T(x,y,0,s,()=>{if(glow){let p=new Path2D();p.moveTo(0,-50);p.lineTo(47,-36);p.quadraticCurveTo(47,28,0,58);p.quadraticCurveTo(-47,28,-47,-36);p.closePath();fill(p,YE);stroke(p,K,5)}let c=side?BU:RE;if(side){let p=P([[-29,-29],[29,-29],[29,29],[-29,29]]);fill(p,c);stroke(p,K,4)}else{let a=[];for(let k=0;k<16;k++){let r=k%2?29:38,q=k*Math.PI/8;a.push([Math.cos(q)*r,Math.sin(q)*r])}fill(P(a),c);stroke(P(a),K,4)}t(0,2,.55,PA)})}
// the presses
roof(80,300,130,110,BU);txt('THE DAWN',145,440,BU,24,'center');roof(1755,690,110,110,RE);txt('THE CROWN',1800,836,RE,22,'center');
// ballot halls
[[330,740,1],[1510,300,0],[960,300,0],[985,660,0],[1520,700,0]].forEach(p=>{let q=P([[p[0]-60,p[1]-44],[p[0]+60,p[1]-44],[p[0]+60,p[1]+44],[p[0]-60,p[1]+44]]);fill(q,PA);stroke(q,K,7);stroke(P([[p[0]-50,p[1]-34],[p[0]+50,p[1]-34],[p[0]+50,p[1]+34],[p[0]-50,p[1]+34]]),p[2]?BU:K,4);ballot(p[0],p[1]+2,.8)});
// laws in force. The common law is drawn before the match and holds wherever nobody has replaced it
function common(x,y){let w=132,h=62;let p=P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);fill(p,PA);g.setLineDash([7,6]);stroke(p,K,3);g.setLineDash([]);wheel(x+36,y+30,.62);ballot(x+98,y+32,.62,K,true)}
common(60,140);common(1078,572);common(1395,565);
law(62,582,rifle,shield);law(1052,160,horse,shield,true);law(1650,162,rifle,(x,y,s)=>{T(x,y,0,s,()=>{stroke(P([[-26,30],[-26,-26],[26,-26],[26,30]],false),K,7);stroke(P([[-6,8],[34,8]],false),K,6);fill(P([[30,-4],[46,8],[30,20]]),K)})});
// the charge crosses the line and becomes bulletproof
unit(560,320,horse,1);unit(560,410,horse,1);unit(735,300,horse,1,1);unit(745,395,horse,1,1);unit(835,345,horse,1,1);
unit(1070,335,rifle,0);unit(1085,410,rifle,0);unit(1000,455,rifle,0);unit(1200,340,rifle,0);
for(let q of [[1035,345],[1048,412],[965,455]]){g.setLineDash([14,10]);stroke(P([[q[0],q[1]],[q[0]-120,q[1]-30]],false),K,4);g.setLineDash([])}
unit(1200,470,horse,0,1);unit(1100,700,horse,0);
// a place with a name: the station, its clock and the queue for bread
{roof(1690,330,150,62,'#8E9AB8');fill(circ(1765,452,46),PA);stroke(circ(1765,452,46),K,8);for(let k=0;k<12;k++){let a=k*Math.PI/6;stroke(P([[1765+Math.cos(a)*34,452+Math.sin(a)*34],[1765+Math.cos(a)*40,452+Math.sin(a)*40]],false),K,3)}stroke(P([[1765,452],[1765,424]],false),K,6);stroke(P([[1765,452],[1786,462]],false),K,6);txt('STATION',1765,372,K,25,'center');}
for(let k=0;k<11;k++){let x=1330+k*27,y=505+Math.sin(k*1.7)*5;fill(ell(x,y,11,8),K);fill(circ(x,y,6),k%4==2?RE:TN);}
// the board that waits for the law
{stroke(P([[1388,570],[1534,624]],false),RE,8);stroke(P([[1388,624],[1534,570]],false),RE,8);T(1305,636,0,.6,()=>law(0,0,rifle,(x,y,s)=>ballot(x,y,s,K,true),true))}
// the tollbooth pays whoever wins its vote
{let p=P([[1108,800],[1208,800],[1208,850],[1108,850]]);fill(p,TN);stroke(p,K,5);for(let k=0;k<6;k++)fill(P([[1046+k*28,866],[1060+k*28,866],[1054+k*28,880],[1040+k*28,880]]),k%2?RE:K);ballot(1134,828,.5);fill(circ(1182,825,14),YE);stroke(circ(1182,825,14),K,4)}
function pip(x,y){T(x,y,0,1.3,()=>{let p=P([[-34,-34],[34,-34],[34,34],[-34,34]]);fill(p,BU);stroke(p,WHT,11);stroke(p,K,4);
 stroke(circ(-18,24,20),K,9);stroke(circ(-18,24,20),PA,4.5);{let q=new Path2D();for(let k=0;k<=24;k++){let a=k*Math.PI/12,r=20+(k>13&&k<20?-7*Math.sin((k-13)*Math.PI/7):0);k?q.lineTo(38+Math.cos(a)*r,24+Math.sin(a)*r):q.moveTo(38+r,24)}stroke(q,K,9);stroke(q,PA,4.5)}
 stroke(P([[-18,24],[2,-2],[30,-2],[38,24]],false),K,9);stroke(P([[-18,24],[2,-2],[30,-2],[38,24]],false),PA,4.5);
 let sc=P([[2,-40],[-52,-54],[-46,-42],[-60,-34],[0,-28]]);fill(sc,YE);stroke(sc,K,4);
 let bo=P([[-14,0],[-8,-32],[10,-42],[22,-30],[8,2]]);fill(bo,'#6B5A44');stroke(bo,K,4);stroke(P([[14,-28],[32,-14]],false),K,9);stroke(P([[14,-28],[32,-14]],false),'#6B5A44',5);
 fill(circ(20,-50,14),'#EBC7A0');stroke(circ(20,-50,14),K,4);let no=P([[31,-55],[54,-44],[31,-42]]);fill(no,'#EBC7A0');stroke(no,K,4);fill(circ(26,-54,2.6),K);let ca=P([[4,-54],[8,-69],[26,-70],[34,-59],[46,-57],[34,-54]]);fill(ca,K)})}
// Pip on his way with the next law
{let p=new Path2D();p.moveTo(215,360);p.lineTo(430,360);p.lineTo(430,520);p.lineTo(620,520);p.lineTo(620,880);p.lineTo(900,880);stroke(p,YE,13);g.setLineDash([6,14]);stroke(p,K,4);g.setLineDash([]);p=new Path2D();p.moveTo(900,880);p.lineTo(1230,880);p.lineTo(1230,668);p.lineTo(1300,668);g.setLineDash([16,14]);stroke(p,YE,9);g.setLineDash([])}
pip(900,880);
T(972,778,.08,.56,()=>law(0,0,rifle,(x,y,s)=>ballot(x,y,s,K,true),true));txt('PIP',800,932,K,30,'center');txt('LAUNDRY STREET',1090,930,K,22,'center');
unit(380,840,rifle,1);unit(260,850,rifle,1);unit(1400,760,wheel,0,0);unit(1440,850,wheel,0);unit(1420,400,wheel,0);
// head of the page
txt('LATE EDITION',W/2,92,K,88,'center','Georgia,serif','900');stroke(P([[40,108],[W-40,108]],false),K,3);txt('HALLS  1 : 0',60,84,K,32);txt('COMMON LAW',290,84,K,22);wheel(490,74,.66);ballot(548,76,.6,K,true);txt('SCRAP 40',W-60,84,K,32,'right');
// the type case
txt('SET THE NEXT LAW',60,1030,K,28);let bx=430;[horse,wheel,rifle].forEach((f,i)=>{let p=P([[bx+i*110,975],[bx+92+i*110,975],[bx+92+i*110,1065],[bx+i*110,1065]]);fill(p,i==2?YE:PA);stroke(p,K,5);f(bx+46+i*110,1020,.8)});txt('+',800,1036,K,50,'center');
[shield,(x,y,s)=>ballot(x,y,s,K,true),(x,y,s)=>{T(x,y,0,s,()=>{stroke(P([[-26,30],[-26,-26],[26,-26],[26,30]],false),K,7);for(let k=-1;k<2;k++)stroke(P([[k*14-20,30],[k*14-34+8,-14]],false),K,4);stroke(P([[-6,8],[34,8]],false),K,6);fill(P([[30,-4],[46,8],[30,20]]),K)})}].forEach((f,i)=>{let x=850+i*110,p=P([[x,975],[x+92,975],[x+92,1065],[x,1065]]);fill(p,i==1?YE:PA);stroke(p,K,5);f(x+46,1020,.8)});
