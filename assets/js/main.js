
document.addEventListener("click", e=>{
  const h=document.createElement("img");
  h.src="assets/images/heart.svg";
  h.className="heart-pop";
  h.style.left=e.clientX+"px";
  h.style.top=e.clientY+"px";
  document.body.appendChild(h);
  setTimeout(()=>{
    h.style.transform="translateY(-70px) scale(1.3)";
    h.style.opacity="0";
  },10);
  setTimeout(()=>h.remove(),900);
});

function addSparkles(){
  const c=document.querySelector(".container");
  if(!c) return;
  for(let i=0;i<4;i++){
    const s=document.createElement("img");
    s.src="assets/images/sparkle.svg";
    s.className="sparkle";
    s.style.left=(10+i*20)+"%";
    s.style.bottom="-40px";
    s.style.animationDelay=(i*1.2)+"s";
    c.appendChild(s);
  }
}
document.addEventListener("DOMContentLoaded", addSparkles);
