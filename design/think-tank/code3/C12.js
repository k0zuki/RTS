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
PT('THE WAY HOME',176,218,Y,1,'center');
// fire
const fire=['....y....','...yy....','...yyy.y.','.y.yyy.y.','.yyyoyyy.','.yyooyyy.','.yyoooyy.','..yoooy..','w.wwwww.w','.ww...ww.'];SPR(fire,{y:Y,o:O,w:W},46,172,2);
const tent=['......#......','.....###.....','.....#.#.....','....#...#....','...##...##...','...#..#..#...','..#..###..#..','.##..###..##.','.#...###...#.','#############'];SPR(tent,{'#':W},14,160,2);SPR(tent,{'#':W},78,158,2);SPR(tent,{'#':W},24,214,2);
// people
const man=['...##...','..####..','..#..#..','...##...','.######.','#.####.#','#.####.#','..####..','..#..#..','.##..##.'],man2=['...##...','..####..','..#..#..','...##...','.######.','#.####.#','#.####.#','..####..','...##...','...##...'];
const chest=['yyyyyyyyyy','yoooooooy.'.replace('.','y'),'yyyynnyyyy','yoooooooyy','yyyyyyyyyy'];
const things={gold:chest,mirror:['...yyyy...','..ywwwwy..','.ywwwwwwy.','.ywwowwwy.','.ywwwwwwy.','..ywwwwy..','...yyyy...'],drum:['.wwwwwwww.','yywwwwwwyy','oyyyyyyyyo','oyoyyoyyoo','ooyoyoyyoo','.oooooooo.'],hive:['....yy....','..yyyyyy..','..oooooo..','.yyyyyyyy.','.ooonnooo.','.yyynnyyy.','..oooooo..']};
const carry=['.#.##.#.','.######.','..#..#..','...##...','..####..','..####..','..####..','..####..','..#..#..','.##..##.'];
const sh=(x,y)=>{g.fillStyle=N;g.fillRect(x+1,y+20,16,2)};
const M=(x,y,k,f=0,t=0)=>{sh(x,y);if(things[k]){const q=things[k];SPR(carry,{'#':W},x,y,2,f);SPR(q,{y:Y,o:O,n:N,w:W},x-2,y-q.length*2,2)}else{SPR(t?man2:man,{'#':W},x,y,2,f);const X=f?x-3:x+17;if(k=='s'){g.fillStyle=W;g.fillRect(X,y-6,2,26);g.fillRect(X-1,y-9,4,4)}if(k=='a'){g.fillStyle=W;for(const q of[[0,-1],[2,1],[3,4],[3,7],[3,10],[2,13],[0,15]])g.fillRect(X+(f?-q[0]:q[0]),y+q[1]+2,2,3);g.fillRect(X,y+2,1,16)}if(k=='t'){g.fillStyle=W;g.fillRect(X,y-2,2,16);SPR(['..y..','.yy..','.yyy.','yyoyy','yyoyy','.yoy.'],{y:Y,o:O},X-4,y-14,2)}if(k=='w'){g.fillStyle=W;g.fillRect(X,y-4,2,14);g.fillRect(X-2,y+8,6,2)}}};
// a ring of dots: whoever stands inside gets the power
const ring=(x,y,r)=>{for(let a=0;a<6.283;a+=7/r){g.fillStyle=Y;g.fillRect(Math.round(x+Math.cos(a)*r),Math.round(y+Math.sin(a)*r*.62),2,2)}};ring(402,172,50);ring(338,208,44);
M(346,146,'t');M(306,150,'gold');M(284,186,'gold',0,1);M(394,158,'mirror');M(330,196,'drum');M(360,206,'w');M(304,214,'a',0,1);M(424,176,'s',0,1);M(420,140,'w',0,1);M(372,122,'a');M(262,160,'s',1);M(372,178,'s');
// arrows fly back from the mirror
for(const q of[[446,150],[462,143],[478,136]]){g.fillStyle=W;g.fillRect(q[0],q[1],8,1);g.fillRect(q[0]+8,q[1]-1,2,1);g.fillStyle=O;g.fillRect(q[0]+9,q[1]-2,3,3)}
for(const q of[[366,196],[356,192],[380,204]]){g.fillStyle=Y;g.fillRect(q[0],q[1],1,4)}
// hunters
const wolf=['#.#..........','####.......#.','#o##########.','.###########.','...#########.','...##....##..','...#.#...#.#.','...#.#...#.#.'];const Wf=(x,y,f)=>SPR(wolf,{'#':W,o:O},x,y,2,f);Wf(448,170,0);Wf(442,212,0);
const boss=['..#......#..','..##....##..','..########..','.##########.','.##o####o##.','.##########.','###.####.###','###......###','############','.##########.','.####..####.','.###....###.'];SPR(boss,{'#':W,o:O},470,104,4);
g.fillStyle=W;for(const q of[[-12,0,8,2],[-14,4,8,2]])g.fillRect(440+q[0],150+q[1],q[2],q[3]);
[[532,206],[548,236],[500,262],[420,280],[234,92],[222,112],[262,274],[600,226]].forEach(q=>{g.fillStyle=O;g.fillRect(q[0],q[1],3,2);g.fillRect(q[0]+8,q[1],3,2)});
// what lies there still
{const X=574,Z=122;SPR(things.hive,{y:Y,o:O,n:N},X,Z,2);PT('BEEHIVE',X+10,Z-24,Y,1,'center');PT('STINGS ALL WHO',X+10,Z+20,W,1,'center');PT('COME NEAR HIM',X+10,Z+30,W,1,'center')}
PT('12',452,154,Y,1);PT('30',500,92,O,2);
// bars
const bar=(x,y,w,v,c)=>{g.fillStyle=D;g.fillRect(x,y,w,3);g.fillStyle=c;g.fillRect(x,y,Math.round(w*v),3)};bar(472,158,46,.7,O);bar(422,170,20,.5,W);bar(370,115,20,.8,W);
// interface
g.fillStyle=N;g.fillRect(0,308,640,52);g.fillStyle=W;g.fillRect(0,308,640,1);
[['mirror','MIRROR','ARROWS FLY BACK'],['drum','DRUM','ALL NEAR HIT FASTER'],['gold','GOLD','CALLS THE MONSTERS']].forEach((q,i)=>{const y=314+i*15;SPR(things[q[0]],{y:Y,o:O,n:N,w:W},12,y,1);PT(q[1],28,y,Y);PT(q[2],72,y,W)});
const but=(x,w,a,b,on)=>{g.fillStyle=on?Y:W;g.fillRect(x,316,w,36);g.fillStyle=on?Y:N;g.fillRect(x+1,317,w-2,34);PT(a,x+w/2,322,on?N:W,1,'center');PT(b,x+w/2,338,on?N:D,1,'center')};
but(238,126,'DROP SOMETHING','HANDS TO FIGHT');but(370,126,'GO DEEPER','STRANGER THINGS',1);but(502,126,'GO HOME','YOURS FOR GOOD');
PT('DEPTH 4',12,10,W,2);PT('4 OF 12 CARRY',628,10,Y,2,'right');PT('THE GOLD CALLS THEM',320,24,W,1,'center');for(let i=0;i<9;i++){const x=268+i*12;g.fillStyle=i<6?O:'#2a2536';g.fillRect(x,12,3,3);g.fillRect(x+5,12,3,3)}});
