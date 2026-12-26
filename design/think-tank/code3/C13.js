{const W='#bfe3e0',SEA='#8fcbc9',I='#26323f',cL='#e9f2d6',cT='#c4dc9a',cS='#93b56f',cD='#6d8f58',ST='#e6dccb',S2='#bfae98',S3='#94826f',BL='#3f6fb5',RD='#d4574a',YE='#f2c14e';
g.fillStyle=SEA;g.fillRect(0,0,1920,1080);for(let i=0;i<70;i++){const x=rr(0,1920),y=rr(0,1080),w=rr(20,70);rc(x,y,w,4,2);g.fillStyle='#a6d8d4';g.fill()}
const A=46,B=23,ox=960,oy=130;const pr=(x,y,z=0)=>[ox+(x-y)*A,oy+(x+y)*B-z*34];
const H=[ // height map 20 x 20, 0 = water
'....................','..1111........111...','.111111......12211..','.1112211....1122211.','.1122221....1222221.','.11222211..11122211.','..1122211111111111..','..111111111111111...','...11111111111111...','....111111111111111.','....1111133311111111','...11111133331111111','..111111133331111111','..1122111133311111..','.112222111111111....','.11222211111111.....','.111222111..1111....','..11111......1111...','...111........111...','....................'].map(r=>[...r].map(c=>c=='.'?0:+c));
const h=(x,y)=>(H[y]||[])[x]||0;const top=(x,y,z,c)=>{pg(pr(x,y,z),pr(x+1,y,z),pr(x+1,y+1,z),pr(x,y+1,z));F(c)};
const road=new Set();const add=(l)=>l.forEach(q=>road.add(q+''));for(let x=11;x<20;x++)add([[x,9]]);for(let y=1;y<10;y++)add([[15,y]]);for(let x=1;x<9;x++)add([[x,7]]);for(let y=12;y<19;y++)add([[14,y]]);add([[8,8],[8,9]]);
const boxI=(x,y,z,w,d,hh,a,b,c,ink=1)=>{const f=[pr(x,y+d,z),pr(x+w,y+d,z),pr(x+w,y+d,z+hh),pr(x,y+d,z+hh)],r=[pr(x+w,y+d,z),pr(x+w,y,z),pr(x+w,y,z+hh),pr(x+w,y+d,z+hh)],t=[pr(x,y,z+hh),pr(x+w,y,z+hh),pr(x+w,y+d,z+hh),pr(x,y+d,z+hh)];for(const q of[[f,b],[r,c],[t,a]]){pg(...q[0]);F(q[1]);if(ink)K(I,2.5)}};
const items={};const put=(x,y,f)=>{(items[(x|0)+','+(y|0)]??=[]).push([x+y,f])};
// a soldier is four shapes: legs, body, head, weapon
const man=(x,y,o={})=>put(x,y,()=>{let z=h(x|0,y|0);const c=o.c||BL;let [X,Y]=pr(x,y,z);g.beginPath();g.ellipse(X,Y+2,17,8,0,0,7);F('#26323f33');
 if(o.p){boxI(x-.36,y-.36,z,.72,.72,1.15,ST,S2,S3);const[a,b]=pr(x,y,z+1.15);X=a;Y=b+1;for(let i=0;i<3;i++){const e=pr(x+.36,y+.36,z);ci(e[0]-24+i*9,e[1]-26+i*4.5,4);F(i<(o.ch||0)?YE:'#7c6c58');K(I,2)}for(const q of[[-.36,-.36],[.2,-.36],[-.36,.2],[.2,.2]])boxI(x+q[0],y+q[1],z+1.15,.16,.16,.2,ST,S2,S3)}
 at(X,Y,[(o.f?-1:1)*(o.s||1),o.s||1],()=>{if(o.k=='shield'){}pg([-11,0],[-9,-26],[9,-26],[11,0]);F(c);K(I,3);ci(0,-34,9.5);F(o.c?'#f6e3d0':'#f6dcc0');K(I,3);g.beginPath();g.arc(0,-36,10,Math.PI,0);g.closePath();F(o.c?I:c);K(I,3);
 if(o.k=='bow'){g.beginPath();g.arc(8,-18,15,-1.2,1.2);K(I,4)}if(o.k=='spear'){ln([13,4],[13,-52]);K(I,4);pg([8,-50],[13,-64],[18,-50]);F('#fff');K(I,2.5)}if(o.k=='shield'){rc(4,-27,18,26,5);F(YE);K(I,3)}if(o.k=='mortar'){pg([4,-8],[20,-32],[31,-25],[16,0]);F('#6b7686');K(I,3)}if(o.k=='claw'){ln([10,-14],[22,-24]);K(I,5);ln([10,-14],[22,-10]);K(I,4)}});if(o.hp!=null){const yy=Y-62;rc(X-18,yy,36,7,3);F(I);rc(X-16,yy+2,32*o.hp,3,1);F(o.c?RD:'#6fc26a')}});
const tree=(x,y)=>put(x,y,()=>{const[X,Y]=pr(x,y,h(x|0,y|0));g.beginPath();g.ellipse(X,Y+2,20,9,0,0,7);F('#26323f33');rc(X-4,Y-14,8,16,2);F('#8a6a4a');K(I,2.5);for(const k of[0,1]){pg([X-24+k*6,Y-10-k*20],[X,Y-48-k*18],[X+24-k*6,Y-10-k*20]);F('#4f8f6a');K(I,2.5);pg([X,Y-48-k*18],[X+24-k*6,Y-10-k*20],[X,Y-10-k*20]);F('#3d7558')}K(I,0.1)});
// home
put(10.5,11.4,()=>{boxI(9.5,10.4,3,2.0,1.8,1.5,ST,'#f2e8d6','#d4c5ad');const z=4.5,a=pr(9.35,10.25,z),b=pr(11.65,10.25,z),c=pr(11.65,12.35,z),d=pr(9.35,12.35,z),e=pr(9.35,11.3,z+1.7),f=pr(11.65,11.3,z+1.7);pg(e,f,c,d);F(BL);K(I,3);pg(f,b,c);F('#2f5488');K(I,3);const q=pr(10.5,11.3,6.2);ln([q[0],q[1]],[q[0],q[1]-62]);K(I,4);pg([q[0]+2,q[1]-62],[q[0]+48,q[1]-50],[q[0]+2,q[1]-36]);F(YE);K(I,3);const w=pr(10.3,12.2,3);rc(w[0]-11,w[1]-34,22,34,[11,11,0,0]);F(I)});
const nest=(x,y)=>put(x,y,()=>{const[X,Y]=pr(x,y,h(x|0,y|0));g.beginPath();g.ellipse(X,Y+4,54,22,0,0,7);F('#26323f33');pg([X-50,Y+4],[X-34,Y-34],[X-10,Y-52],[X+16,Y-48],[X+38,Y-26],[X+50,Y+6]);F('#7a5a72');K(I,3.5);for(const s of[[-30,-32,-44,-72],[0,-52,-4,-92],[28,-36,44,-72]]){pg([X+s[0]-9,Y+s[1]+4],[X+s[2],Y+s[3]],[X+s[0]+9,Y+s[1]+4]);F('#5d4258');K(I,3)}g.beginPath();g.ellipse(X,Y-12,16,14,0,0,7);F(RD);K(I,3);rc(X-34,Y-112,68,10,4);F(I);rc(X-31,Y-109,62*.35,4,2);F(RD)});nest(15.5,2.0);
const done=(x,y)=>put(x,y,()=>{const[X,Y]=pr(x,y,h(x|0,y|0));for(const s of[[-22,4,-30,-14],[-4,6,2,-18],[18,4,30,-10]]){pg([X+s[0]-9,Y+s[1]],[X+s[2],Y+s[3]],[X+s[0]+9,Y+s[1]]);F('#8c8a86');K(I,3)}});done(2,7.5);
// planted at home
man(12.6,8.0,{p:1,k:'bow'});man(13.7,8.0,{p:1,k:'bow'});man(13.5,10.6,{p:1,k:'bow',hp:.8});man(12.5,10.6,{p:1,k:'mortar'});man(14.4,9.5,{p:1,k:'shield',hp:.45,ch:3});
man(13.0,13.6,{p:1,k:'spear',ch:1});man(15.6,13.4,{p:1,k:'bow'});
// marching to the nest
man(15.2,5.6,{k:'shield'});man(15.8,5.3,{k:'spear'});man(14.6,5.0,{k:'spear'});man(15.5,4.5,{k:'shield',hp:.6});man(14.5,4.1,{k:'bow'});man(16.4,4.3,{k:'bow'});man(16.0,3.6,{k:'spear'});
// enemies
const en={c:RD,k:'claw',f:1};for(const q of[[15.4,9.4,.4],[16.1,9.6,.7],[16.7,9.25,1],[17.3,9.7,1],[18.0,9.3,1],[18.6,9.7,1],[19.2,9.4,1]])man(q[0],q[1],{...en,hp:q[2]<1?q[2]:null});for(const q of[[14.8,3.1,.5],[15.3,3.0,.8]])man(q[0],q[1],{...en,hp:q[2]});for(const q of[[14.4,17.4],[14.6,16.6],[14.4,15.8]])man(q[0],q[1],{...en});
for(const t of[[2.5,2.5],[3.4,1.6],[1.5,3.6],[6.5,4.4],[2.4,5.4],[17.3,5.4],[13.3,2.6],[18.2,4.4],[5.5,8.4],[4.5,9.5],[6.4,9.6],[3.6,11.6],[5.4,12.4],[2.6,14.5],[6.6,14.4],[2.6,16.5],[4.5,17.4],[8.5,14.6],[16.5,11.5],[18.4,11.6],[17.5,12.5],[10.5,7.4],[9.4,6.5],[12.5,6.6],[11.4,15.5],[4.4,4.4]])tree(...t);
// draw the island back to front, with a thick edge towards the water
for(let s=0;s<40;s++)for(let x=0;x<20;x++){const y=s-x;if(y<0||y>19)continue;const z=h(x,y);if(!z)continue;const zf=h(x,y+1),zr=h(x+1,y);const lo=v=>v?v:-.55;
 if(zf<z){pg(pr(x,y+1,z),pr(x+1,y+1,z),pr(x+1,y+1,lo(zf)),pr(x,y+1,lo(zf)));F(zf?cS:'#a88f6c')}if(zr<z){pg(pr(x+1,y,z),pr(x+1,y+1,z),pr(x+1,y+1,lo(zr)),pr(x+1,y,lo(zr)));F(zr?cD:'#86704f')}
 const rd=road.has(x+','+y);top(x,y,z,rd?'#eadfbd':z==3?'#d9d2bf':(x+y)%2?cT:z==2?'#cfe4a6':'#bdd792');}
// only the selected soldier shows his reach, and the group how far it can walk before the wave
{const p=pr(15.6,13.4,1);g.beginPath();g.ellipse(p[0],p[1],250,125,0,0,7);g.fillStyle='#ffffff3a';g.fill();K('#ffffff',5);
const w=[[15.4,5.6],[15.4,7.6],[15.2,9.0],[13.9,9.6]].map(q=>pr(q[0],q[1],h(q[0]|0,q[1]|0)));g.setLineDash([14,12]);ln(...w);K(YE,7);g.setLineDash([]);const e=w.at(-1);ci(e[0],e[1],13);F(YE);K(I,3)}
Object.values(items).flat().sort((a,b)=>a[0]-b[0]).forEach(i=>i[1]());
// arrows
for(const[a,b]of[[[12.6,8,2.8],[15.4,9.4,1.5]],[[13.7,8,2.8],[16.7,9.25,1.5]],[[13.5,10.6,2.8],[16.1,9.6,1.6]]]){const p=pr(...a),q=pr(...b),t=.62,x=p[0]+(q[0]-p[0])*t,y=p[1]+(q[1]-p[1])*t-14,an=Math.atan2(q[1]-p[1]+18,q[0]-p[0]);at(x,y,1,()=>{ln([-26,0],[6,0]);K(I,4);pg([4,-6],[16,0],[4,6]);F(I)},an)}
// signs where waves come from
const pan=(x,y,w,hh,c='#fff')=>{rc(x,y,w,hh,8);F(c);K(I,4)};const sign=(p,t,c)=>{pan(p[0],p[1],t.length*12+34,46,c);T(t,p[0]+17,p[1]+24,c=='#fff'||c==YE?I:'#fff',23)};
sign([1510,640],'Wave 6 now',RD);sign([842,962],'Wave 6 now',RD);sign([1290,292],'Kill it: this road closes','#fff');sign([388,392],'Closed',cS);
pan(24,22,330,64);T('Wave 6 / 12',46,55,I,28);T('Gold 85',228,55,I,24);
pan(1500,22,396,64);T('Wave 7 in',1522,55,I,24);T('0:18',1872,55,RD,32,'right',900);
sign([1216,420],'Home in 14 s',YE);sign([1030,820],'Reach','#fff');const bt=(x,k,a,b,c)=>{pan(x,940,300,112,c);rc(x+18,962,58,58,8);F(I);T(k,x+47,992,'#fff',30,'center',900);T(a,x+94,978,I,28,'left',900);T(b,x+94,1014,'#5a6672',19,'left',600)};
bt(1270,'D','Dig in','3 x range, no walking',YE);bt(1590,'F','Get up','3 blocks = shockwave','#fff');
}
