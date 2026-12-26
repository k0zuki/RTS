
//img: ../art/G5/king-field.png
// HIS MAJESTY HAS FLEAS: the king is the map, painted by ChatGPT. Everything small is drawn here
const K='#160F20',IV='#FFFADE',RE='#E94439',GO='#F0CB54',OR='#FF9D29',CY='#7CF4EF';seed(4);g.lineCap='round';g.lineJoin='round';
g.drawImage(IMG,0,0,1920,1280);
// the sash is torn off: cut it out of the painting, show the shirt below, let it fall
const SA=[[428,613],[900,606],[1455,612],[1578,717],[1250,730],[950,732],[620,724],[335,712]];
{let t=document.createElement('canvas');t.width=1920;t.height=1280;let k=t.getContext('2d');k.save();k.clip(P(SA));k.drawImage(IMG,0,0,1920,1280);k.restore();
 g.save();g.clip(P(SA));let q=g.createLinearGradient(0,600,0,735);q.addColorStop(0,'#8E8067');q.addColorStop(.25,'#CDBE9C');q.addColorStop(1,'#A89877');g.fillStyle=q;g.fillRect(300,590,1300,160);
 for(let i=0;i<420;i++){let x=rr(330,1580),y=rr(605,730);g.globalAlpha=.16;stroke(P([[x,y],[x+rr(-16,16),y+rr(14,44)]],false),i%2?'#5E5138':'#F4E9CC',rr(1.5,5))}g.globalAlpha=1;
 for(let i=0;i<9;i++){let x=420+i*130+rr(-20,20);let f=new Path2D();f.moveTo(x,604);f.quadraticCurveTo(x+rr(-30,30),670,x+rr(-26,26),740);g.globalAlpha=.35;stroke(f,'#4C4029',9);g.globalAlpha=1}
 let sh=g.createLinearGradient(0,604,0,632);sh.addColorStop(0,'rgba(10,6,14,.75)');sh.addColorStop(1,'rgba(10,6,14,0)');g.fillStyle=sh;g.fillRect(300,600,1300,36);g.restore();
 g.save();g.translate(1500,668);g.rotate(-.135);g.translate(-1500,-668);
 g.save();g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=34;g.shadowOffsetY=26;g.drawImage(t,0,0);g.restore();
 // loose threads on its upper edge
 for(let i=0;i<34;i++){let x=440+i*31,l=rr(8,26),p=new Path2D();p.moveTo(x,612);p.quadraticCurveTo(x+rr(-12,12),612-l,x+rr(-20,20),612-l*.8);stroke(p,'#2F7D74',2.5)}
 g.restore()}
// next panel to go: the right half of the waistcoat
{let p=P([[948,352],[1080,390],[1180,330],[1452,608],[930,608],[930,420]]);g.save();g.clip(p);g.fillStyle='rgba(255,157,41,.10)';g.fillRect(900,300,600,330);g.restore();g.setLineDash([22,14]);stroke(p,OR,5);g.setLineDash([])}
// people
function flea(x,y,s=1,d=1,job,sel){T(x,y,0,s*1.18,()=>{g.scale(d,1);if(sel){stroke(ell(0,15,27,8),CY,4)}
 let legs=[[[-7,6],[-18,0],[-22,15]],[[-1,7],[-6,13],[-9,16]],[[6,6],[9,12],[8,16]]];legs.forEach(l=>stroke(P(l,false),K,6.5));legs.forEach(l=>stroke(P(l,false),IV,3));
 let b=new Path2D();b.moveTo(13,-6);b.bezierCurveTo(6,-20,-16,-18,-20,-2);b.bezierCurveTo(-21,9,-4,12,8,7);b.closePath();stroke(b,K,6);fill(b,IV);
 for(let i=0;i<3;i++){let q=new Path2D();q.moveTo(-13+i*7,-13+i);q.quadraticCurveTo(-9+i*7,-2,-13+i*7,8);stroke(q,'#B9A98A',2)}
 stroke(circ(13,-5,7.5),K,5);fill(circ(13,-5,7.5),IV);fill(circ(16,-6,2.2),K);stroke(P([[17,-11],[27,-18]],false),IV,2);
 if(job=='hat'||job=='pin'){fill(P([[2,-11],[25,-13],[18,-21],[8,-22]]),K);stroke(P([[2,-11],[25,-13]],false),GO,2.5)}
 if(job=='pin'){stroke(P([[4,6],[40,-14]],false),K,5);stroke(P([[4,6],[40,-14]],false),'#DDE3EA',2.6);fill(circ(4,6,4),RE)}
 if(job=='cut'){fill(P([[-14,-9],[8,-10],[6,0],[-12,1]]),'#68418E');stroke(P([[12,2],[38,-8]],false),K,6);stroke(P([[12,2],[38,8]],false),K,6);stroke(P([[12,2],[38,-8]],false),'#C6CBD3',3);stroke(P([[12,2],[38,8]],false),'#C6CBD3',3)}
 if(job=='egg'){let e=ell(-2,-25,12,8);stroke(e,K,5);fill(e,'#F3E3B8');stroke(P([[-10,-27],[6,-23]],false),'#B9A070',2)}
 if(job=='thr'){let e=circ(-3,-24,8);stroke(e,K,5);fill(e,GO);stroke(P([[-8,-26],[3,-22]],false),'#8C6A17',2)}
 if(job=='choir'){fill(P([[-16,-6],[8,-10],[8,9],[-14,10]]),'#F7F3E6');stroke(P([[-16,-6],[8,-10],[8,9],[-14,10]]),K,2.5)}})}
