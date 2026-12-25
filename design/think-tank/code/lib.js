let W=1920,H=1080,c=document.getElementById('c'),g=c.getContext('2d');c.width=W;c.height=H;
let _s=7;function R(){_s=(_s*16807)%2147483647;return _s/2147483647}function seed(n){_s=n}
function rr(a,b){return a+R()*(b-a)}
function hash(x,y){let h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)}
function vn(x,y){let i=Math.floor(x),j=Math.floor(y),f=x-i,k=y-j;f=f*f*(3-2*f);k=k*k*(3-2*k);
 return (hash(i,j)*(1-f)+hash(i+1,j)*f)*(1-k)+(hash(i,j+1)*(1-f)+hash(i+1,j+1)*f)*k}
function fbm(x,y){return vn(x,y)*.55+vn(x*2.1+5,y*2.1+9)*.28+vn(x*4.3+1,y*4.3+3)*.17}
function P(pts,close=true){let p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));if(close)p.closePath();return p}
function circ(x,y,r){let p=new Path2D();p.arc(x,y,r,0,7);return p}
function ell(x,y,a,b,rot=0){let p=new Path2D();p.ellipse(x,y,a,b,rot,0,7);return p}
function fill(p,col){g.fillStyle=col;g.fill(p)}function stroke(p,col,w){g.strokeStyle=col;g.lineWidth=w;g.stroke(p)}
function T(x,y,rot,s,f){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,Math.abs(s));f();g.restore()}
function txt(t,x,y,col,size,al='left',font='Georgia,serif',w='bold'){g.fillStyle=col;g.font=`${w} ${size}px ${font}`;g.textAlign=al;g.fillText(t,x,y)}
