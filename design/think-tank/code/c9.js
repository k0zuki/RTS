// TOLL: everybody crosses your bridge. A Byzantine mosaic, laid by the program
const GO='#D9A62E',LA='#1E4E9A',PU='#5B2A6E',WH='#F4EAD2',RD='#B8322A',GN='#3F7D55',IN='#241C22',ST='#A79A8A',S2='#7D7266',SK='#DDAA7F',TQ='#3C9DA6',BR='#7C4A28';seed(9);g.lineCap='round';g.lineJoin='round';
fill(P([[0,0],[W,0],[W,H],[0,H]]),GO);
// hills and river
{let p=new Path2D();p.moveTo(0,560);p.bezierCurveTo(220,470,420,520,640,600);p.lineTo(640,900);p.lineTo(0,900);p.closePath();fill(p,GN);p=new Path2D();p.moveTo(1240,600);p.bezierCurveTo(1450,500,1700,480,1920,540);p.lineTo(1920,900);p.lineTo(1240,900);p.closePath();fill(p,GN)}
fill(P([[560,720],[1360,720],[1360,900],[560,900]]),LA);for(let k=0;k<5;k++){let p=new Path2D();p.moveTo(540,750+k*32);for(let x=540;x<1380;x+=70)p.quadraticCurveTo(x+17,735+k*32,x+35,750+k*32),p.quadraticCurveTo(x+53,765+k*32,x+70,750+k*32);stroke(p,k%2?TQ:WH,8)}
// the bridge
{let p=P([[0,640],[1920,640],[1920,700],[0,700]]);fill(p,ST);for(let x of[700,960,1220]){fill(P([[x-34,690],[x+34,690],[x+44,900],[x-44,900]]),ST);stroke(P([[x-34,690],[x+34,690],[x+44,900],[x-44,900]]),IN,7)}for(let x of[830,1090]){let a=new Path2D();a.moveTo(x-96,760);a.quadraticCurveTo(x,660,x+96,760);a.lineTo(x+96,694);a.lineTo(x-96,694);a.closePath();fill(a,ST);stroke(a,IN,7)}stroke(P([[0,640],[1920,640]],false),IN,9);stroke(P([[0,700],[1920,700]],false),IN,7);for(let x=30;x<1920;x+=74)stroke(P([[x,646],[x,696]],false),S2,6)}
// your gate in the middle, with people at the windows
{let p=P([[850,636],[850,250],[1070,250],[1070,636]]);fill(p,WH);stroke(p,IN,9);let r=P([[828,254],[960,120],[1092,254]]);fill(r,RD);stroke(r,IN,9);stroke(P([[960,120],[960,66]],false),IN,9);stroke(P([[940,84],[980,84]],false),IN,9);
 let d=new Path2D();d.moveTo(890,636);d.lineTo(890,500);d.arc(960,500,70,Math.PI,0);d.lineTo(1030,636);d.closePath();fill(d,IN);for(let k=0;k<5;k++)stroke(P([[902+k*29,430],[902+k*29,560]],false),GO,9);stroke(P([[892,500],[1028,500]],false),GO,8);stroke(P([[892,545],[1028,545]],false),GO,8);
 for(let x of[910,1010]){let w=new Path2D();w.moveTo(x-32,392);w.lineTo(x-32,330);w.arc(x,330,32,Math.PI,0);w.lineTo(x+32,392);w.closePath();fill(w,PU);stroke(w,IN,7);fill(circ(x,342,18),SK);fill(P([[x-24,392],[x-18,364],[x+18,364],[x+24,392]]),x<960?TQ:RD);fill(circ(x-6,340,3.5),IN);fill(circ(x+6,340,3.5),IN)}}
