const C={g:'#9ccc84',g2:'#8abd72',road:'#f6ecd2',edge:'#d9c79c',ink:'#2b2d42',b:'#3d7be0',o:'#f2752e',i:'#7fd6e8',r:'#d8434e',y:'#f6c445',sk:'#f3cda5',w:'#ffffff',br:'#8a5a3b'};
g.fillStyle=C.g;g.fillRect(0,0,1920,1080);for(let i=0;i<120;i++){const x=rr(0,1920),y=rr(0,1080);ln([x-7,y-6],[x,y],[x+7,y-6]);K(C.g2,4)}
const P=[[-40,250],[930,250],[1010,330],[1010,440],[930,520],[330,520],[250,600],[250,700],[330,780],[1230,780],[1310,700],[1310,600],[1390,520],[1960,520]];
const road=(w,c)=>{g.beginPath();g.moveTo(...P[0]);for(let i=1;i<P.length-1;i++)g.arcTo(...P[i],...P[i+1],70);g.lineTo(...P.at(-1));K(c,w)};road(104,C.edge);road(90,C.road);
g.setLineDash([2,34]);road(6,'#e6d6ab');g.setLineDash([]);
const sh=(x,y,w,h)=>{g.beginPath();g.ellipse(x,y,w,h,0,0,7);F('#2b2d4226')};
function peg(x,y,o={}){at(x,y,o.s||1.12,()=>{sh(0,2,o.h?40:19,7);if(o.fl)g.scale(-1,1);const up=o.h?-32:0;if(o.h){const c=o.hc||C.br;for(const q of[-20,-9,10,21]){rc(q-4,-22,8,22,3);F(c);K(C.ink,3)}rc(-34,-46,68,28,13);F(c);K(C.ink,3.5);ln([-33,-38],[-44,-30],[-42,-14]);K(C.ink,9);pg([14,-40],[34,-74],[40,-84],[45,-74],[64,-60],[60,-48],[46,-52],[34,-24]);F(c);K(C.ink,3.5);ci(46,-64,2.8);F(C.ink)}
 at(o.h?-6:0,up,1,()=>{rc(-14,-34,28,34,[13,13,7,7]);F(o.c||'#e2c08d');K(C.ink,3.5);if(o.fr){rc(-14,-12,28,12,[0,0,7,7]);F(C.i);K(C.ink,3)}ci(0,-43,13);F(C.sk);K(C.ink,3.5);ci(3,-43,2);F(C.ink);ci(9,-43,2);F(C.ink);
 if(o.hat=='hood'){g.beginPath();g.arc(0,-44,14.5,2.4,5.6);g.closePath();F(o.c);K(C.ink,3.5)}if(o.hat=='helm'){g.beginPath();g.arc(0,-46,14.5,Math.PI,0);g.closePath();F('#c9d3df');K(C.ink,3.5);rc(-3,-68,6,10,3);F(C.r);K(C.ink,3)}
 g.save();if(o.h)g.translate(2,-12);if(o.bow){g.beginPath();g.arc(13,-22,17,-1.25,1.25);K(C.ink,8);g.beginPath();g.arc(13,-22,17,-1.25,1.25);K(C.br,4);ln([18,-38],[18,-6]);K(C.ink,2)}
 if(o.fire){pg([30,-12],[24,-24],[29,-34],[31,-27],[37,-40],[42,-24],[37,-12]);F(C.o);K(C.ink,3);pg([32,-13],[31,-21],[35,-27],[37,-20],[35,-13]);F(C.y)}
 g.restore();if(o.sp){ln([16,4],[16,-66]);K(C.ink,7);ln([16,4],[16,-66]);K(C.br,3);pg([10,-64],[16,-80],[22,-64]);F(C.w);K(C.ink,3)}if(o.sack){ci(-15,-42,11);F('#d9b56a');K(C.ink,3.5)}})})}
