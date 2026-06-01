const game=document.getElementById("game");
const basket=document.getElementById("basket");
const scoreText=document.getElementById("score");

let basketX=160;
let score=0;
let speed=3;
let playing=true;

function spawnItem(){

if(!playing) return;

const item=document.createElement("div");

item.classList.add("item");

const bomb=Math.random()<0.15;

item.innerHTML=bomb?"💣":"💵";

item.dataset.type=bomb?"bomb":"money";

item.style.left=Math.random()*350+"px";
item.style.top="-50px";

game.appendChild(item);

let y=-50;

function fall(){

if(!playing) return;

y+=speed;

item.style.top=y+"px";

const basketRect=
basket.getBoundingClientRect();

const itemRect=
item.getBoundingClientRect();

if(
itemRect.bottom>basketRect.top &&
itemRect.left<basketRect.right &&
itemRect.right>basketRect.left
){

if(item.dataset.type==="bomb"){

endGame();
return;

}else{

score++;
scoreText.innerHTML=
"Score: "+score;

if(score%10===0){
speed+=0.5;
}

item.remove();
return;
}
}

if(y<750){

requestAnimationFrame(fall);

}else{

item.remove();
}

}

fall();

setTimeout(spawnItem,800);

}

function endGame(){

playing=false;

document.getElementById(
"gameOver"
).style.display="flex";

}

document.addEventListener(
"mousemove",
e=>{

const rect=
game.getBoundingClientRect();

basketX=
e.clientX-rect.left-40;

basketX=Math.max(
0,
Math.min(320,basketX)
);

basket.style.left=
basketX+"px";

}
);

document.addEventListener(
"touchmove",
e=>{

const rect=
game.getBoundingClientRect();

basketX=
e.touches[0].clientX-
rect.left-40;

basketX=Math.max(
0,
Math.min(320,basketX)
);

basket.style.left=
basketX+"px";

}
);

spawnItem();