// town on the right, everyone who was let in last week
function house(x,y,w,h,c,r){let p=P([[x,y],[x,y-h],[x+w,y-h],[x+w,y]]);fill(p,c);stroke(p,IN,7);let q=P([[x-12,y-h],[x+w/2,y-h-w*.5],[x+w+12,y-h]]);fill(q,r);stroke(q,IN,7);fill(P([[x+w/2-15,y],[x+w/2-15,y-46],[x+w/2+15,y-46],[x+w/2+15,y]]),IN)}
house(1180,636,120,130,WH,TQ);house(1340,636,130,170,WH,RD);house(1510,636,110,120,WH,BR);house(1660,636,150,200,WH,PU);{fill(circ(1735,372,52),GO);stroke(circ(1735,372,52),IN,7)}
function man(x,y,c,o={}){let s=o.s||1,d=o.d||1;T(x,y,0,s,()=>{g.scale(d,1);stroke(P([[-12,-34],[-12,0]],false),IN,12);stroke(P([[12,-34],[12,0]],false),IN,12);let b=P([[-32,-20],[-24,-100],[24,-100],[32,-20]]);fill(b,c);stroke(b,IN,6);if(o.trim)stroke(P([[0,-96],[0,-24]],false),o.trim,9);fill(circ(0,-124,25),o.sk||SK);stroke(circ(0,-124,25),IN,6);fill(ell(-9,-126,4.5,6),IN);fill(ell(9,-126,4.5,6),IN);
 if(o.h=='helm'){fill(P([[-27,-126],[-22,-152],[0,-166],[22,-152],[27,-126]]),ST);stroke(P([[-27,-126],[-22,-152],[0,-166],[22,-152],[27,-126]]),IN,6)}
 if(o.h=='hood'){let q=new Path2D();q.moveTo(-34,-96);q.quadraticCurveTo(-38,-164,0,-164);q.quadraticCurveTo(38,-164,34,-96);stroke(q,o.hc||BR,15)}
 if(o.h=='hat'){fill(P([[-32,-142],[32,-142],[18,-178],[-18,-178]]),RD);stroke(P([[-32,-142],[32,-142],[18,-178],[-18,-178]]),IN,6)}
 if(o.h=='fur'){fill(ell(0,-146,31,15),BR);stroke(ell(0,-146,31,15),IN,6);fill(P([[-13,-152],[0,-186],[13,-152]]),GO)}
 if(o.t=='shield'){let q=P([[8,-92],[56,-92],[56,-46],[32,-14],[8,-46]]);fill(q,WH);stroke(q,IN,6);stroke(P([[32,-86],[32,-28]],false),IN,9);stroke(P([[13,-66],[51,-66]],false),IN,9)}
 if(o.t=='spear'){stroke(P([[42,0],[42,-196]],false),IN,8);fill(P([[42,-224],[54,-190],[30,-190]]),ST)}
 if(o.t=='kid'){fill(circ(44,-62,17),SK);stroke(circ(44,-62,17),IN,5);fill(P([[24,-6],[32,-44],[56,-44],[64,-6]]),TQ);stroke(P([[24,-6],[32,-44],[56,-44],[64,-6]]),IN,5)}
 if(o.t=='sack'){fill(ell(-34,-88,30,36),WH);stroke(ell(-34,-88,30,36),IN,6)}
 if(o.t=='coin'){for(let k=0;k<3;k++){fill(circ(44,-70-k*4,14),GO);stroke(circ(44,-70-k*4,14),IN,5)}}})}
