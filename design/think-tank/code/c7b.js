// HEIRLOOM: hang one found weapon in the hall, and everybody trained there carries it
const NI='#0E1430',N2='#17204A',SI='#C9D2E4',S2='#7F8DB0',AM='#FFA51F',A2='#FFD98A',RD='#D6413B',GR='#4A567E',BK='#070A1A',GN='#35506A';seed(6);g.lineCap='round';g.lineJoin='round';
fill(P([[0,0],[W,0],[W,H],[0,H]]),NI);for(let i=0;i<160;i++)fill(circ(rr(0,W),rr(0,210),rr(.8,2.4)),i%5?S2:A2);
// the land in broad quiet bands
[[190,'#121A3E'],[420,'#151E47'],[700,'#19234F']].forEach((b,i)=>{let p=[[0,H]];for(let x=0;x<=W;x+=60)p.push([x,b[0]+Math.sin(x/210+i*2)*16]);p.push([W,H]);fill(P(p),b[1])});
function pine(x,y,s){T(x,y,0,s,()=>{for(let k=0;k<4;k++)fill(P([[-26+k*5,-10-k*20],[26-k*5,-10-k*20],[0,-52-k*18]]),k%2?'#22305F':'#1C284F');stroke(P([[0,0],[0,-12]],false),BK,7)})}
for(let i=0;i<34;i++)pine(rr(0,1180),rr(205,250),rr(.8,1.3));for(let i=0;i<9;i++)pine(rr(20,1130),rr(925,985),rr(1,1.3));
// weapons, drawn once, used everywhere
function wp(k,x,y,s,rot,live){let c=live?AM:'#5D6688',e=live?A2:'#8C95B4';T(x,y,rot,s,()=>{if(live){g.shadowColor=AM;g.shadowBlur=22}
 if(k=='sword'){fill(P([[-6,10],[-8,-48],[0,-68],[8,-48],[6,10]]),c);stroke(P([[0,4],[0,-52]],false),e,3);stroke(P([[-19,12],[19,12]],false),c,8);stroke(P([[0,14],[0,34]],false),e,6);fill(circ(0,40,7),c)}
 if(k=='axe'){stroke(P([[0,46],[0,-52]],false),e,7);fill(P([[2,-56],[40,-66],[52,-34],[40,-8],[2,-22]]),c);stroke(P([[40,-66],[52,-34],[40,-8]],false),e,4)}
 if(k=='bow'){let q=new Path2D();q.moveTo(-10,-60);q.quadraticCurveTo(50,-30,14,-2);q.quadraticCurveTo(50,28,-10,56);stroke(q,c,9);stroke(P([[-10,-60],[-10,56]],false),e,2.5)}
 if(k=='horn'){let q=new Path2D();q.moveTo(-40,-26);q.quadraticCurveTo(-30,40,42,12);q.lineTo(30,-24);q.quadraticCurveTo(-8,14,-40,-26);fill(q,c);stroke(P([[42,12],[30,-24]],false),e,8)}g.shadowBlur=0})}
// a hall: the weapon hangs on the gable
function hall(x,y,s,k,live,burn){T(x,y,0,s,()=>{fill(ell(0,4,150,16),'rgba(0,0,0,.45)');let b=P([[-120,0],[-120,-86],[120,-86],[120,0]]);fill(b,N2);stroke(b,SI,5);for(let q=-104;q<110;q+=26)stroke(P([[q,-4],[q,-82]],false),GR,3);
 let r=P([[-150,-78],[0,-226],[150,-78]]);fill(r,'#222E60');stroke(r,SI,6);for(let q=1;q<5;q++)stroke(P([[-150+q*27,-84],[0,-226+q*30],[150-q*27,-84]],false),GR,3);
 for(let d of[-1,1]){stroke(P([[0,-226],[d*-26,-256],[d*-46,-250]],false),SI,7)}
 fill(circ(0,-134,47),BK);stroke(circ(0,-134,47),live?AM:GR,6);let dr=P([[-26,0],[-26,-54],[0,-72],[26,-54],[26,0]]);fill(dr,live?'#7A4410':BK);stroke(dr,live?AM:GR,5)});if(k)wp(k,x+(k=='axe'?-13*s:k=='bow'?-9*s:0),y-131*s,s*.62,0,live)}
