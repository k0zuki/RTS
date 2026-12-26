// UNDER ONE AWNING: straight from above, gouache on white clay
const SA='#F3E6C6',S2='#E7D6AE',LN='#282438',CM='#CA863B',WD='#6B4635',RD='#B52B33',BL='#384CA2',TQ='#279A94',YE='#FFCD42',WH='#FFFBEF',SK='#E0AE82';seed(21);g.lineCap='round';g.lineJoin='round';
fill(P([[0,0],[W,0],[W,H],[0,H]]),SA);
// dried salt: big cracked plates, no small noise
{let pt=[];for(let y=-1;y<9;y++)for(let x=-1;x<15;x++)pt.push([x*142+rr(-46,46)+(y%2)*70,y*142+rr(-46,46)]);let im=g.createImageData(W,H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let a=1e9,b=1e9,k=0;let ci=Math.floor(y/142)+1,cj=Math.floor(x/142)+1;for(let i=ci-2;i<=ci+2;i++)for(let j=cj-2;j<=cj+2;j++){if(i<0||j<0||i>9||j>15)continue;let q=pt[i*16+j];if(!q)continue;let d=Math.hypot(x-q[0],y-q[1]);if(d<a){b=a;a=d;k=i*16+j}else if(d<b)b=d}let e=b-a,v=e<3.2?0:1,t=(k*37%5)/5*9,i4=(y*W+x)*4,c=v?[243-t,230-t,198-t*1.4]:[214,193,150];im.data[i4]=c[0];im.data[i4+1]=c[1];im.data[i4+2]=c[2];im.data[i4+3]=255}g.putImageData(im,0,0)}
// killing ground of the towers
function zone(x,y,r,c){g.globalAlpha=.13;fill(circ(x,y,r),c);g.globalAlpha=.8;g.setLineDash([16,14]);stroke(circ(x,y,r),c,5);g.setLineDash([]);g.globalAlpha=1}
zone(1420,330,330,BL);zone(1450,790,300,BL);zone(500,330,250,RD);
// roads
{let p=new Path2D();p.moveTo(230,560);p.bezierCurveTo(600,520,1250,650,1700,560);stroke(p,'#DCC592',74)}
function yurt(x,y,r,c){fill(circ(x+8,y+12,r),'rgba(40,36,56,.25)');fill(circ(x,y,r),WH);stroke(circ(x,y,r),LN,6);for(let k=0;k<12;k++){let a=k*Math.PI/6;fill(P([[x+Math.cos(a-.13)*r*.93,y+Math.sin(a-.13)*r*.93],[x+Math.cos(a)*r*.42,y+Math.sin(a)*r*.42],[x+Math.cos(a+.13)*r*.93,y+Math.sin(a+.13)*r*.93]]),c)}fill(circ(x,y,r*.28),LN);fill(circ(x,y,r*.18),YE)}
function tower(x,y,c){fill(P([[x-34,y-26],[x+44,y-26],[x+44,y+50],[x-34,y+50]]),'rgba(40,36,56,.25)');let p=P([[x-38,y-38],[x+38,y-38],[x+38,y+38],[x-38,y+38]]);fill(p,WD);stroke(p,LN,6);for(let k=-1;k<2;k++)stroke(P([[x-34,y+k*20],[x+34,y+k*20]],false),LN,3);for(let q of[[-17,-13],[17,-13],[0,17]]){fill(circ(x+q[0],y+q[1],13),c);stroke(circ(x+q[0],y+q[1],13),LN,4);fill(circ(x+q[0],y+q[1],5),YE)}}
function pen(x,y,w,h){fill(P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),'#DCC592');stroke(P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),LN,9);stroke(P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),WD,5)}
function man(x,y,c,a,o={}){T(x,y,a,o.s||1,()=>{fill(ell(5,7,14,22),'rgba(40,36,56,.25)');fill(ell(0,0,13,22),c);stroke(ell(0,0,13,22),LN,4.5);fill(circ(0,0,11),o.hat||SK);stroke(circ(0,0,11),LN,4);fill(circ(0,0,4),LN);if(o.spear){stroke(P([[-18,16],[52,16]],false),LN,6);fill(P([[50,8],[70,16],[50,24]]),WH);stroke(P([[50,8],[70,16],[50,24]]),LN,3)}if(o.arm){stroke(P([[8,o.arm*8],[o.reach||26,o.arm*10]],false),LN,9);stroke(P([[8,o.arm*8],[o.reach||26,o.arm*10]],false),SK,5)}})}
function horse(x,y,c,a,co=WH){T(x,y,a,1,()=>{fill(ell(4,9,50,17),'rgba(40,36,56,.25)');stroke(P([[-44,0],[-68,rr(-7,7)]],false),LN,11);fill(ell(0,0,46,16),co);stroke(ell(0,0,46,16),LN,5);fill(ell(54,0,20,9),co);stroke(ell(54,0,20,9),LN,5);stroke(P([[26,0],[62,0]],false),LN,8);fill(ell(-4,0,12,22),c);stroke(ell(-4,0,12,22),LN,4.5);fill(circ(-4,0,11),YE);stroke(circ(-4,0,11),LN,4);let b=new Path2D();b.arc(6,17,21,-.4,1.9);stroke(b,LN,5)})}
function sheep(x,y){fill(ell(x,y,16,12),WH);stroke(ell(x,y,16,12),LN,4);fill(circ(x+15,y+rr(-4,4),6),LN)}
// red town
yurt(120,560,96,RD);yurt(245,330,58,RD);yurt(110,300,46,RD);yurt(255,800,60,RD);yurt(105,870,50,RD);pen(330,730,150,120);for(let k=0;k<6;k++)sheep(358+(k%3)*44,762+(k/3|0)*50);tower(500,330,RD);
// blue town
yurt(1800,560,96,BL);yurt(1690,330,58,BL);yurt(1820,290,46,BL);yurt(1690,800,60,BL);yurt(1830,860,50,BL);tower(1420,330,BL);tower(1450,790,BL);
// the mine both want
{let x=960,y=175;fill(ell(x,y,120,58),'#8C7A5E');stroke(ell(x,y,120,58),LN,6);fill(ell(x,y+6,64,30),LN);for(let q of[[-86,-20],[-60,28],[70,26],[92,-14],[20,-44]]){let p=P([[x+q[0]-16,y+q[1]+8],[x+q[0]-4,y+q[1]-16],[x+q[0]+14,y+q[1]-8],[x+q[0]+18,y+q[1]+10]]);fill(p,'#5F6B86');stroke(p,LN,4)}}
// brass mileposts: here the peace begins and ends
for(let x of[600,1300]){let y=x<900?556:598;fill(circ(x+6,y-64,20),'rgba(40,36,56,.25)');fill(circ(x,y-72,19),YE);stroke(circ(x,y-72,19),LN,6);fill(circ(x,y+74,19),YE);stroke(circ(x,y+74,19),LN,6);g.setLineDash([6,14]);stroke(P([[x,y-52],[x,y+54]],false),YE,8);g.setLineDash([])}
// the caravan: a linked train under one cloth
{const cx=980,cy=578,a=.045;T(cx,cy,a,1,()=>{fill(P([[-250,-40],[250,-40],[300,150],[-190,150]]),TQ);
 for(let k=-2;k<=2;k++){let x=k*128;}
 stroke(P([[-340,0],[370,0]],false),LN,6);
 for(let x of[-330,345]){fill(ell(x,8,50,20),'rgba(40,36,56,.25)');fill(ell(x,0,46,19),CM);stroke(ell(x,0,46,19),LN,5);fill(ell(x+58,0,18,9),CM);stroke(ell(x+58,0,18,9),LN,5);stroke(P([[x+36,0],[x+48,0]],false),LN,11);for(let d of[-1,1]){fill(ell(x-2,d*21,22,11),YE);stroke(ell(x-2,d*21,22,11),LN,4)}fill(circ(x,0,9),WD);stroke(circ(x,0,9),LN,4)}
 for(let k=0;k<10;k++){let x=-250+k*50,q=P([[x,-74],[x+50,-74],[x+50,64],[x,64]]);fill(q,k%2?WH:RD)}let o=P([[-250,-74],[250,-74],[250,64],[-250,64]]);stroke(o,LN,7);
 for(let k=-1;k<2;k++){let x=k*165;fill(ell(x,-5,30,12),'rgba(40,36,56,.20)');stroke(P([[x-24,-5],[x+24,-5]],false),'rgba(40,36,56,.35)',4)}
 for(let k=0;k<5;k++)for(let y of[-74,64]){fill(circ(-200+k*100,y,8),YE);stroke(circ(-200+k*100,y,8),LN,4)}
 // four red above, four blue below, nose to nose
 [[-200,RD],[-100,RD],[0,RD],[100,RD]].forEach(q=>{stroke(P([[q[0],-78],[q[0]+4,-98]],false),YE,6);man(q[0]+6,-116,q[1],0,{arm:1,reach:6})});
 [[-150,BL],[-50,BL],[50,BL],[200,BL]].forEach(q=>{stroke(P([[q[0],68],[q[0]+4,88]],false),YE,6);man(q[0]+6,106,q[1],0,{arm:-1,reach:6})});
})}
// others wait beyond the post; a second troop goes for the mine
[[1370,470],[1385,560],[1375,655]].forEach((p,i)=>man(p[0],p[1],BL,Math.PI,{spear:1,s:1.05}));
horse(690,300,RD,-.5);horse(760,235,RD,-.45,CM);horse(640,215,RD,-.4);{let p=new Path2D();p.moveTo(420,470);p.bezierCurveTo(520,420,620,330,700,280);g.setLineDash([4,18]);stroke(p,RD,7);g.setLineDash([])}
horse(1180,215,BL,2.8);
[[900,255],[1010,262]].forEach(p=>man(p[0],p[1],BL,1.5));
// one who let go too early, inside the zone
man(1210,350,RD,.3,{spear:1});for(let q of[[1385,335,1262,350],[1380,360,1256,378]]){stroke(P([[q[0],q[1]],[q[2],q[3]]],false),LN,4);fill(P([[q[2]-14,q[3]+2],[q[2]+4,q[3]-7],[q[2]+4,q[3]+8]]),LN)}
fill(P([[0,1000],[W,1000],[W,H],[0,H]]),LN);txt('HIDES 40   IRON 12   WOOD 85',60,1053,SA,30);txt('THE CLOTH FOLDS AT WHICH POST?',W/2,1053,YE,34,'center');txt('RIDERS 22 / 50',W-60,1053,SA,30,'right');
