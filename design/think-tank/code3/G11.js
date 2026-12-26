{const N='#101014',C='#f3ecd8',Y='#35d0e6',O='#ff9a2e',RR='#f0414b',D='#2a2a33',D2='#1b1b22';
g.fillStyle=N;g.fillRect(0,0,1920,1080);
// ground: one flat floor with a faint grid and the three roads
const rd=(p,w,c)=>{g.beginPath();g.moveTo(...p[0]);for(let i=1;i<p.length-1;i++)g.arcTo(...p[i],...p[i+1],110);g.lineTo(...p.at(-1));K(c,w)};
const roads=[[[1960,220],[1300,220],[900,540],[260,540]],[[1960,560],[260,560]],[[1500,1120],[1300,860],[900,560],[260,560]]];for(const r of roads)rd(r,150,D);for(const r of roads)rd(r,138,D2);
for(let x=0;x<1920;x+=60)for(let y=0;y<1080;y+=60){ci(x,y,1.6);F('#33333d')}
for(const b of[[1080,120,120,60],[640,250,90,90],[1640,390,140,50],[1560,740,120,80],[700,800,150,60],[1060,960,90,60],[420,160,100,50],[1780,900,90,90],[360,900,70,70]]){rc(b[0],b[1]+10,b[2],b[3],10);F('#08080b');rc(b[0],b[1],b[2],b[3],10);F('#26262f');K('#3b3b47',4)}
// gate
rc(120,330,70,460,14);F(C);rc(134,344,42,432,8);F(N);for(let i=0;i<5;i++){rc(140,356+i*85,30,64,5);F(i<4?C:D)}
const wedge=(x,y,a,s,c,stroke)=>at(x,y,s,()=>{pg([26,0],[-18,-19],[-10,0],[-18,19]);F(c);if(stroke)K(stroke,4)},a);
// hold: the recall lines
const cap=[1085,770];const bolts=[[1492,250,0],[1560,330,0],[1440,420,0],[1610,520,1],[1530,600,1],[1430,505,1],[1255,300,0],[1330,640,1],[1180,415,0],[1655,610,1]];
bolts.forEach(b=>{const dx=cap[0]-b[0],dy=cap[1]-b[1],l=Math.hypot(dx,dy);ln([b[0],b[1]],cap);K(b[2]?'#ff9a2e2e':'#35d0e62e',26);g.setLineDash([16,12]);ln([b[0],b[1]],cap);K(b[2]?O:Y,3);g.setLineDash([])});
// enemies
const E=[[1330,340,2.6],[1375,395,2.7],[1290,420,2.6],[1225,520,2.8],[1340,500,3.1],[1410,560,3.1],[1270,590,3],[1452,595,3.1],[1190,600,2.9],[1395,330,2.6],[1540,470,3],[1156,504,2.7],[1560,560,3.1],[1700,560,3.1],[1760,520,3.1],[1800,600,3.2],[1660,230,3.1],[1740,215,3.1],[1820,235,3.1],[1010,545,3.1]];
const onLine=(x,y)=>bolts.some(b=>{const dx=cap[0]-b[0],dy=cap[1]-b[1],l=dx*dx+dy*dy,t=((x-b[0])*dx+(y-b[1])*dy)/l;return t>0&&t<1&&Math.hypot(b[0]+dx*t-x,b[1]+dy*t-y)<20});
let hit=0;E.forEach(e=>{const h=onLine(e[0],e[1]);if(h){hit++;ci(e[0],e[1],36);K(C,4)}wedge(e[0],e[1],e[2],1,RR)});
for(const e of[[1290,505,2.9],[1450,460,2.8]]){wedge(e[0],e[1],e[2],1.75,RR);at(e[0],e[1],1,()=>{g.beginPath();g.arc(0,0,42,-.75,.75);K(C,9)},e[2]+Math.PI);if(onLine(e[0],e[1])){hit++;ci(e[0],e[1],56);K(C,4)}}
bolts.forEach(b=>{const a=Math.atan2(cap[1]-b[1],cap[0]-b[0]);at(b[0],b[1],1,()=>{ln([-22,0],[16,0]);K(N,14);ln([-22,0],[16,0]);K(C,7);ci(-22,0,7);F(b[2]?O:Y)},a)});
// towers: empty and full
const tw=(x,y,c,n,a)=>{ci(x,y+8,42);F('#08080b');ci(x,y,42);F(D);K(C,5);for(let i=0;i<3;i++){const q=-Math.PI/2+(i-1)*.62;ci(x+Math.cos(q)*62,y+Math.sin(q)*62,7);if(i<n)F(c);K(c,3)}wedge(x,y,a,.8,C);ci(x,y,8);F(N);ln([x+Math.cos(a-1)*30,y+Math.sin(a-1)*30],[x+Math.cos(a)*38,y+Math.sin(a)*38],[x+Math.cos(a+1)*30,y+Math.sin(a+1)*30]);K(n?c:'#62626e',6)};
tw(560,430,Y,0,-.1);tw(560,680,O,0,-.05);tw(780,350,Y,0,.05);tw(860,690,O,1,-.2);tw(400,560,Y,2,0);
// guards and captain
wedge(700,540,0,1,C);wedge(690,600,0,1,C);
ci(...cap,54);K(C,3);g.beginPath();g.arc(...cap,54,-1.57,2.5);K(Y,8);wedge(cap[0],cap[1],-.75,1.5,C,N);for(let i=1;i<6;i++)wedge(cap[0]-i*24,cap[1]+i*20,-.75,1.4-i*.18,'#f3ecd8'+['55','44','33','22','11'][i-1]);
// one bolt just fired, still going out
ln([905,672],[1010,640]);K('#ff9a2e55',12);at(1022,636,1,()=>{ln([-20,0],[14,0]);K(C,7);ci(-20,0,7);F(O)},-.3);
// interface
T('WAVE 6 / 12',40,54,C,34,'left',900);for(let i=0;i<12;i++){rc(40+i*30,84,22,8,3);F(i<6?RR:D)}
rc(cap[0]+70,cap[1]+10,322,86,14);F(N);K(C,4);T('LET GO, OR MOVE?',cap[0]+92,cap[1]+40,C,28,'left',900);T('every archer loads again',cap[0]+92,cap[1]+72,'#a7a294',20,'left',600);
T('FORK + FROST',1880,46,Y,26,'right',900);T('two icy branches',1880,76,'#a7a294',20,'right',600);T('HOOK + FIRE',1880,116,O,26,'right',900);T('drags them through flames',1880,146,'#a7a294',20,'right',600);
rc(40,984,150,56,10);K(C,4);T('SPACE',115,1013,C,22,'center',900);T('hold to see the way back, let go to call the bolts',212,1013,'#a7a294',23,'left',600)}
