// All coordinates follow the 1672 × 940 stage. The audio clock drives every cue.
const tau=2*Math.PI, S=Math.sin,C=Math.cos,clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
const gate=(t,a,b,d=1)=>ease((t-a)/d)*ease((b-t)/d);
const actor=$('actor').getContext('2d');actor.scale(.5,.5),gold='#ffe296',ice='#88ebff',rose='#ff9aaa';
let hit=-5,target=0,lastScene=0;
function spark(x,y,r,col,alpha=1){
 ctx.globalAlpha=clamp(alpha);ctx.fillStyle=col;ctx.beginPath();
 for(let k=0;k<8;k++){let a=k*tau/8,m=k%2?r*.22:r;ctx.lineTo(x+C(a)*m,y+S(a)*m)}
 ctx.fill()
}
function heart(x,y,r,a){
 ctx.save();ctx.globalAlpha=clamp(a);ctx.translate(x,y);ctx.scale(r,r);ctx.beginPath();ctx.moveTo(0,.88);ctx.bezierCurveTo(-2,-.5,-.64,-1.42,0,-.51);ctx.bezierCurveTo(.64,-1.42,2,-.5,0,.88);ctx.fillStyle='#ff7295';ctx.fill();ctx.lineWidth=.085;ctx.strokeStyle='#ffe9cc';ctx.stroke();ctx.restore()
}
function wink(x,y,r,k,rot){
 if(k<.005)return;
 let a=actor;a.save();a.translate(x,y);a.rotate(rot);
 let fill=a.createRadialGradient(0,0,0,0,0,r*1.75);
 fill.addColorStop(0,'#ff7105');fill.addColorStop(.72,'#ff7207');fill.addColorStop(1,'rgba(255,114,7,0)');
 a.fillStyle=fill;a.beginPath();a.ellipse(0,0,r*1.6,r*1.8,0,0,tau);a.fill();
 if(k<.89&&v.readyState>=2){
 a.save();a.rotate(-rot);let w=2*r,h=2.45*r;let vs=(v.videoWidth||1672)/1672;a.drawImage(v,(x-r)*vs,(y-h/2)*vs,w*vs,h*vs,-r,-h*(1-k)/2,w,h*(1-k));a.restore()}
 a.globalAlpha=ease((k-.55)/.34);a.strokeStyle='#361b21';a.lineWidth=r*.21;a.lineCap='round';a.beginPath();a.moveTo(-r*.64,2);a.quadraticCurveTo(0,-r*.55,r*.64,2);a.stroke();a.restore()
}
function friends(t,p){
 actor.clearRect(0,0,1672,940);
 const dt=clock-hit;
 for(let j=0;j<2;j++){
 let x=j?756:1054,y=j?666:522;
 let u=t%11.6-1.9-j*1.31;
 let special=dt>=0&&dt<2.4&&target===j;
 if(special)u=dt-.08;
 let k=gate(u,0,.42,.127),both=gate((t+3.1*j)%13.33,7.1,7.42,.12);
 let w=j?8.2:20.4;
 wink(x+(j?8:21),y+(j?2:0),w,Math.max(k,both),j?.31:-.18);
 wink(x-(j?9:22),y-(j?1:0),w,both,j?.31:.18);
 if(u>0&&u<2.35)for(let i=0;i<3;i++){
 let q=(u-i*.34)/1.55;if(q<0||q>1)continue;
 heart(x+(j?57:113)+q*(j?40:66)+14*S(6*q+i),y-40-109*q,(j?10:16)*(1-.18*i)*ease(q*6),gate(q,0,1,.22))}
 let z=gate(u,.38,1.4,.35);if(z>0)spark(x-(j?9:20),y-3,z*(j?7:14),gold)
 }
 // Each cupcake answers with a short trail of stars.
 let line=[[532,753],[589,714],[665,757],[748,778],[821,748],[877,717],[961,746],[1019,735],[1074,724],[1153,766],[1215,782]];
 let q=dt>=0&&dt<3.4&&target===2?dt:(t-8+186.24)%186.24;
 for(let i=0;i<line.length;i++){
 let d=q%22-i*.205;if(d<0||d>1.1)continue;
 let [x,y]=line[i],a=S(d/1.1*Math.PI);ctx.globalAlpha=a;halo(x,y-8,33,'#ffc5639a');spark(x,y-35*d,13*a,gold,a)}
}
function seaWave(t,p){
 let a=gate(t,23,47)+gate(t,80,103)+gate(t,132,182);if(!a)return;
 for(let side of [0,1])for(let i=0;i<100;i++){
 let x=side?1660-i*3:12+i*3,h=.5+.5*C(i*.065-t*3.65+side*1.4),y=636+31*S(i*35.7)-i*.47;
 ctx.globalAlpha=a*(.16+.75*h)*(.7+.3*p);ctx.strokeStyle=i%4?ice:'#fcfbff';ctx.lineWidth=2.9;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+11*S(t*3+i*.04),y-9-23*h);ctx.stroke();
 if(i%4===0)halo(x,y-17,23,'#319aff91')}
}
function orbit(t,p){
 let a=gate(t,9,25)+gate(t,60,78)+gate(t,114,137)+gate(t,151,168);if(!a)return;
 for(let i=0;i<130;i++){
 let f=((t*.151-i*.002+1)%1),angle=f*7*Math.PI+t*.9;
 if(C(angle)<-.45)continue;
 let x=688+(380-341*f)*S(angle),y=751-691*f+39*C(angle);
 let m=a*(1-i/130)*gate(f,0,1,.08);
 if(i===0){ctx.globalAlpha=m;halo(x,y,42,'#ffd16a');spark(x,y,20+p*7,'white',m)}
 else spark(x+S(i*7.3)*i*.07,y+C(i*3.7)*i*.1,2+3*(i%5===0),t<100?gold:ice,m)}
}
const patterns=[
 [[-1,.55],[-1,-.55],[0,.38],[1,-.55],[1,.55],[0,.55],[-1,.55],[-.5,-.2],[0,-1],[.5,-.2],[1,.55]],
 Array.from({length:81},(_,i)=>{let u=i*tau/80;return [S(u)**3,-(13*C(u)-5*C(2*u)-2*C(3*u)-C(4*u))/16]}),
 Array.from({length:11},(_,i)=>[S(tau*i/10)*(i%2?.42:1),-C(tau*i/10)*(i%2?.42:1)])];
