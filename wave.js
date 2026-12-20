// Coordinates on the front risers, measured from (390,665).
const parade=[
[61,151,49,'M15 85 Q18 81 24 85 Q59 81 100 85 Q111 81 110 96 C108 170 11 169 13 94Z'],
[140,145,28,'M115 102 Q109 95 123 90 L119 66 L125 62 L129 65 Q131 59 135 67 Q143 76 161 74 Q171 79 161 92 Q172 94 166 104 L165 137 Q160 152 118 143 Q112 139 115 102Z'],
[200,145,31,'M174 104 Q163 97 182 89 Q171 73 188 57 Q172 56 189 48 Q174 31 189 35 L201 42 Q205 33 207 43 Q228 32 213 52 L220 55 Q232 74 221 89 Q235 97 227 104 L226 137 Q221 152 178 143 L174 138Z'],
[279,184,31,'M253 145 Q241 136 263 129 L258 115 L265 112 L269 102 L263 97 L275 96 L279 89 L284 94 L292 92 L294 97 L305 105 L306 113 L314 119 L308 125 L303 130 Q316 135 307 146 L305 177 Q298 190 255 181Z'],
[355,186,33,'M325 147 Q318 137 331 131 Q333 122 349 121 L355 110 L362 106 L368 121 Q382 122 384 131 Q393 139 383 146 L382 178 Q376 190 331 184 Q324 181 325 147Z'],
[429,184,31,'M401 145 Q394 136 411 130 L405 119 L411 116 L409 106 L420 101 L416 94 L426 94 L434 99 L444 96 L447 102 L454 107 L453 118 L460 120 L452 130 Q465 137 457 144 L454 177 Q450 188 405 181Z'],
[488,150,30,'M463 111 Q453 101 468 96 Q455 82 469 65 L485 59 L501 61 Q523 72 507 96 Q520 100 514 111 L512 143 Q505 154 466 147Z'],
[573,180,30,'M547 142 Q537 133 555 127 Q542 105 562 98 L558 87 L563 89 L568 94 L575 89 L578 96 L585 91 L588 100 Q601 111 590 127 Q607 129 599 141 L598 173 Q587 184 552 178Z'],
[636,181,31,'M609 145 Q601 132 619 128 Q608 114 623 100 L627 91 L635 92 L637 84 L648 91 L656 91 L653 100 Q673 108 657 128 Q672 134 663 145 L661 172 Q655 185 613 178Z'],
[700,181,33,'M674 152 Q664 145 676 136 L671 127 L665 124 L667 113 L661 109 L670 100 L674 90 L670 87 Q670 78 690 78 L700 69 L705 71 L700 78 Q718 83 709 92 L710 106 L716 98 L721 105 Q740 99 731 121 L722 133 Q737 148 726 155 L726 171 Q722 186 681 178Z'],
[764,179,31,'M737 140 Q732 130 747 125 L761 120 L764 115 L771 120 Q797 122 794 138 L790 170 Q787 183 742 177Z'],
[823,177,24,'M800 155 Q794 142 813 141 L817 131 L826 132 L830 141 Q854 145 844 157 L843 172 Q839 181 803 175Z']
].map(([x,y,r,d])=>({x,y,r,path:new Path2D(d)}));
let startWave=-10,direction=2;
const sequences=[[6,0],[24.6,1],[39,2],[56,0],[72,1],[86,2],[105,0],[124,1],[144,2],[159,0],[162,1],[171,2],[181,0]];
function triggerWave(x=430){
 startWave=clock;direction=x<680?0:x>952?1:2;menu.hidden=true
}
function paradeFrame(t){
 let elapsed=clock-startWave,dir=direction;
 if(elapsed<0||elapsed>3.2){
 let cue=sequences.find(([a])=>t>=a&&t<a+3);
 if(!cue)return;
 elapsed=t-cue[0];dir=cue[1]
 }
 const a=actor;
 a.save();a.translate(390,665);
 for(let i=0;i<parade.length;i++){
 let order=dir===0?i:dir===1?11-i:Math.abs(i-5.5)-.5;
 let u=(elapsed-order*(dir===2?.198:.148))/.69;
 if(u<=0||u>=1)continue;
 let {x,y,r,path}=parade[i],h=4*u*(1-u),lift=h*(dir===2?33:29),j=x+390;
 // The empty space below each airborne toy reveals the shadowed velvet riser.
 a.save();a.clip(path);
 let shade=a.createLinearGradient(0,y-45,0,y+1);
 shade.addColorStop(0,'#101329');shade.addColorStop(.79,'#494059');shade.addColorStop(1,'#958378');
 a.fillStyle=shade;a.fillRect(x-r-7,y-lift-8,2*r+14,lift+12);a.restore();
 a.save();a.globalAlpha=Math.min(1,h*4);a.fillStyle="rgba(5,8,22,.52)";a.beginPath();a.ellipse(x,y-3,r*(1-.29*h),4,0,0,tau);a.fill();a.restore();
 a.save();a.translate(x,y-lift);a.rotate(.062*S(tau*u)*(dir===1?-1:1));a.translate(-x,-y);
 a.clip(path);let img=v.readyState>=2?v:still;
 if(img===v||still.naturalWidth)a.drawImage(img,0,0,img.videoWidth||img.naturalWidth||1672,img.videoHeight||img.naturalHeight||940,-390,-665,1672,940);
 a.restore();
 ctx.globalAlpha=h*.7;halo(j,665+y-3,19,i%2?'#ffcd68':'#85dbff');
 for(let k=-1;k<=1;k+=2)spark(j+k*(r*.75+5*h),665+y-5-13*h,6*h,i%2?gold:ice,h);
 }
 a.restore();ctx.globalAlpha=1
}
$('wave').onclick=()=>{if(!still.hidden)$('mode').click();if(v.paused)start();triggerWave([430,1050,810][(direction+1)%3])};
