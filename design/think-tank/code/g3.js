
// LATE EDITION: a city seen from above, printed as a newspaper
const PA='#F3E6C7',K='#191919',TN='#B7A98C',BU='#2048A7',RE='#BD3028',YE='#FFC52F',WHT='#FFFFFF';
fill(P([[0,0],[W,0],[W,H],[0,H]]),PA);seed(21);
// districts: three by two, divided by tram lines
const X=[40,650,1270,1880],Y=[128,545,960];
function roof(x,y,w,h,c=TN){let p=P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);fill(p,c);g.save();g.clip(p);for(let a=x;a<x+w+8;a+=8)for(let b=y;b<y+h+8;b+=8){let r=1.1+2.1*Math.max(0,((a-x)/w*.6+(b-y)/h*.6-.25));fill(circ(a+((b/8)%2|0)*4,b,r),'rgba(25,25,25,.42)')}g.restore();stroke(p,K,4)}
const plaza=[]; // keep clear
function clear(x,y,w,h){for(let q of plaza)if(x<q[0]+q[2]&&x+w>q[0]&&y<q[1]+q[3]&&y+h>q[1])return false;return true}
[[70,290,150,165],[1745,680,130,165],[215,335,230,50],[405,335,50,210],[405,495,245,50],[595,495,50,410],[595,855,660,50],[1205,575,50,330],[1205,575,240,50],
[515,280,90,170],[690,250,530,240],[1430,235,160,215],[1370,355,100,90],[50,570,240,130],[260,685,140,110],[220,800,200,90],[1040,145,235,135],[1640,150,230,130],[960,650,190,160],[1430,710,180,170]].forEach(p=>plaza.push(p));
for(let i=0;i<3;i++)for(let j=0;j<2;j++){let x0=X[i]+42,x1=X[i+1]-42,y0=Y[j]+40,y1=Y[j+1]-40;for(let x=x0;x<x1-40;){let w=rr(66,120);if(x+w>x1)w=x1-x;for(let y=y0;y<y1-30;){let h=rr(52,92);if(y+h>y1)h=y1-y;if(h>28&&w>34&&clear(x-6,y-6,w+12,h+12))roof(x,y,w-22,h-20);y+=h}x+=w}}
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
function unit(x,y,t,side,glow,s=1){T(x,y,0,s,()=>{if(glow){stroke(circ(0,0,41),YE,7)}let c=side?BU:RE;if(side){let p=P([[-29,-29],[29,-29],[29,29],[-29,29]]);fill(p,c);stroke(p,K,4)}else{let a=[];for(let k=0;k<16;k++){let r=k%2?29:38,q=k*Math.PI/8;a.push([Math.cos(q)*r,Math.sin(q)*r])}fill(P(a),c);stroke(P(a),K,4)}t(0,2,.55,PA)})}
// the presses
roof(80,300,130,110,BU);txt('THE DAWN',145,440,BU,24,'center');roof(1755,690,110,110,RE);txt('THE CROWN',1800,836,RE,22,'center');
// ballot halls
[[330,740,1],[1510,300,0],[960,300,0]].forEach(p=>{let q=P([[p[0]-60,p[1]-44],[p[0]+60,p[1]-44],[p[0]+60,p[1]+44],[p[0]-60,p[1]+44]]);fill(q,PA);stroke(q,K,7);stroke(P([[p[0]-50,p[1]-34],[p[0]+50,p[1]-34],[p[0]+50,p[1]+34],[p[0]-50,p[1]+34]]),p[2]?BU:K,4);ballot(p[0],p[1]+2,.8)});
// laws in force
law(62,582,rifle,shield);law(1052,160,horse,shield,true);law(1650,162,wheel,(x,y,s)=>ballot(x,y,s,K,true));
// the charge crosses the line and becomes bulletproof
unit(560,320,horse,1);unit(560,410,horse,1);unit(735,300,horse,1,1);unit(745,395,horse,1,1);unit(835,345,horse,1,1);
unit(1070,335,rifle,0);unit(1110,425,rifle,0);unit(1020,450,rifle,0);unit(1180,360,rifle,0);
for(let q of [[1035,345],[1072,430],[985,452]]){g.setLineDash([14,10]);stroke(P([[q[0],q[1]],[q[0]-120,q[1]-30]],false),K,4);g.setLineDash([])}
unit(1010,760,horse,0);unit(1100,700,horse,0);
// Pip on his way with the next law
{let p=new Path2D();p.moveTo(215,360);p.lineTo(430,360);p.lineTo(430,520);p.lineTo(620,520);p.lineTo(620,880);p.lineTo(900,880);stroke(p,YE,13);g.setLineDash([6,14]);stroke(p,K,4);g.setLineDash([]);p=new Path2D();p.moveTo(900,880);p.lineTo(1230,880);p.lineTo(1230,600);p.lineTo(1430,600);g.setLineDash([16,14]);stroke(p,YE,9);g.setLineDash([])}
unit(900,880,wheel,1,0,1.3);stroke(P([[859,839],[941,839],[941,921],[859,921]]),WHT,6);
T(960,840,.12,.62,()=>law(0,0,rifle,(x,y,s)=>ballot(x,y,s,K,true),true));txt('PIP',900,955,K,30,'center');
unit(380,840,rifle,1);unit(260,850,rifle,1);unit(1480,760,wheel,0);unit(1560,830,wheel,0);unit(1420,400,wheel,0);
// head of the page
txt('LATE EDITION',W/2,92,K,88,'center','Georgia,serif','900');stroke(P([[40,108],[W-40,108]],false),K,3);txt('HALLS  1 : 0',60,84,K,32);txt('SCRAP 40',W-60,84,K,32,'right');
// the type case
txt('SET THE NEXT LAW',60,1030,K,28);let bx=430;[horse,wheel,rifle].forEach((f,i)=>{let p=P([[bx+i*110,975],[bx+92+i*110,975],[bx+92+i*110,1065],[bx+i*110,1065]]);fill(p,i==2?YE:PA);stroke(p,K,5);f(bx+46+i*110,1020,.8)});txt('+',800,1036,K,50,'center');
[shield,(x,y,s)=>ballot(x,y,s,K,true),(x,y,s)=>{T(x,y,0,s,()=>{stroke(P([[-26,30],[-26,-26],[26,-26],[26,30]],false),K,7);for(let k=-1;k<2;k++)stroke(P([[k*14-20,30],[k*14-34+8,-14]],false),K,4);stroke(P([[-6,8],[34,8]],false),K,6);fill(P([[30,-4],[46,8],[30,20]]),K)})}].forEach((f,i)=>{let x=850+i*110,p=P([[x,975],[x+92,975],[x+92,1065],[x,1065]]);fill(p,i==1?YE:PA);stroke(p,K,5);f(x+46,1020,.8)});