function foe(x,y,s=1.12,big){at(x,y,s,()=>{sh(0,2,big?40:20,big?11:7);if(big){rc(-34,-74,68,74,[30,30,12,12]);F(C.r);K(C.ink,4);pg([-26,-68],[-42,-94],[-12,-76]);F(C.w);K(C.ink,4);pg([26,-68],[42,-94],[12,-76]);F(C.w);K(C.ink,4);ci(-18,-48,6);F(C.w);ci(2,-48,6);F(C.w);ci(-20,-48,2.6);F(C.ink);ci(0,-48,2.6);F(C.ink);pg([-26,-28],[12,-28],[4,-20],[-1,-28],[-9,-20],[-14,-28],[-21,-20]);F(C.w);K(C.ink,2.5)}else{pg([-16,0],[-13,-40],[-17,-56],[-4,-45],[6,-45],[17,-56],[13,-40],[16,0]);F(C.r);K(C.ink,3.5);ci(-8,-31,3);F(C.w);ci(3,-31,3);F(C.w);rc(-10,-20,14,4,2);F(C.ink);ln([-16,-20],[-28,-34]);K(C.ink,8);pg([-36,-44],[-20,-46],[-24,-28]);F('#c9d3df');K(C.ink,3)}})}
// a building is a gate over the road
function gate(x,y,c,ic,n){sh(x,y+50,118,14);for(const s of[-1,1]){rc(x+s*82-22,y-72,44,120,6);F('#fff4dc');K(C.ink,5);rc(x+s*82-22,y+24,44,24,[0,0,6,6]);F('#c9b48a');K(C.ink,5);rc(x+s*82-8,y-34,16,24,8);F(C.ink)}pg([x-126,y-64],[x-88,y-136],[x+88,y-136],[x+126,y-64]);F(c);K(C.ink,5);for(let i=-3;i<4;i++){ln([x+i*27,y-131],[x+i*35,y-69]);K('#2b2d4233',4)}ci(x,y-128,42);F(C.w);K(C.ink,5);at(x,y-128,1,ic);for(let i=0;i<n;i++){ci(x-(n-1)*13+i*26,y-66,9);F(C.y);K(C.ink,4)}}
const icB=()=>{g.beginPath();g.arc(-9,0,24,-1.2,1.2);K(C.ink,11);g.beginPath();g.arc(-9,0,24,-1.2,1.2);K(C.b,6);ln([0,-22],[0,22]);K(C.ink,3);ln([-18,0],[22,0]);K(C.ink,5);pg([18,-8],[31,0],[18,8]);F(C.ink)},icF=()=>{pg([0,28],[-20,18],[-22,-2],[-12,-14],[-9,-4],[2,-30],[14,-10],[22,4],[17,20]);F(C.o);K(C.ink,4);pg([0,24],[-9,14],[-4,0],[3,-8],[10,8],[8,19]);F(C.y)},icH=()=>{g.beginPath();g.arc(0,-3,17,2.4,.75);K(C.ink,16);g.beginPath();g.arc(0,-3,17,2.4,.75);K('#c9d3df',9)},icI=()=>{for(let k=0;k<3;k++)at(0,0,1,()=>{ln([0,-26],[0,26]);K(C.ink,9);ln([0,-26],[0,26]);K(C.i,5)},k*1.047)},icT=()=>{for(const s of[-1,1]){rc(s*12-9,-6,18,26,8);F(C.y);K(C.ink,4);ci(s*12,-13,9);F(C.sk);K(C.ink,4)}};
const tree=(x,y,s=1)=>at(x,y,s,()=>{sh(0,0,34,10);rc(-6,-26,12,26,3);F(C.br);K(C.ink,4);ci(0,-54,34);F('#5fa463');K(C.ink,4.5);ci(-10,-64,9);F('#7fc07b')});
for(const t of[[60,120],[610,95],[760,120],[1130,150],[1210,250],[1120,330],[95,430],[110,760],[60,620],[1160,470],[1000,640],[1090,655],[250,960],[70,930],[1500,250],[1620,150],[1790,190],[1880,310],[1430,350],[1480,870],[1640,760],[1800,840],[1890,720]])tree(t[0],t[1],rr(.9,1.25));
// hall
sh(118,176,130,14);rc(20,70,190,100,6);F('#fff4dc');K(C.ink,5);pg([-6,78],[36,-14],[194,-14],[236,78]);F(C.b);K(C.ink,5);rc(92,104,48,66,[24,24,0,0]);F(C.ink);
// free plots
const plot=(x,y)=>{rc(x-88,y-58,176,116,18);g.fillStyle='#ffffff66';g.fill();g.setLineDash([18,14]);K(C.ink,5);g.setLineDash([]);rc(x-26,y-6,52,12,3);F(C.ink);rc(x-6,y-26,12,52,3);F(C.ink)};plot(900,780);
const O=[];const pu=(y,f)=>O.push([y,f]);const cl=['#e2c08d','#cfa46b','#eed3a4'];
[40,118,190,268,342].forEach((x,i)=>pu(262+(i%2)*18,()=>peg(x,262+(i%2)*18,{c:cl[i%3],sack:i==2})));
const A={c:C.b,hat:'hood',bow:1},B={c:C.o,hat:'hood',bow:1,fire:1};
[[640,1],[715,0],[790,1],[868,0]].forEach(q=>pu(262+q[1]*18,()=>peg(q[0],262+q[1]*18,A)));[[1000,350],[1018,425],[960,512]].forEach(q=>pu(q[1],()=>peg(q[0],q[1],A)));[[880,546],[800,528]].forEach(q=>pu(q[1],()=>peg(q[0],q[1],{...A,fl:1})));
[[440,532],[360,548],[282,585]].forEach(q=>pu(q[1],()=>peg(q[0],q[1],{...B,fl:1})));[[250,665],[272,745],[345,800]].forEach(q=>pu(q[1],()=>peg(q[0],q[1],B)));
[[800,1],[1010,1],[1130,0]].forEach((q,i)=>pu(790+q[1]*18,()=>peg(q[0],790+q[1]*18,{...B,h:1,hc:['#8a5a3b','#e8d6b4','#5c4335'][i]})));pu(700,()=>peg(1300,700,{...B,h:1}));pu(610,()=>peg(1312,600,{...B,h:1,hc:'#e8d6b4'}));
[[1470,470],[1476,545],[1440,620]].forEach((q,i)=>pu(q[1],()=>peg(q[0],q[1],{...B,h:1,hc:['#8a5a3b','#5c4335','#e8d6b4'][i]})));
pu(262,()=>gate(500,262,C.b,icB,2));pu(532,()=>gate(620,532,C.o,icF,3));pu(792,()=>gate(560,792,'#7a5bc0',icH,1));
[[1660,470],[1650,590],[1715,650],[1740,410],[1800,585],[1850,480],[1870,640],[1790,700]].forEach(q=>pu(q[1],()=>foe(q[0],q[1])));pu(545,()=>foe(1735,545,1.25,1));
// the gate: wall
{pu(300,()=>{});for(const y of[60,120,180,240,300,360,420])pu(y,()=>{rc(1370-22,y-62,44,70,[14,14,4,4]);F('#b98a5c');K(C.ink,4.5)});for(const y of[640,700,760,820,880,940,1000,1060])pu(y,()=>{rc(1390-22,y-62,44,70,[14,14,4,4]);F('#b98a5c');K(C.ink,4.5)})}
O.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
// arrows
for(const[a,b,t]of[[[1500,430],[1650,430],.8],[[1510,505],[1700,500],.55],[[1480,580],[1640,560],.7],[[1510,505],[1830,440],.75]]){const x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t-Math.sin(t*3.14)*34;ln([x-46,y+6],[x-8,y]);K(C.ink,5);at(x,y,.8,icF,1.4)}
const hp=(x,y,w,v,c=C.r)=>{rc(x-w/2,y,w,11,5);F(C.ink);rc(x-w/2+2.5,y+2.5,(w-5)*v,6,3);F(c)};hp(1735,405,90,.55);hp(1660,392,46,.4);hp(1650,512,46,.2);hp(1715,572,46,.7);hp(1440,505,46,.75,'#6fd26a');
at(1690,365,1,()=>{g.font='900 38px "Inter Display"';g.textAlign='center';g.lineWidth=9;g.strokeStyle=C.ink;g.strokeText('48',0,0);g.fillStyle=C.y;g.fillText('48',0,0)});
// interface: flat, like the world
const pan=(x,y,w,h,c=C.w)=>{rc(x,y+6,w,h,16);F('#2b2d4233');rc(x,y,w,h,16);F(c);K(C.ink,5)};
pan(1410,22,486,74);T('Wave 7 / 12',1434,60,C.ink,30);rc(1624,48,250,24,12);F('#e8e4da');rc(1624,48,118,24,12);F(C.r);rc(1624,48,250,24,12);K(C.ink,4);
T('One new thing for the line',960,884,C.ink,26,'center',900);
[['Frost','Everyone who passes slows what they hit',icI,C.i,1],['Fire 4','Burning enemies explode',icF,C.o],['Twins','Two people get what comes next',icT,C.y]].forEach((k,i)=>{const x=378+i*394,y=k[4]?898:908;pan(x,y,376,144,C.w);if(k[4]){rc(x-7,y-7,390,158,22);K(C.y,8)}rc(x,y,118,144,[16,0,0,16]);F(k[3]+'55');rc(x,y,376,144,16);K(C.ink,5);at(x+59,y+72,1.25,k[2]);T(k[0],x+134,y+36,C.ink,29,'left',900);const w=k[1].split(' ');let l='',yy=y+74;g.font='600 20px "Inter Display"';for(const q of w){if(g.measureText(l+q).width>215){T(l,x+134,yy,'#565a75',20,'left',600);l='';yy+=26}l+=q+' '}T(l,x+134,yy,'#565a75',20,'left',600)});
