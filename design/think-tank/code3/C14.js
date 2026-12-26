const BG='#f6b8a0',B2='#f0a78d',I='#3a2436',WH='#fffaf0';const KD={bow:'#5aa9e6',bomb:'#4a4a5e',shield:'#f2b632',wolf:'#a78bda',heal:'#7ccf8a',ghost:'#e8f1f6'};
g.fillStyle=BG;g.fillRect(0,0,1920,1080);for(let i=0;i<70;i++){ci(rr(0,1920),rr(0,1080),rr(4,12));g.fillStyle=B2;g.fill()}
// river with a ford
{const r=(w,c)=>{g.beginPath();g.moveTo(980,-40);g.bezierCurveTo(1120,260,860,520,1000,760);g.bezierCurveTo(1060,900,960,1000,1010,1130);K(c,w)};r(188,WH);r(160,'#79cfe0');for(let i=0;i<16;i++){const y=30+i*70,x=1000+Math.sin(y/170)*36+rr(-46,40);ln([x-16,y],[x-6,y-6],[x+6,y],[x+16,y-6]);K('#b7e8ef',5)}for(const q of[[870,505],[925,540],[985,500],[1035,545],[925,470],[985,585]]){g.beginPath();g.ellipse(q[0],q[1],34,24,0,0,7);F('#d9c8c0');K(WH,8);g.beginPath();g.ellipse(q[0],q[1],34,24,0,0,7);F('#d9c8c0')}}
const eye=(x,y,s=1,ang=0)=>{ci(x,y,8*s);F(WH);ci(x+2*s,y+1,4.4*s);F(I);if(ang){ln([x-9*s,y-(ang>0?13:7)*s],[x+9*s,y-(ang>0?7:13)*s]);K(I,4*s)}};
// one creature: left half one parent, right half the other, each kind gives a shape on top and a tool
function body(a,b,z){const half=(k,s)=>{g.save();g.beginPath();g.rect(s<0?-90:0,-140,90,200);g.clip();
  if(k=='wolf'){pg([s*10,-70],[s*36,-100],[s*42,-52]);F(KD.wolf);}if(k=='bow'){pg([-46,-56],[0,-104],[46,-56]);F('#3f86bf')}if(k=='bomb'){rc(-9,-92,18,22,4);F('#2f2f40')}if(k=='shield'){rc(-46,-78,92,24,8);F('#c98f1f')}if(k=='heal'){g.beginPath();g.ellipse(s*14,-82,11,20,s*.5,0,7);F('#4fa864')}
  g.beginPath();if(k=='ghost'){g.moveTo(-44,0);g.bezierCurveTo(-52,-96,52,-96,44,0);for(let i=0;i<4;i++)g.lineTo(44-i*22-11,i%2?2:-13),g.lineTo(44-i*22-22,0);g.closePath()}else{g.roundRect(-44,-70,88,70,[42,42,26,26])}F(KD[k]);if(k=='bomb'){g.beginPath();g.ellipse(s*24,-50,8,13,s*.6,0,7);F('#6d6d86')}if(k=='shield'){rc(-46,-30,92,9,0);F('#c98f1f')}g.restore()};half(a,-1);half(b,1)}
