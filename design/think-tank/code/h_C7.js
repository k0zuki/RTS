//img: ../art/C7/game.png
const im=IMGS.game;{let k=Math.max(W/im.width,H/im.height),w=im.width*k,h=im.height*k;g.imageSmoothingQuality='high';g.drawImage(im,(W-w)/2,(H-h)/2,w,h)}g.lineCap='round';g.lineJoin='round';
// one plain bar for each game, in the game's own colours: o = {bg, line, tx, hi, bad, font}
function bar(x,y,w,h,o){g.globalAlpha=o.a??.93;fill(P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),o.bg);g.globalAlpha=1;stroke(P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),o.line,4);stroke(P([[x+7,y+7],[x+w-7,y+7],[x+w-7,y+h-7],[x+7,y+h-7]]),o.line,1.5)}
function res(x,y,L,o){L.forEach(q=>{fill(circ(x+13,y-9,12),q[2]);stroke(circ(x+13,y-9,12),o.line,2.5);txt(q[1],x+34,y,o.tx,26,'left',o.font);x+=g.measureText(q[1]).width+68;});return x}
function face(x,y,s,sx,sy,sw,o){g.save();g.beginPath();g.rect(x,y,s,s);g.clip();g.drawImage(im,sx,sy,sw,sw,x,y,s,s);g.restore();stroke(P([[x,y],[x+s,y],[x+s,y+s],[x,y+s]]),o.line,4)}
function card(x,y,o,t,l1,l2,f){bar(x,y,560,112,o);face(x+12,y+12,88,...f,o);txt(t,x+118,y+38,o.hi,25,'left',o.font);txt(l1,x+118,y+68,o.tx,21,'left',o.font,'normal');txt(l2,x+118,y+96,o.tx,21,'left',o.font,'normal')}
const o={bg:'#0A0F28',line:'#C9D2E4',tx:'#C9D2E4',hi:'#FFA51F',font:'Georgia,serif'};bar(24,20,560,56,o);res(44,58,[['w','210','#7A5A40'],['f','165','#D9A441'],['i','40','#7F8DB0'],['p','33 / 50','#C9D2E4']],o);
card(24,944,o,'THE REAL AXE IS GONE','Four axemen carry ordinary axes.','The thief is 5 seconds from the bridge.',[895,415,115]);bar(1210,968,686,88,o);txt('In the barrow: the Horn of the Drowned King.',1232,1004,o.tx,22,'left',o.font,'normal');txt('Hall, gate, or one person?',1232,1038,o.hi,24,'left',o.font);
