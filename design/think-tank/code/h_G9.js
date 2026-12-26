//img: ../art/G9/game.png
const im=IMGS.game;{let k=Math.max(W/im.width,H/im.height),w=im.width*k,h=im.height*k;g.imageSmoothingQuality='high';g.drawImage(im,(W-w)/2,(H-h)/2,w,h)}g.lineCap='round';g.lineJoin='round';
// one plain bar for each game, in the game's own colours: o = {bg, line, tx, hi, bad, font}
function bar(x,y,w,h,o){g.globalAlpha=o.a??.93;fill(P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),o.bg);g.globalAlpha=1;stroke(P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),o.line,4);stroke(P([[x+7,y+7],[x+w-7,y+7],[x+w-7,y+h-7],[x+7,y+h-7]]),o.line,1.5)}
function res(x,y,L,o){L.forEach(q=>{fill(circ(x+13,y-9,12),q[2]);stroke(circ(x+13,y-9,12),o.line,2.5);txt(q[1],x+34,y,o.tx,26,'left',o.font);x+=g.measureText(q[1]).width+68;});return x}
function face(x,y,s,sx,sy,sw,o){g.save();g.beginPath();g.rect(x,y,s,s);g.clip();g.drawImage(im,sx,sy,sw,sw,x,y,s,s);g.restore();stroke(P([[x,y],[x+s,y],[x+s,y+s],[x,y+s]]),o.line,4)}
function card(x,y,o,t,l1,l2,f){bar(x,y,560,112,o);face(x+12,y+12,88,...f,o);txt(t,x+118,y+38,o.hi,25,'left',o.font);txt(l1,x+118,y+68,o.tx,21,'left',o.font,'normal');txt(l2,x+118,y+96,o.tx,21,'left',o.font,'normal')}
const o={bg:'#16202C',line:'#AEC2C4',tx:'#E9F1ED',hi:'#52D9FF',font:'Georgia,serif'};bar(24,20,560,56,o);res(44,58,[['w','110','#764638'],['f','90','#D9A441'],['i','60','#617888'],['p','28 / 50','#BC3027']],o);
bar(24,960,620,96,o);[['#BC3027',5],['#BC3027',null],['#3E437C',45],['#3E437C',null]].forEach((q,i)=>{let x=78+i*150,y=1008;stroke(circ(x,y,28),'#3A4C5E',8);if(q[1]!=null){let p=new Path2D();p.arc(x,y,28,-Math.PI/2+(1-q[1]/60)*6.283,Math.PI*1.5);stroke(p,'#52D9FF',8)}fill(circ(x,y,13),q[0]);stroke(circ(x,y,13),o.tx,2);txt(q[1]==null?'–':String(q[1]),x+42,y+11,q[1]==5?o.hi:o.tx,32,'left',o.font)});
bar(1180,960,716,96,o);txt('Three of yours are in the big crater. Two are tired.',1202,1000,o.tx,22,'left',o.font,'normal');txt('Out now, or one more shot?',1202,1036,o.hi,26,'left',o.font);