const _wp=wp;function copy(k,x,y,s,rot){let a=g.fillStyle;_wp(k,x,y,s,rot,false);T(x,y,rot,s,()=>{if(k=='sword')stroke(P([[0,8],[0,-60]],false),AM,3);if(k=='axe')stroke(P([[40,-66],[52,-34],[40,-8]],false),AM,5);if(k=='bow'){let q=new Path2D();q.moveTo(-10,-60);q.quadraticCurveTo(50,-30,14,-2);q.quadraticCurveTo(50,28,-10,56);stroke(q,AM,4)}})}
function streamer(x,y,l,d=-1){let p=new Path2D();p.moveTo(x,y);p.bezierCurveTo(x+d*l*.3,y-46,x+d*l*.55,y+38,x+d*l,y-22);p.lineTo(x+d*l*.9,y+2);p.lineTo(x+d*l,y+20);p.bezierCurveTo(x+d*l*.55,y+72,x+d*l*.3,y-10,x,y+26);p.closePath();g.shadowColor=AM;g.shadowBlur=26;fill(p,AM);g.shadowBlur=0;stroke(p,A2,3)}
function man(x,y,k,live,d=1,s=1,red){T(x,y,0,s,()=>{g.scale(d,1);fill(ell(0,2,24,6),'rgba(0,0,0,.45)');stroke(P([[-6,-24],[-9,0]],false),BK,13);stroke(P([[7,-24],[11,0]],false),BK,13);stroke(P([[-6,-24],[-9,0]],false),S2,7);stroke(P([[7,-24],[11,0]],false),S2,7);let b=P([[-15,-20],[-12,-54],[12,-54],[17,-20]]);stroke(b,BK,8);fill(b,red?RD:SI);stroke(P([[-13,-30],[15,-30]],false),red?BK:N2,5);fill(circ(1,-66,13),BK);fill(circ(1,-66,10),'#E8C9A6');fill(P([[-11,-67],[-6,-82],[1,-89],[8,-82],[13,-67]]),red?'#7E1F22':S2)});
 if(k)(live?copy:wp)(k,x+d*24*s,y-50*s,s*.72,d*.25,live)}
// ---- your village
hall(250,520,1.02,'axe',false);hall(640,470,.95,'bow',true);streamer(690,322,96,1);hall(360,880,1.3,'sword',true);streamer(432,690,130,1);
// smoke on the hall that was robbed
for(let k=0;k<9;k++){g.globalAlpha=.5;fill(circ(330+k*13+rr(-8,8),330-k*27,14+k*4),k%2?'#2B3563':'#39446F')}g.globalAlpha=1;for(let k=0;k<5;k++){let x=352+k*13;fill(P([[x-9,395-k*3],[x,360-k*5],[x+9,395-k*3]]),k%2?AM:RD)}
// everyone who walks out carries the same sword
[[545,905],[615,872],[635,935],[700,905],[730,850],[790,930],[815,872]].forEach(p=>man(p[0],p[1],'sword',true,1,1));
// farmers walk in
man(150,905,null,0,1,.95);man(95,925,null,0,1,.95);
[[790,500],[860,475],[870,535]].forEach(p=>man(p[0],p[1],'bow',true,1,.95));
[[70,600],[125,655],[60,715]].forEach(p=>man(p[0],p[1],'axe',false,1,.95));
// the thief who runs with the axe: it still glows, but for the other side now
{let p=new Path2D();p.moveTo(400,500);p.bezierCurveTo(520,600,600,560,930,650);g.setLineDash([3,18]);stroke(p,RD,7);g.setLineDash([])}man(985,665,null,0,1,1.12,1);streamer(940,540,210);wp('axe',985,540,1.25,-1.0,true);man(1070,690,null,0,-1,1,1);
// ---- the gate: the third place. A bronze jaw bites whoever comes through
{let x=1090,y=950;fill(ell(x,y+4,130,14),'rgba(0,0,0,.45)');for(let d of[-1,1]){let p=P([[x+d*62,y],[x+d*62,y-190],[x+d*118,y-190],[x+d*118,y]]);fill(p,N2);stroke(p,SI,5);for(let k=1;k<6;k++)stroke(P([[x+d*66,y-k*31],[x+d*114,y-k*31]],false),GR,3);fill(P([[x+d*52,y-186],[x+d*90,y-236],[x+d*128,y-186]]),'#222E60');stroke(P([[x+d*52,y-186],[x+d*90,y-236],[x+d*128,y-186]]),SI,5)}let b=P([[x-64,y-190],[x+64,y-190],[x+64,y-150],[x-64,y-150]]);fill(b,N2);stroke(b,SI,5);g.shadowColor=AM;g.shadowBlur=20;let j=new Path2D();j.moveTo(x-58,y-148);j.lineTo(x+58,y-148);for(let k=0;k<=6;k++){j.lineTo(x+58-k*19.3+0,y-120);j.lineTo(x+58-k*19.3-9.6,y-94)}j.closePath();fill(j,AM);let l=new Path2D();l.moveTo(x-58,y-4);l.lineTo(x-58,y-26);for(let k=0;k<6;k++){l.lineTo(x-58+k*19.3+9.6,y-50);l.lineTo(x-58+(k+1)*19.3,y-26)}l.lineTo(x+58,y-4);l.closePath();fill(l,AM);g.shadowBlur=0;}
// ---- the barrow, where the small party went
{let p=new Path2D();p.moveTo(1200,640);p.bezierCurveTo(1230,330,1400,215,1560,215);p.bezierCurveTo(1740,215,1880,330,1920,560);p.lineTo(1920,680);p.lineTo(1200,680);p.closePath();fill(p,'#22305F');stroke(p,SI,6);for(let k=0;k<60;k++){let a=rr(1230,1900),b=rr(270,420);if(g.isPointInPath(p,a,b))stroke(P([[a,b],[a+rr(-4,4),b-13]],false),GN,4)}
 let q=new Path2D();q.moveTo(1262,672);q.lineTo(1262,560);q.bezierCurveTo(1300,380,1420,330,1560,330);q.bezierCurveTo(1720,330,1850,400,1868,560);q.lineTo(1868,672);q.closePath();fill(q,BK);stroke(q,GR,7);for(let k=0;k<9;k++){let x=1300+k*66;stroke(P([[x,670],[x+20,670]],false),GR,5)}}
