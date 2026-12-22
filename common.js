"use strict";
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const icons = {
  palette:'<path d="M12 2a10 10 0 1 0 0 20c4 0 1-4 3-6s7 1 7-5c0-5-5-9-10-9Z"/><path stroke-width="3.1" d="M7 14v0M8 9v0M12 6.5v0M17 9v0"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14M12 17v.1"/>',
  full:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
  heart:'<path d="M10 19C5 15 1 11 2 6c1-5 7-4 10 2 7-10 14-1 8 6q-3 3-12 8"/>',
  down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',
  up:'<path d="M12 21V3m-7 7 7-7 7 7"/>',
  arrow:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  qr:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14v3h3v4m4 0v-3m-3-4h3m-7 7h.1"/>',
  play:'<path d="M6 4a1 1 0 0 1 1.5-.85l13 8a1 1 0 0 1 0 1.7l-13 8A1 1 0 0 1 6 20z" />',
  tune:'<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.4"/><circle cx="15" cy="17" r="2.4"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M5 16a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3h8a2 2 0 0 1 2 2"/>',
  shine:'<path fill="#ffdc72" stroke-width="1.25" d="M11 1Q10 10 1 12q9 1 12 11 1-10 10-12Q13 10 11 1Z"/>',
  flake:'<path stroke-width="1.35" d="M12 1v22M2 6l20 12M2 18 22 6M9 3l3 2 3-2M9 21l3-2 3 2M2 10l4-1-1-5m14 16-1-5 4-1M2 14l4 1-1 5M19 4l-1 5 4 1"/>',
  burst:'<path stroke-width="2.4" d="M3 12 6 2M10 15 20 5m-6 15 8-1"/>',
  check:'<path stroke-width="3" d="m5 12 5 5L19 7"/>',
  replay:'<path d="M4 10a8.5 8.5 0 1 1 1 7M3 4v7h7"/>',
  pause:'<path stroke-width="3.2" d="M8 5v14m8-14v14"/>',
  clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>'
};
const icon = name => '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(n => n.innerHTML=icon(n.dataset.icon));
const strand=document.querySelector(".string");
if (strand) {
  const lamps = ["#ff88ac","#ffdc75","#a2b3ff","#94d9c6","#ffadc4","#ffdc75","#a2b3ff"];
  strand.innerHTML='<svg viewBox="0 0 306 52" fill="none" stroke="#291935" stroke-width="1.5"><path d="M0 -3Q76 51 153 1Q230 51 306 -3"/>'+
    Array.from({length:14},(_,i)=>{
      const t=((i%7)+0.6)/7.2, x=(i>=7?153:0)+t*153, y=(i<7?-3:1)*(1-t)**2+102*t*(1-t)+(i<7?1:-3)*t*t;
      return '<g transform="translate('+x+' '+y+') rotate('+(1-2*t)*31+')"><path d="M0 0v6"/><path fill="'+lamps[(i*3)%7]+'" d="M-3.5 8Q0 3 3.5 8C8 23-8 23-3.5 8Z"/><path d="M-1 10v2" stroke="white" stroke-linecap="round"/></g>';
    }).join('')+'</svg>';
}
document.querySelectorAll("dialog").forEach(d => d.addEventListener("click", e=>{
  if(e.target.closest("[data-close]") || e.target===d) d.close();
}));
function notify(text=""){
  $("alert").textContent=text;
  $("alert").hidden=!text;
}
function show(id){
  document.body.dataset.screen=id;
  document.querySelectorAll(".screen").forEach(el=>el.hidden=el.id!==id);
  if($("board")) $("board").hidden=!["question","reveal"].includes(id);
  document.querySelectorAll("dialog[open]").forEach(d=>d.close());
  window.scrollTo(0,0);
}
function plural(n,one,two,many){
  return n+" "+(n%100>=11&&n%100<=14?many:n%10===1?one:n%10>=2&&n%10<=4?two:many);
}
const pointsLabel=n=>plural(n,"очко","очка","очков");
const qLabel=n=>plural(n,"вопрос","вопроса","вопросов");
const sorted = players=>Object.entries(players||{}).sort((a,b)=>b[1].score-a[1].score);
function ranking(target,players,me,limit=Infinity){
  const list=sorted(players);
  const pos=list.findIndex(([key])=>key===me);
  target.innerHTML='<table class="ranking-table"><tbody>'+list.map(([key,p],i)=>{
    if(i>=limit && key!==me) return "";
    return (i===pos && pos>limit?'<tr><td colspan="3">···</td></tr>':'')+'<tr class="'+(key===me?"me":"")+'"><td>'+(i+1)+'</td><td>'+esc(p.name)+'</td><td>'+(+p.score||0)+'</td></tr>';
  }).join('')+'</tbody></table>';
}
let serverOffset=0, database=null;
const serverNow=()=>Date.now()+serverOffset;
const elapsed=s=>Math.max(0,(s.paused && s.pausedAt || serverNow())-s.questionStartedAt-(s.pausedAccumMs||0));
function loadScript(url){
  return new Promise((ok,fail)=>{
    const script=document.createElement("script");
    script.src=url;script.onload=ok;script.onerror=fail;
    document.head.appendChild(script);
  });
}
async function connect(){
  if(database) return database;
  const root="https://www.gstatic.com/firebasejs/10.12.2/";
  if(!window.firebase) await loadScript(root+"firebase-app-compat.js");
  if(!firebase.database) await loadScript(root+"firebase-database-compat.js");
  if(!firebase.apps.length) await loadScript("firebase-config.js");
  database=firebase.database();
  database.ref(".info/serverTimeOffset").on("value",snap=>serverOffset=snap.val()||0);
  let lost;
  database.ref(".info/connected").on("value", snap=>{
    clearTimeout(lost);
    if(!snap.val()) lost=setTimeout(()=>notify("Нет связи с игрой. Проверь интернет. Пытаемся подключиться…"),8000);
    else notify();
  });
  return database;
}
const roomKey=code=>"sessions/"+code;
const stamp=()=>firebase.database.ServerValue.TIMESTAMP;
const gameError=()=>notify("Не удалось подключиться к игре. Проверь интернет и доступ к Firebase, затем обнови страницу.");
function paintTime(s){
  const left=Math.max(0,QUESTION_TIME_LIMIT*1000-elapsed(s));
  const pct=left/(QUESTION_TIME_LIMIT*10);
  document.querySelector(".timer-value").textContent=s.paused?"Пауза":Math.ceil(left/1000)+" с";
  document.querySelector(".track span").style.width=pct+"%";
  $("timebar").className=s.paused?"paused":pct<20?"low":"";
  return left;
}
function pic(src){
  const btn=document.createElement("button");
  btn.className="picture";btn.title="Увеличить изображение";
  const im=document.createElement("img");
  im.src=src; im.alt="Изображение к вопросу";btn.appendChild(im);
  btn.onclick=()=>{$("zoom").querySelector("img").src=src;$("zoom").showModal();};
  return btn;
}
function answerOption(q,i,{choose=null,counts=null,revealed=false}={}){
  const el=document.createElement(choose?"button":"div");
  const letter="ABCD"[i];
  el.className="opt";
  el.innerHTML='<b>'+letter+'</b><span>'+esc(q.o[i])+'</span>';
  if(choose){
    el.type="button";
    el.onclick=()=>choose(i);
  }
  // The host indicates the solution. Only the player sees a personal mistake.
  if(revealed && (i===q.a || !counts)){
    const right=i===q.a;
    el.classList.add(right?"right":"wrong");
    const label=right?"Верный ответ":"Неверный ответ";
    el.insertAdjacentHTML("beforeend",'<i role="img" aria-label="'+label+'">'+icon(right?"check":"close")+'</i>');
  }
  if(counts){
    const votes=counts[i]||0;
    el.style.setProperty("--percent",100*votes/Math.max(1,...counts)+"%");
    el.insertAdjacentHTML("beforeend",'<strong title="Ответов">'+votes+'</strong>');
  }
  return el;
}
function questionView(container,q,choose=null,counts=null){
  const reveal=!!counts;
  const h=container.querySelector(".question-text");
  h.textContent=q.q;
  container.querySelector(".category").textContent=q.b;
  container.querySelector(".picture")?.remove();
  const img=QUIZ_EXTRA[q.id]?.qi;
  if(img&&!reveal) h.after(pic(img));
  const grid=container.querySelector(".answers");
  grid.replaceChildren(...q.o.map((_,i)=>answerOption(q,i,{choose,counts,revealed:reveal})));
  if(!reveal) $("timebar").innerHTML=icon("clock")+'<div class="track"><span></span></div><b class="timer-value"></b>';
}
function extras(el,id){
  const data=QUIZ_EXTRA[id]||{};
  el.replaceChildren();
  if(data.ri) el.appendChild(pic(data.ri));
  if(data.note) el.insertAdjacentHTML("beforeend",'<p class="note">'+esc(data.note)+'</p>');
  if(data.aha?.length) el.insertAdjacentHTML("beforeend",'<div class="chat"><h3>Как это было в чате</h3>'+data.aha.map(([name,t])=>'<p><b>'+esc(name)+'</b> '+esc(t)+'</p>').join("")+'</div>');
  if(data.src) el.insertAdjacentHTML("beforeend",'<div class="source">'+esc(data.src)+'</div>');
}
