//img: ../art/C1/battle.png
const im=IMGS.battle;{let k=Math.max(W/im.width,H/im.height),w=im.width*k,h=im.height*k;g.imageSmoothingQuality='high';g.drawImage(im,(W-w)/2,(H-h)/2,w,h)}g.lineCap='round';g.lineJoin='round';
// one plain bar for each game, in the game's own colours: o = {bg, line, tx, hi, bad, font}
function bar(x,y,w,h,o){g.globalAlpha=o.a??.93;fill(P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),o.bg);g.globalAlpha=1;stroke(P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),o.line,4);stroke(P([[x+7,y+7],[x+w-7,y+7],[x+w-7,y+h-7],[x+7,y+h-7]]),o.line,1.5)}
function res(x,y,L,o){L.forEach(q=>{fill(circ(x+13,y-9,12),q[2]);stroke(circ(x+13,y-9,12),o.line,2.5);txt(q[1],x+34,y,o.tx,26,'left',o.font);x+=g.measureText(q[1]).width+68;});return x}
function face(x,y,s,sx,sy,sw,o){g.save();g.beginPath();g.rect(x,y,s,s);g.clip();g.drawImage(im,sx,sy,sw,sw,x,y,s,s);g.restore();stroke(P([[x,y],[x+s,y],[x+s,y+s],[x,y+s]]),o.line,4)}
function card(x,y,o,t,l1,l2,f){bar(x,y,560,112,o);face(x+12,y+12,88,...f,o);txt(t,x+118,y+38,o.hi,25,'left',o.font);txt(l1,x+118,y+68,o.tx,21,'left',o.font,'normal');txt(l2,x+118,y+96,o.tx,21,'left',o.font,'normal')}
const o={bg:'#04080E',line:'#F4B649',tx:'#EAF3E8',hi:'#F4B649',font:'Arial'};bar(24,968,640,88,o);txt('AIR',48,1024,o.tx,26,'left',o.font);fill(P([[112,1000],[372,1000],[372,1026],[112,1026]]),'#15303A');fill(P([[112,1000],[262,1000],[262,1026],[112,1026]]),o.tx);txt('2:10',392,1024,o.tx,30,'left',o.font);txt('26 people',500,1024,o.hi,26,'left',o.font);
bar(1210,968,686,88,o);txt('It goes to the loudest thing it hears.',1232,1004,o.tx,22,'left',o.font,'normal');txt('Your horn: 9 seconds of breath left',1232,1038,o.hi,24,'left',o.font);