// its keeper: bones and a crown of roots
T(1720,664,0,1.35,()=>{stroke(P([[-22,-50],[-34,0]],false),SI,13);stroke(P([[18,-50],[30,0]],false),SI,13);fill(P([[-44,-46],[-52,-128],[46,-134],[40,-46]]),GR);for(let k=0;k<4;k++){let r=new Path2D();r.arc(-2,-118+k*21,38-k*3,.25,2.9);stroke(r,SI,7)}fill(circ(-10,-160,33),SI);fill(ell(-22,-162,8,10),BK);fill(ell(2,-162,8,10),BK);fill(circ(-22,-162,3.6),RD);fill(circ(2,-162,3.6),RD);for(let k=0;k<5;k++)stroke(P([[-26+k*9,-138],[-26+k*9,-129]],false),BK,4);[[-40,-186,-66,-226],[-22,-192,-30,-240],[4,-192,10,-238],[20,-184,50,-220]].forEach(a=>stroke(P([[a[0],a[1]],[a[2],a[3]]],false),S2,8));stroke(P([[-46,-110],[-96,-86],[-128,-130]],false),SI,13)});
// the treasure
{let q=g.createLinearGradient(0,350,0,660);q.addColorStop(0,'rgba(255,165,31,0)');q.addColorStop(1,'rgba(255,165,31,.75)');fill(P([[1465,350],[1535,350],[1520,660],[1480,660]]),q);wp('horn',1500,632,.95,0,true)}
man(1330,664,'sword',true,1,1.08);man(1405,668,'sword',true,1,1.08);man(1355,612,'bow',true,1,.9);man(1580,668,'sword',true,1,1.08);
// ---- the card of the find, as in an action RPG
{let x=1235,y=728;let p=P([[x,y],[x+640,y],[x+640,y+236],[x,y+236]]);fill(p,BK);stroke(p,AM,5);wp('horn',x+88,y+112,1.5,0,true);txt('HORN OF THE DROWNED KING',x+180,y+52,AM,29);[['HALL','all may blow it, once a fight'],['GATE','horses refuse this road'],['ONE','one hero, far louder']].forEach((q,i)=>{txt(q[0],x+180,y+98+i*38,A2,25);txt(q[1],x+276,y+98+i*38,SI,24)});txt('Whoever hears it, hears where you are.',x+180,y+214,RD,23)}
fill(P([[0,1000],[W,1000],[W,H],[0,H]]),BK);txt('SOLDIERS 21 / 50',60,1053,SI,30);txt('HE HAS THE REAL AXE',W/2,1053,RD,34,'center');txt('CATCH HIM',W-60,1053,AM,34,'right');