// the queue: who do you let in tonight?
man(770,636,PU,{h:'hat',t:'coin',trim:GO});
{T(655,636,0,1,()=>{let b=P([[-52,-44],[-46,-92],[40,-92],[60,-122],[82,-112],[72,-84],[48,-44]]);for(let q of[-40,-22,26,42])stroke(P([[q,-48],[q,0]],false),IN,11);fill(b,S2);stroke(b,IN,6);fill(ell(-4,-104,42,24),RD);stroke(ell(-4,-104,42,24),IN,6);stroke(P([[62,-122],[58,-148]],false),IN,8);stroke(P([[72,-120],[76,-146]],false),IN,8)})}
man(540,636,BR,{h:'hood',hc:BR,t:'kid'});man(440,636,'#8E7A5A',{h:'hood',hc:S2,t:'sack',sk:'#C48D62'});
man(330,636,WH,{h:'helm',t:'shield',trim:IN});man(238,636,WH,{h:'helm',t:'spear',trim:IN});man(150,636,WH,{h:'helm',t:'spear',trim:IN});
// at the very end something that is not a man
{let x=40;fill(P([[x-44,636],[x-36,330],[x+36,330],[x+44,636]]),IN);fill(circ(x,300,50),IN);fill(circ(x,296,36),WH);fill(ell(x-13,294,8,13),IN);fill(ell(x+13,294,8,13),IN);for(let d of[-1,1])stroke(P([[x+d*30,262],[x+d*62,200],[x+d*40,170]],false),IN,11)}
// coming home on the other side: yesterday's army
man(1130,636,GN,{h:'hood',hc:GN,d:-1,s:.92});man(1290,636,WH,{h:'helm',d:-1,s:.92});man(1460,636,RD,{h:'fur',d:-1,s:.92,t:'spear'});man(1610,636,TQ,{h:'hat',d:-1,s:.92});
// a border of the last three nights
function med(x,y,r,c){fill(circ(x,y,r),c);stroke(circ(x,y,r),IN,8)}
// lay the stones
{let src=g.getImageData(0,0,W,H).data,out=document.createElement('canvas');out.width=W;out.height=H;let k=out.getContext('2d');k.fillStyle='#3A2E28';k.fillRect(0,0,W,H);seed(77);const S=7;
 let px=(x,y)=>{x=Math.max(0,Math.min(W-1,x|0));y=Math.max(0,Math.min(899,y|0));let i=(y*W+x)*4;return[src[i],src[i+1],src[i+2]]};
 for(let y=0;y<900;y+=S)for(let x=0;x<W;x+=S){let a=x+((y/S)%2)*3+rr(-1,1),b=y+rr(-1,1),c=px(a+S/2,b+S/2),gold=Math.abs(c[0]-217)<4&&Math.abs(c[1]-166)<4,v=rr(-15,15)+(gold?rr(-22,34):0);
  if(gold){let d=Math.hypot(x-960,y-300);v+=Math.sin(d/17)*9}
  k.save();k.translate(a+S/2,b+S/2);k.rotate(rr(-.12,.12));k.fillStyle=`rgb(${c[0]+v|0},${c[1]+v|0},${c[2]+v*.8|0})`;let q=S-1.4+rr(-.6,.4);k.fillRect(-q/2,-q/2,q,q);if(R()<.10){k.fillStyle='rgba(255,255,255,.22)';k.fillRect(-q/2,-q/2,q,q)}k.restore()}
 g.drawImage(out,0,0)}
// three seals: the whole control of the game
fill(P([[0,900],[W,900],[W,H],[0,H]]),IN);stroke(P([[0,902],[W,902]],false),GO,7);
[[720,GN,'OPEN'],[960,GO,'TOLL'],[1200,RD,'BAR']].forEach((m,i)=>{let x=m[0],y=972;fill(circ(x,y,50),m[1]);stroke(circ(x,y,50),WH,5);if(i==0){stroke(P([[x-20,y+24],[x-20,y-12]],false),WH,8);stroke(P([[x+20,y+24],[x+20,y-12]],false),WH,8);let a=new Path2D();a.arc(x,y-12,20,Math.PI,0);stroke(a,WH,8)}if(i==1){for(let q=0;q<3;q++){fill(ell(x,y+16-q*14,24,9),IN);fill(ell(x,y+12-q*14,24,9),WH)}}if(i==2){stroke(P([[x-24,y-24],[x+24,y+24]],false),WH,10);stroke(P([[x+24,y-24],[x-24,y+24]],false),WH,10)}txt(m[2],x,1060,WH,27,'center')});
txt('THE DUKE’S MEN: “We only want to pass.”',50,962,WH,28);txt('Yesterday you let 12 through.',50,1006,GO,26);txt('9 came back. They remember you.',50,1042,GO,26);
txt('NIGHT 6',W-50,962,WH,34,'right');txt('GUARDS 14    GOLD 85',W-50,1006,WH,27,'right');txt('AT THE END OF THE QUEUE: ?',W-50,1046,RD,27,'right');
