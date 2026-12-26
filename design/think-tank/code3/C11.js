px(480,270,()=>{const C={g:'#5a8f4a',G:'#4a7a42',d:'#c8a06a',k:'#1d1b2a',w:'#f3ead3',b:'#4a7fd4',r:'#d0453f',y:'#f0b73e',s:'#8b8fa3',n:'#7a4f35',v:'#8a4fb0',B:'#2f5597',R:'#8f2c33',e:'#e9b98a'};
const q=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};q(C.g,0,0,480,270);for(let i=0;i<500;i++){const x=rr(0,480),y=rr(0,150);q(R()>.5?C.G:'#69a052',x,y,2,1);if(R()>.7)q(R()>.5?C.G:'#69a052',x+1,y-1,1,1)}
for(let i=0;i<420;i++){const t=R(),x=t*480,y=92+Math.sin(x/60)*10+rr(-7,7);q(C.d,x,y,rr(3,9),rr(1,3))}for(let x=0;x<480;x++)q(C.d,x,87+Math.sin(x/60)*10,1,11);
const P={k:C.k,b:C.b,r:C.r,e:C.e,s:C.s,w:C.w,n:C.n,y:C.y,B:C.B,R:C.R,v:C.v};
const ax=['..bbb.....','.bbbbb..s.','.beeeb.ss.','..eee..ns.','.bbbbb.n..','ebbbbbenn.','.bbbbb.n..','..nnn.....','..n.n.....','.kk.kk....'],sp=['..sss...s.','.sssss..n.','.seees..n.','..eee...n.','wwbbbb..n.','wywbbben..','wwbbb...n.','.nnnn...n.','..n.n.....','.kk.kk....'],bo=['..bbb.....','.bbbbb.n..','.beeeb..n.','..eee..wn.','.bbbbbwen.','ebbbbbewn.','.bbbbb..n.','..nnn..n..','..n.n.....','.kk.kk....'],
wo=['........s.s.','s.......sss.','ss.sssssskss','.ssssssssss.','.sssssssss..','..ss...ss...','..s.s..s.s..','..k.k..k.k..'];
const red=r=>r.map(x=>x.replace(/b/g,'r'));const sh=(x,y,w)=>q('#3d6a38',x,y,w,2);const U=(k,x,y,f=0,t=0)=>{sh(x+1,y+9,7);SPR(t?red(k):k,P,x,y,1,f)};
// halls
const hall=(x,y,c,c2,burn)=>{q('#3d6a38',x-3,y+38,58,4);q(C.w,x+3,y+19,44,21);for(const i of[3,16,31,45])q(C.n,x+i,y+19,2,21);q(C.n,x+3,y+19,44,2);for(let r=0;r<20;r++){const w=52-r*1.1;q(r%4==3?c2:c,x+25-w/2,y+19-r,w,1);}for(let i=0;i<7;i++)q(c2,x+9+i*5,y+5+(i%3)*4,3,1);q(C.k,x+20,y+27,11,13);q(C.n,x+18,y+25,15,2);if(burn){for(const f of[[8,2],[30,-3],[42,8]]){SPR(['...r...','..rr...','..ryr..','.ryyrr.','.ryyyr.','rryyyrr','.ryyyr.'],P,x+f[0]-3,y+f[1]-6);for(let k=0;k<5;k++)q('#55505f',x+f[0]+k*2+rr(-1,2),y+f[1]-12-k*5,3+k*.5,3)}}else{q(C.n,x+48,y-14,1,20);q(c,x+49,y-14,10,7)}};
hall(18,38,C.b,C.B);hall(408,40,C.r,C.R,1);
const hut=(x,y,c,c2,ic)=>{q('#3d6a38',x-1,y+22,28,3);q(C.w,x+2,y+11,22,12);q(C.n,x+2,y+11,1,12);q(C.n,x+23,y+11,1,12);for(let r=0;r<11;r++)q(r%4==3?c2:c,x+13-(28-r)/2,y+11-r,28-r,1);q(C.k,x+10,y+16,6,7)};hut(92,34,C.b,C.B);hut(26,112,C.b,C.B);hut(84,118,C.b,C.B);hut(372,28,C.s,'#6c7085');hut(424,112,C.s,'#6c7085');
const tr=['....G....','...GgG...','..GggGG..','...GgG...','..GggGG..','.GgggGGG.','..GggGG..','.GgggGGG.','GgggGGGGG','....n....','....n....'];const TR=(x,y)=>{sh(x+1,y+10,8);SPR(tr,{G:'#2c5a3c',g:'#3d7549',n:C.n},x,y)};for(const t of[[150,20],[162,26],[154,34],[230,18],[242,24],[300,14],[312,22],[304,30],[190,14],[340,10],[136,130],[148,136],[330,128],[342,134],[352,126],[452,20],[462,28],[388,132],[210,128],[222,134],[4,20],[4,130],[140,58],[266,34]])TR(...t);
const gold=(x,y)=>SPR(['...yy...','..yyyw..','.sswyys.','sssssyss','ssssssss'],P,x,y);gold(120,72);gold(128,76);gold(122,80);
// workers and winners
for(const w of[[104,70],[112,82],[90,66],[60,100]])U(['..nnn.....','.nnnnn....','.neeen....','..eee.....','.wwwww....','ewwwwwe...','.wwwww....','..nnn.....','..n.n.....','.kk.kk....'],...w);
const cheer=(k,x,y)=>U(k,x,y);[[ax,300,70],[ax,318,84],[sp,336,72],[sp,352,88],[bo,284,82],[bo,292,98],[ax,326,104],[sp,310,54],[bo,270,64],[ax,346,56],[sp,366,72],[bo,276,108],[sp,300,112],[ax,366,104]].forEach(u=>cheer(...u));
const dead=(x,y,c)=>{q(c,x,y,7,4);q(C.e,x+7,y,3,3);q(C.k,x-2,y+1,2,2)};dead(388,92,C.r);dead(382,112,C.r);dead(334,96,C.r);dead(400,102,C.r);dead(356,120,C.r);dead(312,102,C.b);
// top
const pan=(x,y,w,h,b=C.w)=>{q(C.k,x,y,w,h);q(b,x+1,y+1,w-2,h-2);q(C.k,x+2,y+2,w-4,h-4)};
q(C.k,0,0,480,13);PT('BATTLE 5 OF 8',6,3,C.w);PT('YOU WON',240,3,C.y,1,'center');PT('SOLDIERS 14   GOLD 230',474,3,C.w,1,'right');
// bottom half: the choice
q(C.k,0,150,480,120);q(C.w,0,150,480,1);PT('TAKE ONE. THE NEXT ENEMY GETS THE REST.',240,157,C.y,1,'center');
PT('YOURS',10,172,'#7fb0ff');PT('NEXT ENEMY',470,172,'#ff8078',1,'right');
const cell=(x,y,c)=>{q(c,x,y,24,24);q('#2a2739',x+1,y+1,22,22)};
const icon={ax:()=>SPR(ax,P,7,6),sp:()=>SPR(sp,P,6,6),bo:()=>SPR(bo,P,7,6),wo:()=>SPR(wo.map(r=>r),P,6,8),drum:()=>SPR(['.wwwwwwww.','wwwwwwwwww','rwwwwwwwwr','rryrryrryr','rrryrryrrr','rryrryrryr','.rrrrrrrr.','..n....n..'],P,7,8),heal:()=>SPR(['..www.....','.wwwww..y.','.weeew.yyy','..eee...y.','.wwwww..n.','ewwrwwe.n.','.wrrrw..n.','.wwrww..n.','.wwwww....','.kk.kk....'],P,7,6),cat:()=>SPR(['.........ss.','........nss.','.......nn...','..n...nn....','.nnn.nn.....','nnnnnnnnnnn.','.kkk...kkk..','.ksk...ksk..','.kkk...kkk..'],P,6,8),stk:()=>SPR(['.n..n..n..n','.nn.nn.nn.n','..nn.nn.nnn','n..nn.nn.nn','nnnnnnnnnnn','..n..n..n..'],P,6,10)};
const ic=(k,x,y,z=1)=>{g.save();g.translate(x,y);g.scale(z,z);icon[k]();g.restore()};
['ax','sp','bo','heal'].forEach((k,i)=>{const x=10+(i%3)*27,y=183+((i/3)|0)*27;cell(x,y,C.b);ic(k,x,y)});
['sp','bo','stk'].forEach((k,i)=>{const x=392+(i%3)*27,y=183;cell(x,y,C.r);if(k=='stk')ic(k,x,y);else SPR(red(k=='sp'?sp:bo),P,x+6,y+6)});[0,1].forEach(i=>{const x=392+i*27,y=210;q(C.y,x,y,24,24);q('#3a2a2c',x+1,y+1,22,22);PT('+',x+10,y+9,C.y)});
[['wo','WOLVES','FAST HUNTERS','IN PACKS',1],['cat','CATAPULT','BREAKS HALLS','FROM FAR AWAY'],['drum','WAR DRUM','EVERYONE NEAR','NEVER TIRES']].forEach((k,i)=>{const x=105+i*94,y=172;q(k[4]?C.y:C.s,x,y,88,72);q('#2a2739',x+(k[4]?2:1),y+(k[4]?2:1),88-(k[4]?4:2),72-(k[4]?4:2));ic(k[0],x+20,y-2,2);PT(k[1],x+44,y+42,k[4]?C.y:C.w,1,'center');PT(k[2],x+44,y+53,'#a9adc4',1,'center');PT(k[3],x+44,y+62,'#a9adc4',1,'center')});
// where each goes
q(C.b,105,247,88,9);PT('YOU TAKE IT',149,248,C.w,1,'center');q(C.r,199,247,182,9);PT('THE NEXT ENEMY GETS THEM',290,248,C.w,1,'center');q(C.b,93,251,12,1);q(C.b,93,238,1,13);q(C.b,91,240,5,1);q(C.b,92,239,3,1);q(C.r,381,251,23,1);q(C.r,404,238,1,14);q(C.r,402,240,5,1);q(C.r,403,239,3,1);
PT('WOLVES + BOWS: THE PACK HOLDS THEM, THE BOWS SHOOT',240,260,'#a9adc4',1,'center')});