function drones(t){
 for(let [start,dur,x,y,id] of [[32,12,290,193,2],[47,14,290,199,0],[69,14,1286,262,1],[97,16,312,210,1],[110,13,1330,238,2],[138,14,300,208,0],[165,19,278,204,1],[166,18,1353,222,0]]){
 let d=t-start;if(d<=0||d>=dur)continue;
 let fit=gate(d,0,dur,3),a=gate(d,0,dur,1.6),points=patterns[id];
 let col=[ice,rose,gold][id],prev;
 for(let i=0;i<=160;i++){
 let g=(points.length-1)*i/160,j=Math.min(points.length-2,Math.floor(g)),f=g-j;
 let pt=points[j].map((m,k)=>m*(1-f)+points[j+1][k]*f);
 let X=x+pt[0]*105+(1-fit)*S(i*7.13+t*.3)*193,Y=y+pt[1]*91+(1-fit)*C(i*2.76)*136+5*S(t*1.8);
 if(prev&&fit>.95){ctx.globalAlpha=a*.43;ctx.strokeStyle=col;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(...prev);ctx.lineTo(X,Y);ctx.stroke()}
 prev=[X,Y];ctx.globalAlpha=a*(.68+.31*S(i+t*4));halo(X,Y,7,col);spark(X,Y,i%16?2.6:7,'#fff',a)}
 }}
function rockets(t){
 for(let [n,start] of [25.2,27,58,59.5,84,86,89,91,125,127,129,151,153,155,157,159,161,163,178,179.5,181,182].entries()){
 let d=t-start;if(d<0||d>3.2)continue;
 let x=n%2?1338+93*S(n*3.9):252+87*C(n*2),y=132+n%4*35,col=[ice,gold,rose,'#ccaaff'][n%4];
 if(d<.64){let yy=y+406*(1-d/.64)**2;ctx.globalAlpha=.8;halo(x,yy,14,col);spark(x,yy,7,'white');continue}
 let q=(d-.64)/2.56;
 for(let i=0;i<79;i++){
 let u=i*2.4,m=55+99*(.5+.5*S(14*i)),r=m*(1-Math.exp(-5*q)),X=x+r*C(u),Y=y+r*S(u)+94*q*q;
 ctx.globalAlpha=(1-q)**1.65;ctx.strokeStyle=col;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X-9*C(u)*(1-q),Y-9*S(u)*(1-q)-q*6);ctx.stroke();halo(X,Y,5,col)}
 }}
function finale(t){
 let a=gate(t,156,185.8,3);if(!a)return;
 for(let i=0;i<210;i++){
 let y=(i*327.34+t*(48+i%49))%980-20,x=(i*637.17)%1672+53*S(y*.009+i);
 ctx.globalAlpha=a*(x>450&&x<1190?.36:.94);ctx.save();ctx.translate(x,y);ctx.rotate(i+t*1.8);ctx.fillStyle=[gold,ice,'#fff'][i%3];ctx.fillRect(-2,-6,4,12*C(t*3+i));ctx.restore()}
}
function encore(t,p){
 t%=186.24;lastScene=t;ctx.save();ctx.globalCompositeOperation='lighter';friends(t,p);hangFrame(t);paradeFrame(t);seaWave(t,p);orbit(t,p);drones(t);rockets(t);finale(t);ctx.restore()
}
c.addEventListener('click',e=>{
 if(!still.hidden||v.paused)return;let scale=Math.min(innerWidth/1672,innerHeight/940),x=(e.clientX-innerWidth/2)/scale+836,y=(e.clientY-innerHeight/2)/scale+470;
 let i=Math.hypot(x-1054,y-525)<134?0:Math.hypot(x-751,y-666)<66?1:y>710&&y<865&&x>394&&x<1245?2:-1;
 if(i<0)return;e.stopImmediatePropagation();menu.hidden=true;hit=clock;target=i;if(i===2)triggerWave(x)
},true)