function cr(x,y,a,b,s=1,o={}){at(x,y,s,()=>{g.beginPath();g.ellipse(0,4,50,13,0,0,7);F('#3a243626');
 // white rim: draw the same thing fat first
 const tool=()=>{if([a,b].includes('bow')&&!o.nt){g.beginPath();g.arc(38,-32,30,-1.15,1.15);K('#8a5538',8);ln([50,-59],[50,-5]);K(I,3);if([a,b].includes('bomb')){ln([30,-32],[70,-32]);K(I,5);ci(78,-32,11);F('#2f2f40');ci(86,-43,5);F('#ffb52b')}}if([a,b].includes('shield')&&!o.nt){rc(28,-58,34,52,[6,6,17,17]);F('#fff0c4');K('#c98f1f',6)}if([a,b].includes('bomb')&&a==b){ln([0,-90],[12,-106]);K(I,5);ci(14,-108,7);F('#ffb52b')}if([a,b].includes('heal')){rc(-34,-34,8,24,2);F(WH);rc(-42,-26,24,8,2);F(WH)}};
 const t=document.createElement('canvas');t.width=t.height=360;const m=g;g=t.getContext('2d');g.translate(180,220);g.scale(1.4,1.4);body(a,b);tool();g=m;
 for(let i=0;i<16;i++){const an=i*Math.PI/8;g.drawImage(white(t),-180/1.4+Math.cos(an)*7,-220/1.4+Math.sin(an)*7,360/1.4,360/1.4)}g.drawImage(t,-180/1.4,-220/1.4,360/1.4,360/1.4);
 if(o.sil)return;eye(-13,-42,1,o.ang||0);eye(13,-42,1,-(o.ang||0));if(o.sick){ln([-9,-20],[0,-24],[9,-20]);K(I,4)}else{g.beginPath();g.arc(0,-26,9,.2,2.9);K(I,4)}});
 if(o.hp!=null){const w=92*s;rc(x-w/2,y+14*s,w,13,6);F(WH);rc(x-w/2+3,y+14*s+3,(w-6)*o.hp,7,3);F(o.hp<.3?'#e2504a':'#5fbf6d')}}
