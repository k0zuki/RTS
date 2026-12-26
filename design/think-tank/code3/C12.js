px(640,360,()=>{const W='#f4efe2',D='#6f6a80',N='#0b0a10',Y='#ffb52b',O='#e2572b';g.fillStyle=N;g.fillRect(0,0,640,360);
const lights=[[356,178,118],[58,196,60]];const by=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const lit=(x,y)=>{let m=0;for(const l of lights)m=Math.max(m,1-Math.hypot(x-l[0],(y-l[1])*1.25)/l[2]);return m};
// floor: light is made of dots
for(let y=0;y<308;y++)for(let x=0;x<640;x++){const v=lit(x,y);if(v<=0)continue;const t=(by[(x&3)+(y&3)*4]+.5)/16;if(v*.8>t){g.fillStyle='#332a40';g.fillRect(x,y,1,1)}if(v>.55&&(v-.55)*1.1>t){g.fillStyle='#5a4440';g.fillRect(x,y,1,1)}}
const vis=(x,y,c)=>lit(x,y)>.06?c:lit(x,y)>-.35?null:null;
const tr=['....#....','...###...','..#.#.#..','...###...','..#####..','.#..#..#.','...###...','..#####..','.#######.','#...#...#','....#....','....#....'];
for(let i=0;i<150;i++){const x=rr(0,630)|0,y=rr(18,292)|0;const v=lit(x+4,y+10);if((x>470&&y<44)||(v>.55&&Math.hypot(x+4-356,(y+8-178))<78)||Math.hypot(x-54,(y-190)*1.2)<46||(Math.abs(y+10-(186+Math.sin(x/45)*14))<17&&x<300))continue;if(v>0)SPR(tr,{'#':v>.25?W:D},x,y);else if(R()>.72)SPR(tr,{'#':'#1d1a28'},x,y)}
// road home: dots
for(let x=96;x<300;x+=8){g.fillStyle=Y;g.fillRect(x,Math.round(196+Math.sin(x/45)*14),3,2)}
PT('HOME: 40 SECONDS',176,218,Y,1,'center');
// fire
const fire=['....y....','...yy....','...yyy.y.','.y.yyy.y.','.yyyoyyy.','.yyooyyy.','.yyoooyy.','..yoooy..','w.wwwww.w','.ww...ww.'];SPR(fire,{y:Y,o:O,w:W},46,172,2);
const tent=['......#......','.....###.....','.....#.#.....','....#...#....','...##...##...','...#..#..#...','..#..###..#..','.##..###..##.','.#...###...#.','#############'];SPR(tent,{'#':W},14,160,2);SPR(tent,{'#':W},78,158,2);SPR(tent,{'#':W},24,214,2);
// people
const man=['...##...','..####..','..#..#..','...##...','.######.','#.####.#','#.####.#','..####..','..#..#..','.##..##.'],man2=['...##...','..####..','..#..#..','...##...','.######.','#.####.#','#.####.#','..####..','...##...','...##...'];
const chest=['yyyyyyyyyy','yoooooooy.'.replace('.','y'),'yyyynnyyyy','yoooooooyy','yyyyyyyyyy'];
const carry=['.#.##.#.','.######.','..#..#..','...##...','..####..','..####..','..####..','..####..','..#..#..','.##..##.'];
const sh=(x,y)=>{g.fillStyle=N;g.fillRect(x+1,y+20,16,2)};
const M=(x,y,k,f=0,t=0)=>{sh(x,y);if(k=='c'){SPR(carry,{'#':W},x,y,2,f);SPR(chest,{y:Y,o:O,n:N},x-2,y-10,2)}else{SPR(t?man2:man,{'#':W},x,y,2,f);const X=f?x-3:x+17;if(k=='s'){g.fillStyle=W;g.fillRect(X,y-6,2,26);g.fillRect(X-1,y-9,4,4)}if(k=='a'){g.fillStyle=W;for(const q of[[0,-1],[2,1],[3,4],[3,7],[3,10],[2,13],[0,15]])g.fillRect(X+(f?-q[0]:q[0]),y+q[1]+2,2,3);g.fillRect(X,y+2,1,16)}if(k=='t'){g.fillStyle=W;g.fillRect(X,y-2,2,16);SPR(['..y..','.yy..','.yyy.','yyoyy','yyoyy','.yoy.'],{y:Y,o:O},X-4,y-14,2)}if(k=='w'){g.fillStyle=W;g.fillRect(X,y-4,2,14);g.fillRect(X-2,y+8,6,2)}}};
M(330,134,'c');M(352,168,'t');M(318,170,'c',0,1);M(364,204,'c');M(332,212,'c',0,1);M(296,196,'c');M(386,150,'c',0,1);
M(414,176,'s',0,1);M(406,206,'w');M(396,118,'a');M(276,158,'s',1);M(420,140,'w',0,1);
// hunters
const wolf=['#.#..........','####.......#.','#o##########.','.###########.','...#########.','...##....##..','...#.#...#.#.','...#.#...#.#.'];const Wf=(x,y,f)=>SPR(wolf,{'#':W,o:O},x,y,2,f);Wf(448,170,0);Wf(442,212,0);
const boss=['..#......#..','..##....##..','..########..','.##########.','.##o####o##.','.##########.','###.####.###','###......###','############','.##########.','.####..####.','.###....###.'];SPR(boss,{'#':W,o:O},470,104,4);
g.fillStyle=W;for(const q of[[-12,0,8,2],[-14,4,8,2]])g.fillRect(440+q[0],150+q[1],q[2],q[3]);
[[532,206],[548,236],[566,190],[500,262],[420,280],[588,150],[234,92],[222,112],[262,274],[560,90],[600,226]].forEach(q=>{g.fillStyle=O;g.fillRect(q[0],q[1],3,2);g.fillRect(q[0]+8,q[1],3,2)});
// what lies there still
SPR(chest,{y:Y,o:O,n:N},548,122,2);PT('?',553,106,Y,2);
PT('12',452,154,Y,1);PT('30',500,92,O,2);
// bars
const bar=(x,y,w,v,c)=>{g.fillStyle=D;g.fillRect(x,y,w,3);g.fillStyle=c;g.fillRect(x,y,Math.round(w*v),3)};bar(472,158,46,.7,O);bar(412,170,22,.5,W);bar(394,112,22,.8,W);
// interface
g.fillStyle=N;g.fillRect(0,308,640,52);g.fillStyle=W;g.fillRect(0,308,640,1);
for(let i=0;i<12;i++){const c=i<6,x=14+i*17;SPR(c?carry:man,{'#':c?D:W},x,328,1);if(c)SPR(chest,{y:Y,o:O,n:N},x-1,323,1)}
PT('6 HANDS FULL',14,345,Y);PT('6 CAN FIGHT',116,345,W);
const but=(x,w,a,b,on)=>{g.fillStyle=on?Y:W;g.fillRect(x,316,w,36);g.fillStyle=on?Y:N;g.fillRect(x+1,317,w-2,34);PT(a,x+w/2,322,on?N:W,1,'center');PT(b,x+w/2,338,on?N:D,1,'center')};
but(238,126,'DROP: ALL FIGHT','HALF OF IT BREAKS');but(370,126,'ONE MORE ROOM','2 CHESTS  15 SEC',1);but(502,126,'GO HOME','40 SECONDS');
PT('NIGHT 4',12,10,W,2);PT('IN HANDS 340',628,10,Y,2,'right');PT('SAFE AT HOME 120',628,29,W,1,'right');g.fillStyle=D;g.fillRect(270,12,100,8);g.fillStyle=Y;g.fillRect(270,12,38,8);PT('FIRE GOES OUT IN 62 SECONDS',320,24,W,1,'center')});
