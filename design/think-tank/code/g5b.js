
//img: ../art/G5/king-field.png
//img: ../art/G5/cut/tailor.png
//img: ../art/G5/cut/soldier.png
//img: ../art/G5/cut/carrier.png
//img: ../art/G5/cut/choir.png
//img: ../art/G5/cut/guard.png
//img: ../art/G5/cut/queen.png
//img: ../art/G5/cut/thimble.png
//img: ../art/G5/cut/nursery.png
// HIS MAJESTY HAS FLEAS: the king is the map, painted by ChatGPT. Everything small is drawn here
const IMG=IMGS['king-field'];const K='#160F20',IV='#FFFADE',RE='#E94439',GO='#F0CB54',OR='#FF9D29',CY='#7CF4EF';seed(4);g.lineCap='round';g.lineJoin='round';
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
// people and buildings: painted by ChatGPT. h is the height on screen
function put(n,x,y,h,d=1,rot=0,sel){let i=IMGS[n],w=i.width*h/i.height;T(x,y,rot,1,()=>{fill(ell(0,-1,w*.42,h*.10),'rgba(5,2,8,.5)');if(sel){stroke(ell(0,0,w*.52,h*.17),CY,5)}g.scale(d,1);g.imageSmoothingQuality='high';g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=7;g.shadowOffsetY=3;g.drawImage(i,-w/2,-h,w,h);g.shadowColor='transparent'})}
function cathedral(x,y,s){T(x,y,0,s,()=>{fill(ell(0,4,62,13),'rgba(0,0,0,.45)');[[-40,118],[0,158],[40,118]].forEach(q=>{stroke(P([[q[0],-40],[q[0],-q[1]]],false),K,9);stroke(P([[q[0],-40],[q[0],-q[1]]],false),'#D9DEE6',4.5);fill(circ(q[0],-q[1],9),K);fill(circ(q[0],-q[1],6),RE)});let b=P([[-48,0],[-48,-64],[48,-64],[48,0]]);stroke(b,K,7);fill(b,'#D8B25A');for(let i=0;i<9;i++)stroke(P([[-46,-6-i*7],[46,-9-i*7]],false),i%2?'#A67C2B':'#F2D27E',3.4);for(let q of[-1,1]){}let t=P([[-58,-62],[58,-62],[50,-76],[-50,-76]]);stroke(t,K,6);fill(t,'#8A5A2C');let u=P([[-58,2],[58,2],[58,-9],[-58,-9]]);stroke(u,K,6);fill(u,'#8A5A2C');fill(P([[-14,-9],[-14,-32],[0,-46],[14,-32],[14,-9]]),K);fill(P([[-9,-9],[-9,-30],[0,-39],[9,-30],[9,-9]]),OR)})}
function hut(x,y,s,c=GO){T(x,y,0,s,()=>{fill(ell(0,4,34,9),'rgba(0,0,0,.45)');let p=circ(0,-24,27);stroke(p,K,7);let q=g.createRadialGradient(-8,-34,3,0,-24,28);q.addColorStop(0,'#FFF0B2');q.addColorStop(1,'#8A641F');fill(p,q);stroke(circ(0,-24,19),'#7A5516',3);[[-6,-30],[6,-30],[-6,-19],[6,-19]].forEach(h=>fill(circ(h[0],h[1],3.6),K))})}
// a sewn road is a stair of gold stitches
function road(pts){let q=new Path2D();q.moveTo(...pts[0]);for(let i=1;i<pts.length;i+=3)q.bezierCurveTo(...pts[i],...pts[i+1],...pts[i+2]);g.setLineDash([17,12]);stroke(q,K,12);stroke(q,GO,6.5);g.setLineDash([])}
road([[560,610],[600,560],[690,560],[740,500],[800,430],[850,430],[925,372]]);
// what is left on the breeches
cathedral(1010,975,1.0);hut(1130,965,1);hut(905,972,.95);
// the lift on the medal carries the workshop
for(let d of[-1,1]){let p=P([[1173+d*12,518],[1173+d*42,600]],false);stroke(p,K,8);stroke(p,GO,4)}
put('thimble',1173,712,122);put('tailor',1085,712,70,1);
// the nursery on its way up
put('nursery',668,566,84);put('tailor',590,584,72,1);put('carrier',756,528,76);put('carrier',812,466,74);put('soldier',880,420,68);put('carrier',716,606,74);
// the choir saves the gold thread, singing
put('choir',500,604,74);
// the tailor who cut the last seam
put('tailor',385,690,96,1,0,true);{let q=new Path2D();q.moveTo(432,660);q.bezierCurveTo(470,690,430,720,462,752);stroke(q,K,7);stroke(q,'#3B9488',3.6)}
// the queen's guard goes down with the sash
function on(x){let a=-.135,dx=x-1500,dy=708-668;return [1500+dx*Math.cos(a)-dy*Math.sin(a),668+dx*Math.sin(a)+dy*Math.cos(a)]}
[[500,1],[590,-1],[676,1],[765,1],[862,-1]].forEach((x,i)=>{let q=on(x[0]);put('guard',q[0],q[1]+(i%2)*10,60,x[1],-.135)});
put('guard',345,925,62,1,1.9);
// she has left them behind
put('queen',1392,470,98,-1);put('guard',1305,402,58,-1);put('guard',1478,532,58,-1);
// the fight on the waistcoat
put('soldier',1000,500,76);put('soldier',1010,590,76);put('guard',1100,486,60,-1);put('guard',1120,570,60,-1);put('guard',1290,590,60,-1);put('guard',1372,600,60,-1);
// three seals in the beard
[[850,296,'soldier',62],[955,322,'nursery',44],[1060,296,'thimble',54]].forEach((p,i)=>{fill(circ(p[0],p[1],43),K);if(!i){fill(circ(p[0],p[1],37),'#4A2C68')}g.globalAlpha=i?.38:1;let im=IMGS[p[2]],w=im.width*p[3]/im.height;g.drawImage(im,p[0]-w/2,p[1]-p[3]/2,w,p[3]);g.globalAlpha=1;stroke(circ(p[0],p[1],39),i?'#8C7430':GO,6)});
// frame and words
fill(P([[0,1000],[W,1000],[W,H],[0,H]]),K);stroke(P([[0,1000],[W,1000]],false),GO,5);
txt('CITIZENS 10',60,1054,IV,32);txt('THREAD 48',330,1054,IV,32);txt('THE WAISTCOAT GOES IN 0:50',W/2+40,1054,OR,36,'center');txt('LIFT: 2 TRIPS LEFT',W-60,1054,IV,32,'right');
