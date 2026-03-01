let p1=document.getElementById("player1");
let p2=document.getElementById("player2");

let p1HealthBar=document.getElementById("p1Health");
let p2HealthBar=document.getElementById("p2Health");

let banner=document.getElementById("banner");
let flash=document.getElementById("flash");
let comboText=document.getElementById("comboText");
let intro=document.getElementById("intro");

let p1ScoreText=document.getElementById("p1Score");
let p2ScoreText=document.getElementById("p2Score");
let roundText=document.getElementById("roundText");

/* GAME STATE */

let p1Health=100;
let p2Health=100;

let p1Score=0;
let p2Score=0;

let round=1;
let maxRounds=3;

let p1X=5;
let p2X=75;

let combo=0;
let locked=false;

/* INTRO */

setTimeout(()=>{
intro.style.opacity=0;
setTimeout(()=>intro.remove(),1000);
},1500);

/* PARTICLE EFFECT (Simple Sparkle) */

function spawnParticle(){

let div=document.createElement("div");

div.style.position="absolute";
div.style.left=Math.random()*100+"%";
div.style.top=Math.random()*100+"%";
div.style.width="4px";
div.style.height="4px";
div.style.background="white";
div.style.opacity="0.8";

document.body.appendChild(div);

setTimeout(()=>div.remove(),800);
}

setInterval(()=>{
if(!locked && Math.random()<0.3) spawnParticle();
},120);

/* EFFECTS */

function flashScreen(){
flash.style.opacity=1;
setTimeout(()=>flash.style.opacity=0,120);
}

function shake(target){

let offset=6;

target.style.transform=`translateX(${offset}px)`;

setTimeout(()=>{
target.style.transform=`translateX(-${offset}px)`;
},50);
}

/* POSITION */

function updatePositions(){
p1.style.left=p1X+"%";
p2.style.left=p2X+"%";
}

/* COMBO */

function updateCombo(){
comboText.innerText = combo>1 ? combo+" HIT COMBO!" : "";
}

/* HEALTH */

function updateHealth(){

p1HealthBar.style.width=p1Health+"%";
p2HealthBar.style.width=p2Health+"%";

if(p1Health<=0) roundWin("JHAZTYNE THE PILOT WINS!");
if(p2Health<=0) roundWin("ANICA THE LAWYER WINS!");
}

/* ROUND WIN */

function roundWin(text){

if(locked) return;

locked=true;

banner.innerText=text;
banner.style.opacity=1;

flashScreen();

if(text.includes("ANICA")) p1Score++;
else p2Score++;

p1ScoreText.innerText=p1Score;
p2ScoreText.innerText=p2Score;

setTimeout(()=>{
banner.style.opacity=0;
nextRound();
},2000);
}

/* ROUND SYSTEM */

function nextRound(){

if(round>=maxRounds){

if(p1Score>p2Score)
roundText.innerText="ANICA THE LAWYER WINS MATCH!";
else if(p2Score>p1Score)
roundText.innerText="JHAZTYNE THE PILOT WINS MATCH!";
else
roundText.innerText="DRAW MATCH!";

return;
}

round++;
roundText.innerText="ROUND "+round;

setTimeout(resetRound,1200);
}

/* RESET */

function resetRound(){

p1Health=100;
p2Health=100;

p1X=5;
p2X=75;

combo=0;
locked=false;

updateCombo();
updatePositions();
updateHealth();
}

/* HIT DETECTION */

function isClose(){
return Math.abs(p1X-p2X)<8;
}

/* ATTACK */

function attack(player){

if(locked||!isClose()) return;

combo++;

spawnParticle();
flashScreen();
updateCombo();
shake(player==="p1"?p2:p1);

if(player==="p1"){
p2Health-=10;
p2X+=2;
}else{
p1Health-=10;
p1X-=2;
}

updatePositions();
updateHealth();
}

/* SPECIAL */

function special(player){

if(locked||!isClose()) return;

combo+=2;

for(let i=0;i<6;i++) spawnParticle();

flashScreen();
updateCombo();
shake(player==="p1"?p2:p1);

if(player==="p1"){
p2Health-=25;
p2X+=5;
}else{
p1Health-=25;
p1X-=5;
}

updatePositions();
updateHealth();
}

/* TOUCH CONTROLS */

function addTouch(id,player,direction){

let btn=document.getElementById(id);

btn.addEventListener("touchstart",e=>{
e.preventDefault();
startMove(player,direction);
});

btn.addEventListener("touchend",()=>stopMove(player));
btn.addEventListener("touchcancel",()=>stopMove(player));
btn.addEventListener("mouseleave",()=>stopMove(player));
}

/* MOVEMENT */

let p1Move=null;
let p2Move=null;

function startMove(player,direction){

if(player==="p1"){

if(p1Move) clearInterval(p1Move);

p1Move=setInterval(()=>{
if(direction==="left"&&p1X>0)p1X-=0.8;
if(direction==="right"&&p1X<85)p1X+=0.8;
updatePositions();
},16);

}

if(player==="p2"){

if(p2Move) clearInterval(p2Move);

p2Move=setInterval(()=>{
if(direction==="left"&&p2X>0)p2X-=0.8;
if(direction==="right"&&p2X<85)p2X+=0.8;
updatePositions();
},16);

}

}

function stopMove(player){
if(player==="p1"&&p1Move) clearInterval(p1Move);
if(player==="p2"&&p2Move) clearInterval(p2Move);
}

addTouch("p1Left","p1","left");
addTouch("p1Right","p1","right");
addTouch("p2Left","p2","left");
addTouch("p2Right","p2","right");

updatePositions();
updateHealth();