const wc=new Map();function white(t){const k=t;if(wc.has(k))return wc.get(k);const u=document.createElement('canvas');u.width=t.width;u.height=t.height;const q=u.getContext('2d');q.drawImage(t,0,0);q.globalCompositeOperation='source-in';q.fillStyle=WH;q.fillRect(0,0,999,999);wc.set(k,u);return u}
function foe(x,y,s=1,hp){at(x,y,s,()=>{g.beginPath();g.ellipse(0,4,52,13,0,0,7);F('#3a243626');const sh=()=>{g.beginPath();g.moveTo(-46,0);for(let i=0;i<=8;i++){const a=Math.PI+i*Math.PI/8,r=i%2?44:62;g.lineTo(Math.cos(a)*r,-26+Math.sin(a)*r)}g.lineTo(46,0);g.closePath()};sh();K(WH,16);sh();F('#d3474f');eye(-20,-34,1.05,1);eye(8,-34,1.05,-1);pg([-24,-16],[12,-16],[6,-6],[-1,-14],[-8,-5],[-14,-14],[-19,-6]);F(WH)});if(hp!=null){const w=88*s;rc(x-w/2,y+14*s,w,13,6);F(WH);rc(x-w/2+3,y+14*s+3,(w-6)*hp,7,3);F('#e2504a')}}
const bush=(x,y,s=1)=>at(x,y,s,()=>{const c=(e)=>{for(const q of[[-28,-18,26],[24,-16,24],[0,-38,32]]){ci(q[0],q[1],q[2]+e);g.fill()}};g.fillStyle=WH;c(7);g.fillStyle='#e07f6b';c(0);ci(-8,-48,8);g.fillStyle='#ee9b86';g.fill()});
for(const b of[[420,170,1],[760,130,1.1],[500,760,1],[700,850,1.1],[1210,150,1.1],[1560,170,1.2],[1330,900,1.1],[1500,830,1],[60,760,.9],[300,860,1.1]])bush(...b);
// camp
at(190,330,1,()=>{const sh=()=>pg([-130,60],[0,-130],[130,60]);sh();K(WH,22);sh();F('#5aa9e6');pg([-34,60],[0,-20],[34,60]);F(I);pg([0,-130],[-130,60],[-84,60]);F('#3f86bf');ln([0,-130],[0,-178]);K(WH,14);ln([0,-130],[0,-178]);K(I,6);pg([2,-178],[52,-162],[2,-146]);F(KD.shield)});
[['bow',90],['wolf',190],['bomb',290]].forEach(k=>cr(k[1],520,k[0],k[0],.72,{nt:1}));for(let i=0;i<3;i++){rc(52+i*100,536,76,12,6);F(WH);rc(54+i*100,538,[60,26,44][i],8,4);F('#5fbf6d')}
// the field
cr(500,650,'wolf','shield',1.05,{hp:.9});cr(1120,420,'shield','shield',1.05,{hp:.5});cr(1150,640,'shield','heal',1.05,{hp:.75});cr(400,340,'heal','heal',.9,{hp:1});
foe(1330,440,1.1,.6);foe(1380,600,1,.9);foe(1480,480,1.35,.85);foe(1330,730,.95,1);foe(1560,650,1,1);foe(1490,350,.95,1);foe(1625,540,1,1);
// the merge: two hurt basics walk to the point where you let go, the result stands there as a preview
{const mx=770,my=470;for(const q of[[600,400],[770,650]]){g.setLineDash([4,16]);ln(q,[mx+(q[0]-mx)*.42,my+(q[1]-my)*.42]);K(I,7);g.setLineDash([])}
g.beginPath();g.ellipse(mx,my+4,104,34,0,0,7);F('#fffaf088');g.setLineDash([16,12]);K(WH,8);g.setLineDash([]);
cr(570,400,'bow','bow',1.0,{hp:.18,sick:1,nt:1});cr(770,680,'bomb','bomb',1.0,{hp:.35});
g.globalAlpha=.72;cr(mx,my,'bow','bomb',1.25);g.globalAlpha=1;
rc(mx-66,my+22,132,18,9);F(WH);g.save();rc(mx-62,my+26,124,10,5);g.clip();g.fillStyle='#5fbf6d';g.fillRect(mx-62,my+26,124,10);for(let i=-2;i<14;i++){ln([mx-62+i*12,my+40],[mx-50+i*12,my+20]);K('#bfe8c5',4)}g.restore();
at(mx+34,my-26,1.35,()=>{pg([0,0],[0,40],[10,31],[18,48],[26,44],[18,28],[31,27]);F(WH);K(I,4)});
rc(mx-118,my-196,236,46,23);F(I);T('New! Let go',mx,my-172,WH,24,'center')}
cr(1210,790,'bomb','wolf',1.1,{hp:.7});at(1330,650,1,()=>{for(const q of [[64,'#ffb52b'],[40,'#fff0b0']]){g.beginPath();for(let i=0;i<18;i++){const a=i*Math.PI/9,r=i%2?q[0]:q[0]*.62;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();if(q[0]>50)K(WH,12);F(q[1])}});
T('62',1392,560,I,0);const num=(s,x,y,z)=>{g.font=`900 ${z}px "Inter Display"`;g.textAlign='center';g.lineWidth=11;g.lineJoin='round';g.strokeStyle=WH;g.strokeText(s,x,y);g.fillStyle='#d3474f';g.fillText(s,x,y)};num('62',1400,570,42);num('62',1300,770-20,36);
// the book
rc(1700,0,220,1080);F(WH);T('Found',1810,42,I,30,'center',900);T('9 of 21',1810,78,'#8a7482',22,'center',700);const L=['bow','bomb','shield','wolf','heal','ghost'];const pairs=[];for(let i=0;i<6;i++)for(let j=i;j<6;j++)pairs.push([L[i],L[j]]);const kn=new Set([0,6,8,9,11,13,14,15,18]);
pairs.forEach((p,i)=>{const x=1738+(i%3)*72,y=172+((i/3)|0)*128;rc(x-32,y-78,64,104,14);F(kn.has(i)?'#fbe3d8':'#efe6df');if(i==1){K('#ffb52b',6)}if(kn.has(i))cr(x,y+2,p[0],p[1],.5,{nt:1});else{T('?',x,y-26,'#c3b2ba',38,'center',900)}});
rc(24,22,330,66,33);F(WH);T('Boss in 1:40',56,56,I,28);rc(24,952,690,104,26);F(WH);T('Archer + Bomb: arrows that explode',56,988,I,27,'left',900);T('Full health again. A merged one can never merge again.',56,1024,'#8a7482',21,'left',600);
