(function(){
var $=function(i){return document.getElementById(i)};
/* ---------- decorations ---------- */
var NS="http://www.w3.org/2000/svg",cols=["#f6c453","#d8223c","#4aa3ff","#fff"];

var S=$("stars");for(i=0;i<40;i++){var s=document.createElement("i");s.style.left=Math.random()*100+"%";s.style.top=Math.random()*60+"%";s.style.animationDelay=Math.random()*3+"s";S.appendChild(s)}

/* snow: light canvas, paused when tab hidden */
var cv=$("snow"),cx=cv.getContext("2d"),W,H,fl=[],reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener("resize",rs);
for(i=0;i<(innerWidth<600?40:70);i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.5+1,v:Math.random()*.8+.4,d:Math.random()*6});
function snow(){if(document.hidden){requestAnimationFrame(snow);return}cx.clearRect(0,0,W,H);cx.fillStyle="rgba(255,255,255,.85)";cx.beginPath();fl.forEach(function(f){f.y+=f.v;f.d+=.01;f.x+=Math.sin(f.d)*.5;if(f.y>H){f.y=-5;f.x=Math.random()*W}cx.moveTo(f.x,f.y);cx.arc(f.x,f.y,f.r,0,6.28)});cx.fill();requestAnimationFrame(snow)}
if(!reduce)snow();

/* ---------- music: local mp3 (audio/music.mp3), loops ---------- */
function fm(s){s=Math.max(0,s|0);return(s/60|0)+":"+("0"+s%60).slice(-2)}
var au=new Audio("audio/music.mp3");au.loop=true;au.preload="auto";
var vol=.8;try{var sv=localStorage.getItem("xv");if(sv!==null&&!isNaN(+sv))vol=+sv}catch(e){}
au.volume=vol;$("vol").value=vol*100;
function pl(){var p=au.play();if(p&&p.catch)p.catch(function(){})}
function ui(){var on=!au.paused;$("pp").textContent=on?"⏸":"▶";$("art").className="art"+(on?" spin":"");if(on)$("note").textContent="Now playing"}
au.onplay=ui;au.onpause=ui;au.onplaying=rm;
au.onerror=function(){$("note").textContent="Music file not found. Make sure audio/music.mp3 is uploaded."};
var blocked=false;
function unlock(e){if(e&&e.target&&e.target.closest&&e.target.closest("#pp"))return;var p=au.play();if(p&&p.then)p.then(rm,function(){})}
function rm(){["pointerdown","touchend","click","keydown"].forEach(function(n){removeEventListener(n,unlock,true)})}
var ap=au.play();
if(ap&&ap.then){ap.then(rm,function(){blocked=true;$("note").textContent="🔊 Tap anywhere to start the music"})}
["pointerdown","touchend","click","keydown"].forEach(function(n){addEventListener(n,unlock,true)});
$("pp").onclick=function(){if(au.paused)pl();else au.pause()};
$("vol").oninput=function(){au.volume=this.value/100;try{localStorage.setItem("xv",au.volume)}catch(e){}};
$("pbar").onclick=function(e){if(au.duration){var r=this.getBoundingClientRect();au.currentTime=(e.clientX-r.left)/r.width*au.duration}};
setInterval(function(){var d=au.duration||0,c=au.currentTime;$("prog").style.width=d?c/d*100+"%":"0";$("cur").textContent=fm(c);$("dur").textContent=fm(d)},300);

/* ---------- enter, donation toast, copy ---------- */
document.querySelectorAll("[data-copy]").forEach(function(b){b.onclick=function(){
 var n="09940725938",m=$("cmsg"),ok=function(){m.textContent="✅ Number copied! Salamat and Merry Christmas!";b.textContent="✅ Copied"};
 function fb(){var a=document.createElement("textarea");a.value=n;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(e){m.textContent="Please copy manually: "+n}document.body.removeChild(a)}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(n).then(ok,fb);else fb()}});
})();
