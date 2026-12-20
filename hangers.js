// Suspended toys: pivot x/y, visible centre, matching snow cap, outline.
const hangers=[
[249,22,65,6,'M219 80 Q210 42 236 32 L249 16 L263 18 L262 28 Q287 40 284 78 L266 100 L264 110 L237 110 L232 99Z'],
[254,116,158,7,'M222 154 C226 122 280 119 285 156 L280 178 L272 183 L265 171 L260 184 Q218 190 222 154Z'],
[178,162,194,8,'M157 193 Q158 169 187 176 L201 183 L203 197 L212 201 L207 212 L196 206 Q166 222 157 201Z'],
[340,86,135,9,'M312 124 L327 116 L323 99 L335 104 L341 96 L347 105 Q370 113 354 139 L365 151 L351 171 L332 170 L321 164 L317 142Z'],
[288,203,239,10,'M260 237 C262 211 307 210 312 234 C316 268 261 276 260 237Z'],
[383,219,278,11,'M363 273 Q358 254 378 252 Q401 246 409 272 L417 284 L410 292 L401 287 L403 302 L379 306 L372 292 L360 288Z'],
[164,277,317,12,'M142 287 L154 280 L182 291 L179 324 L187 333 L174 343 L168 366 L151 367 L148 342 L131 344 L129 326 L139 324Z'],
[362,323,363,13,'M342 362 C342 330 393 331 393 363 C390 393 343 392 342 362Z'],
[103,314,355,14,'M79 350 Q84 322 109 327 Q130 333 125 360 L115 378 Q78 384 79 350Z'],
[270,340,391,15,'M239 410 Q237 383 256 373 L240 369 L251 361 L264 360 L269 348 L282 354 L296 353 L301 363 L281 370 Q307 381 300 410 L288 425 L253 424Z'],
[134,471,515,16,'M111 503 L124 490 L136 482 L154 487 L161 498 L154 505 Q159 535 132 535 Q106 535 111 503Z'],
[249,437,483,17,'M220 475 L231 466 L236 455 L252 453 L258 443 L264 452 L274 453 L274 474 L281 490 L276 501 L269 521 L230 519 L221 509 L229 490Z'],
[442,489,548,18,'M423 540 Q426 513 454 517 L471 534 L478 550 L468 554 L465 571 L449 576 L441 571 L434 577 L430 569 L431 557 L420 551Z'],
[239,223,259,-1,'M220 266 Q215 231 242 235 Q260 237 260 253 L251 265 L259 277 L247 283 L222 282 L215 273Z'],
[413,343,387,-1,'M409 368 L405 357 L418 354 Q442 401 406 415 Q386 416 394 400 Q414 392 409 368Z'],
[447,343,374,-1,'M425 366 L438 358 L438 345 L453 352 L465 370 Q461 394 433 387Z'],
[425,414,447,-1,'M401 444 Q411 417 438 431 Q461 454 428 467 L400 457Z'],
[341,442,488,-1,'M316 481 L326 464 L346 460 L357 473 L371 484 L360 497 L354 496 L349 518 L326 514 L326 504 L314 496Z'],
[62,433,481,-1,'M22 479 L45 463 L66 462 L82 472 L82 493 L61 499 L42 495 L34 505 L20 488Z'],
[106,423,462,-1,'M81 466 L90 453 L84 440 L98 434 L108 439 L117 434 L128 444 L121 453 L120 472 L104 481 L86 476Z'],
[139,555,593,-1,'M103 583 C98 551 150 563 174 585 Q190 617 154 619 Q116 612 103 583Z']
].map(([x,y,cy,cap,d])=>({x,y,cy,cap,path:new Path2D(d)}));
const capOffsets=[];
let treeTap=-10,tapped=-1;
// Retain only local accents. The delay follows the height of the branch.
let accents=[];
function hangFrame(t){
 if(v.readyState<2)return;
 if(!accents.length)for(let i=2;i<envelope.length-1;i++){
   if(envelope[i]>.57 && envelope[i]>envelope[i-1] && envelope[i]>=envelope[i+1] && (!accents.length||i/30-accents[accents.length-1]>.47))accents.push(i/30)
 }
 const a=actor;
 a.save();a.translate(435,70);
 const seq=sequences.find(([at])=>t>=at&&t<at+3.7);
 const waveAge=clock>=startWave&&clock-startWave<3.7?clock-startWave:seq?t-seq[0]:-1;
 const hop=u=>u>0&&u<1?16*u*u*(1-u)*(1-u):0;
 for(let i=0;i<hangers.length;i++){
  let {x,y,cy,cap,path}=hangers[i],phase=cy*.012+x*.027;
  let local=t-(615-cy)*.00036-(i%3)*.048;
  let beat;
  for(let k=accents.length-1;k>=0;k--){if(accents[k]<=local){beat=accents[k];break}}
  let pulse=beat===undefined?0:hop((local-beat)/.46);
  let relay=hop((waveAge-.65-(615-cy)*.0037)/.72);
  let age=clock-treeTap,reply=age>=0&&age<2?hop((age-(i===tapped?0:.09+Math.abs(hangers[tapped].cy-cy)*.0019))/.62):0;
  let lift=.8+.75*S(3.6*t+phase)+pulse*2.6+(i?4:2)*relay+reply*(i===tapped?7:3);
  let tilt=.024*S(3*t+phase)+.018*pulse*C(phase)+.055*reply*S(9*age);
  if(!i){lift*=.6;tilt*=.48}
  if(cap>=0)capOffsets[cap]=[-tilt*(caps[cap][1]-70-y),-lift];
  a.save();a.fillStyle='#121b14';a.fill(path);a.restore();
  a.save();a.translate(x,y-lift);a.rotate(tilt);a.translate(-x,-y);
  a.clip(path);a.drawImage(v,0,0,v.videoWidth||1672,v.videoHeight||940,-435,-70,1672,940);a.restore();
  if(reply>.01||relay>.01)spark(435+x+24,70+cy-17-lift,8*Math.max(reply,relay),gold)
 }
 a.restore()
}
c.addEventListener('click',e=>{
 if(!still.hidden||v.paused)return;
 const s=Math.min(innerWidth/1672,innerHeight/940),x=(e.clientX-innerWidth/2)/s+401,y=(e.clientY-innerHeight/2)/s+400;
 let best=36,index=-1;
 hangers.forEach((o,i)=>{let d=Math.hypot(x-o.x,y-o.cy);if(d<best){best=d;index=i}});
 if(index<0)return;
 e.stopImmediatePropagation();tapped=index;treeTap=clock;menu.hidden=true
},true)
