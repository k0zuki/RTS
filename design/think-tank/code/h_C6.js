//img: ../art/C6/game.png
const im=IMGS.game;{let k=Math.max(W/im.width,H/im.height),w=im.width*k,h=im.height*k;g.imageSmoothingQuality='high';g.drawImage(im,(W-w)/2,(H-h)/2,w,h)}g.lineCap='round';g.lineJoin='round';
// one plain bar for each game, in the game's own colours: o = {bg, line, tx, hi, bad, font}
function bar(x,y,w,h,o){g.globalAlpha=o.a??.93;fill(P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),o.bg);g.globalAlpha=1;stroke(P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),o.line,4);stroke(P([[x+7,y+7],[x+w-7,y+7],[x+w-7,y+h-7],[x+7,y+h-7]]),o.line,1.5)}
function res(x,y,L,o){L.forEach(q=>{fill(circ(x+13,y-9,12),q[2]);stroke(circ(x+13,y-9,12),o.line,2.5);txt(q[1],x+34,y,o.tx,26,'left',o.font);x+=g.measureText(q[1]).width+68;});return x}
function face(x,y,s,sx,sy,sw,o){g.save();g.beginPath();g.rect(x,y,s,s);g.clip();g.drawImage(im,sx,sy,sw,sw,x,y,s,s);g.restore();stroke(P([[x,y],[x+s,y],[x+s,y+s],[x,y+s]]),o.line,4)}
function card(x,y,o,t,l1,l2,f){bar(x,y,560,112,o);face(x+12,y+12,88,...f,o);txt(t,x+118,y+38,o.hi,25,'left',o.font);txt(l1,x+118,y+68,o.tx,21,'left',o.font,'normal');txt(l2,x+118,y+96,o.tx,21,'left',o.font,'normal')}
const o={bg:'#10261F',line:'#C9B27C',tx:'#F6F1E2',hi:'#F6B93B',font:'Georgia,serif'};bar(24,20,560,56,o);res(44,58,[['w','340','#8A5A34'],['f','120','#C8372D'],['i','15','#8D9196'],['p','31 / 50','#F6F1E2']],o);
card(24,944,o,'KEEPER OF THE GROVE','Walking. The grove follows.','Roots here in 6 seconds.',[905,795,95]);bar(1300,968,596,88,o);txt('Woodcutters are waiting for your word.',1322,1004,o.tx,22,'left',o.font,'normal');txt('One tree: single file. Three: a column.',1322,1038,o.hi,24,'left',o.font);
