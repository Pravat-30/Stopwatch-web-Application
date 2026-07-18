let hr = 0;
let min = 0;
let sec = 0;
let ms = 0;

let timer = null;

const display = document.getElementById("display");

function updateDisplay(){

display.innerHTML =
String(hr).padStart(2,"0")+" : "+
String(min).padStart(2,"0")+" : "+
String(sec).padStart(2,"0")+" : "+
String(ms).padStart(3,"0");

}

function stopwatch(){

ms += 10;

if(ms==1000){

ms=0;
sec++;

}

if(sec==60){

sec=0;
min++;

}

if(min==60){

min=0;
hr++;

}

updateDisplay();

}

document.getElementById("start").onclick=function(){

if(timer!==null) return;

timer=setInterval(stopwatch,10);

}

document.getElementById("pause").onclick=function(){

clearInterval(timer);

timer=null;

}

document.getElementById("reset").onclick=function(){

clearInterval(timer);

timer=null;

hr=0;
min=0;
sec=0;
ms=0;

updateDisplay();

document.getElementById("lapList").innerHTML="";

}

document.getElementById("lap").onclick=function(){

let li=document.createElement("li");

li.innerHTML=display.innerHTML;

document.getElementById("lapList").appendChild(li);

}

updateDisplay();