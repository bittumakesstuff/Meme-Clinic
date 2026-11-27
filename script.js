const answers={};
const screens=[...document.querySelectorAll(".screen")];
function showScreen(n){
  screens.forEach(s=>s.classList.toggle("active",Number(s.dataset.screen)===n));
  const percent=n===0?0:n===8?100:Math.round(n/8*100);
  document.getElementById("progressBar").style.width=percent+"%";
  document.getElementById("progressLabel").textContent=n===8?"Patient care completed ✨":`Patient's patience: ${percent}%`;
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-next]").forEach(button=>button.addEventListener("click",()=>showScreen(Number(button.dataset.next))));
document.querySelectorAll("[data-answer]").forEach(button=>button.addEventListener("click",()=>{
  const n=Number(button.dataset.answer);answers[n]=button.dataset.value;
  if(n===4){
    document.getElementById("finding1").textContent=answers[1]==="Slightly less terrible"?"Patient has reported a tiny plot twist of improvement.":"Patient is running on very limited battery.";
    document.getElementById("finding2").textContent=answers[3]||"Blanket status: confidential.";
    document.getElementById("finding3").textContent=answers[4]==="Tiny creature doing its best"?"Tiny creature is doing its best. The council approves.":"Brain has requested a soft reboot.";
    showScreen(5);
  }else showScreen(n+1);
}));
const modal=document.getElementById("memeModal");
document.getElementById("finalMemeBtn").addEventListener("click",()=>{modal.classList.add("open");document.body.style.overflow="hidden";});
function closeModal(){modal.classList.remove("open");document.body.style.overflow="";}
document.getElementById("closeMeme").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
const floaties=document.querySelector(".floaties");
for(let i=0;i<16;i++){const el=document.createElement("span");el.className="floaty";el.textContent=["✨","💗","🐾","🌸"][i%4];el.style.left=Math.random()*100+"%";el.style.animationDelay=(-Math.random()*12)+"s";el.style.fontSize=12+Math.random()*18+"px";floaties.appendChild(el);}
