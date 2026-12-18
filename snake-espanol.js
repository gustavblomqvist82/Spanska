(function(){
'use strict';
const panel=document.getElementById('snake-panel');
if(!panel)return;
const canvas=document.getElementById('snake-board'),ctx=canvas.getContext('2d');
const prompt=document.getElementById('snake-prompt'),scoreEl=document.getElementById('snake-score'),timeEl=document.getElementById('snake-time'),message=document.getElementById('snake-message');
const start=document.getElementById('snake-start'),restart=document.getElementById('snake-restart');
const choices=document.getElementById('snake-choices');
const touch=document.querySelectorAll('[data-snake-dir]');
const W=24,H=16,C=24;
let snake,dir,nextDir,food,word,options,score,timer,loop,startedAt,active=false,words=[],used=[];
function bank(){try{return window.HolaWordBank.getWords({level:'A1'}).filter(w=>w.swedish&&w.spanish&&w.spanish.length<18);}catch(e){return [];}}
function pickWord(){let pool=words.filter(w=>!used.includes(w.id));if(!pool.length){used=[];pool=words;}word=pool[Math.floor(Math.random()*pool.length)];used.push(word.id);const distract=words.filter(w=>w.id!==word.id&&w.spanish.toLowerCase()!==word.spanish.toLowerCase());options=[word,...distract.sort(()=>Math.random()-.5).slice(0,2)].sort(()=>Math.random()-.5);prompt.textContent=word.swedish;choices.innerHTML='';options.forEach(w=>{const b=document.createElement('button');b.type='button';b.className='button snake-choice';b.textContent=w.spanish;b.addEventListener('click',()=>{if(active)message.textContent='Styr ormen till rätt svar på spelplanen!';});choices.appendChild(b);});}
function placeFood(){const open=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!snake.some(p=>p.x===x&&p.y===y))open.push({x,y});food=open[Math.floor(Math.random()*open.length)];}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#f0eee5';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='#e2dfd3';ctx.lineWidth=1;for(let x=0;x<=W;x++){ctx.beginPath();ctx.moveTo(x*C,0);ctx.lineTo(x*C,H*C);ctx.stroke();}for(let y=0;y<=H;y++){ctx.beginPath();ctx.moveTo(0,y*C);ctx.lineTo(W*C,y*C);ctx.stroke();}ctx.fillStyle='#d96b4b';ctx.fillRect(food.x*C+3,food.y*C+3,C-6,C-6);snake.forEach((p,i)=>{ctx.fillStyle=i?'#6c9b76':'#285c43';ctx.fillRect(p.x*C+2,p.y*C+2,C-4,C-4);});}
function tick(){if(!active)return;dir=nextDir;const h={x:snake[0].x+(dir==='right'?1:dir==='left'?-1:0),y:snake[0].y+(dir==='down'?1:dir==='up'?-1:0)};if(h.x<=0||h.y<=0||h.x>=W-1||h.y>=H-1||snake.some(p=>p.x===h.x&&p.y===h.y)){finish('Du krockade! Starta en ny runda och försök igen.');return;}snake.unshift(h);if(h.x===food.x&&h.y===food.y){score+=10;scoreEl.textContent='Poäng: '+score;const correct=options.some(w=>w.spanish===word.spanish);message.textContent='¡Muy bien! +10 poäng';pickWord();placeFood();}else snake.pop();draw();const remain=Math.max(0,120-Math.floor((Date.now()-startedAt)/1000));timeEl.textContent='Tid: '+Math.floor(remain/60)+':'+String(remain%60).padStart(2,'0');if(!remain)finish('Tiden är slut! Du fick '+score+' poäng.');}
function finish(msg){active=false;clearInterval(loop);message.textContent=msg;start.hidden=false;start.textContent='Spela igen';}
function begin(){words=bank();if(words.length<3){message.textContent='Ordlistan kunde inte laddas. Ladda om sidan och försök igen.';return;}snake=[{x:7,y:8},{x:6,y:8},{x:5,y:8}];dir=nextDir='right';score=0;used=[];scoreEl.textContent='Poäng: 0';startedAt=Date.now();active=true;start.hidden=true;message.textContent='Styr mot rätt spanska svar. Använd piltangenterna, WASD eller knapparna.';pickWord();placeFood();draw();clearInterval(loop);loop=setInterval(tick,180);}
function steer(d){if(!active)return;const opposite={up:'down',down:'up',left:'right',right:'left'};if(opposite[dir]!==d)nextDir=d;}
document.addEventListener('keydown',e=>{const map={ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down',ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'};if(map[e.key]&&panel.offsetParent!==null){e.preventDefault();steer(map[e.key]);}});
touch.forEach(b=>b.addEventListener('click',()=>steer(b.dataset.snakeDir)));
start.addEventListener('click',begin);restart.addEventListener('click',()=>{active=false;clearInterval(loop);begin();});
})();