function louse(x,y,s=1,d=1,queen){T(x,y,0,s*1.18,()=>{g.scale(d,1);[-12,-4,5].forEach(q=>{stroke(P([[q,4],[q-5,15]],false),K,6);stroke(P([[q,4],[q-5,15]],false),RE,3)});let b=P([[-22,8],[-8,-14],[6,-12],[20,-2],[14,8]]);stroke(b,K,6);fill(b,RE);stroke(P([[-10,-9],[-8,7]],false),'#8F1F1C',2.5);stroke(P([[0,-11],[2,7]],false),'#8F1F1C',2.5);fill(circ(14,-1,2.4),K);
 if(queen){fill(P([[2,-12],[0,-28],[6,-21],[10,-31],[14,-20],[20,-25],[17,-8]]),GO);stroke(P([[2,-12],[0,-28],[6,-21],[10,-31],[14,-20],[20,-25],[17,-8]]),K,2.5)}})}
// buildings from lost things
function thimble(x,y,s){T(x,y,0,s,()=>{fill(ell(0,4,46,11),'rgba(0,0,0,.45)');let p=P([[-38,0],[-29,-66],[-18,-80],[18,-80],[29,-66],[38,0]]);stroke(p,K,7);let q=g.createLinearGradient(-38,0,38,0);q.addColorStop(0,'#7C5718');q.addColorStop(.35,'#F5D873');q.addColorStop(1,'#8E6720');fill(p,q);for(let r=0;r<5;r++)for(let k=0;k<7;k++)fill(circ(-24+k*8+(r%2)*3,-66+r*10,2),'#7A5516');fill(P([[-10,0],[-10,-14],[0,-22],[10,-14],[10,0]]),K);fill(P([[-6,0],[-6,-12],[0,-17],[6,-12],[6,0]]),OR);stroke(P([[-38,-2],[38,-2]],false),'#F9E7A1',5)})}
function nursery(x,y,s){T(x,y,0,s,()=>{fill(ell(0,4,56,11),'rgba(0,0,0,.45)');[-24,0,24,-12,13].forEach((q,i)=>{let e=ell(q,i<3?-34:-50,16,12,q/90);stroke(e,K,6);fill(e,'#F3E3B8');stroke(P([[q-10,(i<3?-36:-52)],[q+10,(i<3?-31:-47)]],false),'#B9A070',2.5)});let b=new Path2D();b.moveTo(-50,-32);b.quadraticCurveTo(-42,2,0,3);b.quadraticCurveTo(42,2,50,-32);b.closePath();stroke(b,K,7);let q=g.createLinearGradient(-50,0,50,0);q.addColorStop(0,'#4F2F16');q.addColorStop(.4,'#B47B42');q.addColorStop(1,'#5B3718');fill(b,q);for(let i=0;i<4;i++){let e=new Path2D();e.moveTo(-36+i*22,-29);e.quadraticCurveTo(-26+i*16,-10,-14+i*10,0);stroke(e,'#4A2A12',3)}})}
function cathedral(x,y,s){T(x,y,0,s,()=>{fill(ell(0,4,62,13),'rgba(0,0,0,.45)');[[-40,118],[0,158],[40,118]].forEach(q=>{stroke(P([[q[0],-40],[q[0],-q[1]]],false),K,9);stroke(P([[q[0],-40],[q[0],-q[1]]],false),'#D9DEE6',4.5);fill(circ(q[0],-q[1],9),K);fill(circ(q[0],-q[1],6),RE)});let b=P([[-48,0],[-48,-64],[48,-64],[48,0]]);stroke(b,K,7);fill(b,'#D8B25A');for(let i=0;i<9;i++)stroke(P([[-46,-6-i*7],[46,-9-i*7]],false),i%2?'#A67C2B':'#F2D27E',3.4);for(let q of[-1,1]){}let t=P([[-58,-62],[58,-62],[50,-76],[-50,-76]]);stroke(t,K,6);fill(t,'#8A5A2C');let u=P([[-58,2],[58,2],[58,-9],[-58,-9]]);stroke(u,K,6);fill(u,'#8A5A2C');fill(P([[-14,-9],[-14,-32],[0,-46],[14,-32],[14,-9]]),K);fill(P([[-9,-9],[-9,-30],[0,-39],[9,-30],[9,-9]]),OR)})}
function hut(x,y,s,c=GO){T(x,y,0,s,()=>{fill(ell(0,4,34,9),'rgba(0,0,0,.45)');let p=circ(0,-24,27);stroke(p,K,7);let q=g.createRadialGradient(-8,-34,3,0,-24,28);q.addColorStop(0,'#FFF0B2');q.addColorStop(1,'#8A641F');fill(p,q);stroke(circ(0,-24,19),'#7A5516',3);[[-6,-30],[6,-30],[-6,-19],[6,-19]].forEach(h=>fill(circ(h[0],h[1],3.6),K))})}
// a sewn road is a stair of gold stitches
function road(pts){let q=new Path2D();q.moveTo(...pts[0]);for(let i=1;i<pts.length;i+=3)q.bezierCurveTo(...pts[i],...pts[i+1],...pts[i+2]);g.setLineDash([15,11]);stroke(q,K,11);stroke(q,GO,6);g.setLineDash([])}
road([[600,890],[620,820],[560,770],[640,690],[700,640],[720,600],[760,520],[800,450],[860,440],[905,380]]);
road([[640,900],[800,880],[900,800],[1040,700],[1100,640],[1150,600],[1173,560]]);
// old homes on the breeches
cathedral(440,890,1.05);hut(560,945,1);hut(330,905,.9);hut(700,960,.95);
// the lift on the medal
stroke(P([[1160,520],[1140,668]],false),K,7);stroke(P([[1160,520],[1140,668]],false),GO,3.5);stroke(P([[1186,520],[1206,668]],false),K,7);stroke(P([[1186,520],[1206,668]],false),GO,3.5);
thimble(1173,712,1.05);flea(1100,706,.95,1,'cut');flea(1246,706,.95,-1);
// nursery is carried
nursery(700,585,.95);flea(632,582,1,1,null);flea(768,582,1,1,null);flea(700,608,.95,1);
[[805,505,'egg'],[838,465,'egg'],[770,545,'egg'],[880,428,'hat']].forEach(p=>flea(p[0],p[1],.95,1,p[2]));
// on the way up from the breeches
[[655,700,'thr'],[600,770,'thr'],[590,835,'choir'],[545,870,'choir'],[640,860,'choir']].forEach(p=>flea(p[0],p[1],.98,1,p[2]));
// the tailor who cut the last seam
flea(400,645,1.35,1,'cut',true);{let q=new Path2D();q.moveTo(372,655);q.bezierCurveTo(340,690,360,730,330,760);stroke(q,K,6);stroke(q,'#2F7D74',3)}
// the queen's guard goes with the sash
function on(x){let a=-.135,dx=x-1500,dy=664-668;return [1500+dx*Math.cos(a)-dy*Math.sin(a),668+dx*Math.sin(a)+dy*Math.cos(a)]}
[520,590,655,735,850,930].forEach((x,i)=>{let q=on(x);g.save();g.translate(q[0],q[1]+(i%2)*14);g.rotate(-.135);louse(0,0,1,i%3?1:-1);g.restore()});
louse(478,935,1,1);
// she has left them behind: the queen on the right lapel
louse(1395,455,1.25,-1,true);louse(1340,425,.9,-1);louse(1450,500,.9,-1);{let e=ell(1300,385,14,10);stroke(e,K,6);fill(e,'#F6B8A0');}louse(1300,410,.9,-1);
// fighting on the waistcoat
[[1010,470],[1040,520],[985,540]].forEach(p=>flea(p[0],p[1],1,1,'pin'));[[1095,475],[1110,560]].forEach(p=>louse(p[0],p[1],1,-1));louse(1290,560,1,-1);louse(1345,575,1,-1);
// three seals in the beard
[[860,300],[955,322],[1050,300]].forEach((p,i)=>{fill(circ(p[0],p[1],38),K);stroke(circ(p[0],p[1],34),i?'#8C7430':GO,6);g.save();g.beginPath();g.arc(p[0],p[1],31,0,7);g.clip();if(!i){g.fillStyle='#4A2C68';g.fillRect(p[0]-40,p[1]-40,80,80);flea(p[0]-2,p[1]+4,1.1,1,'hat')}g.globalAlpha=i?.45:1;if(i==1)nursery(p[0],p[1]+22,.52);if(i==2)thimble(p[0],p[1]+26,.62);g.restore();g.globalAlpha=1});
// frame and words
fill(P([[0,1000],[W,1000],[W,H],[0,H]]),K);stroke(P([[0,1000],[W,1000]],false),GO,5);
txt('CITIZENS 21',60,1054,IV,32);txt('THREAD 48',330,1054,IV,32);txt('THE WAISTCOAT GOES IN 0:50',W/2+40,1054,OR,36,'center');txt('LIFT: 2 TRIPS LEFT',W-60,1054,IV,32,'right');
