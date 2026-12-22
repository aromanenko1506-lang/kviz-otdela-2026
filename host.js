"use strict";
const themes=[["winter","Новогодняя"],["classic","Классика"],["flat-day","Зимний день"],["flat-night","Зимняя ночь"],["mountains","Горы и ели"],["cabin","Хижина"],["moonlit","Лунная долина"],["sunset","Закат"],["aurora","Северное сияние"]];
function changeTheme(key){
  if(!themes.some(t=>t[0]===key)) key="winter";
  document.body.dataset.theme=key;
  $("winter").style.backgroundImage=themes.slice(2).some(t=>t[0]===key)?"url(bg-"+key+".jpg)":"";
  $("themes").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.key===key));
  try{localStorage.setItem("december-quiz-theme",key);}catch{}
}
function togglePicker(open){
  $("themes").hidden=!open;$("style").setAttribute("aria-expanded",open);
}
themes.forEach(([key,name],i)=>{
  const b=document.createElement("button");
  b.dataset.key=key;
  b.innerHTML=(i<2?'<div class="swatch">'+icon(i?"flake":"shine")+'</div>':'<img src="bg-'+key+'-thumb.jpg" alt="">')+name;
  b.onclick=()=>{changeTheme(key);togglePicker(false);};
  $("themes").appendChild(b);
});
let pref;
try{pref=localStorage.getItem("december-quiz-theme");}catch{}
changeTheme(pref);
$("style").onclick=()=>togglePicker($("themes").hidden);
document.addEventListener("click",e=>{if(!e.target.closest(".picker")) togglePicker(false);});
document.addEventListener("keydown",e=>{if(e.key==="Escape") togglePicker(false);});
$("help").onclick=()=>$("rules").showModal();
if(!document.fullscreenEnabled) $("full").hidden=true;
$("full").onclick=async()=>{
  try{if(document.fullscreenElement) await document.exitFullscreen();else await document.documentElement.requestFullscreen();}
  catch{notify("Чтобы развернуть игру на весь экран, нажми F11.");}
};
document.addEventListener("fullscreenchange",()=>{
  $("full").title=document.fullscreenElement?"Выйти из полноэкранного режима":"На весь экран";
  $("full").setAttribute("aria-label",$("full").title);
});
let code=new URLSearchParams(location.search).get("code");
let room=null,state=null,active="",timer=null,busy=false;
const categories=$("categories");
categories.innerHTML=CATEGORY_ORDER.map((cat,i)=>'<label><input type="checkbox" checked value="'+i+'"><span class="tick">'+icon("check")+'</span><span>'+esc(cat)+'</span><b>'+QUIZ_QUESTIONS.filter(q=>q.b===cat).length+'</b></label>').join("");
const boxes=[...categories.querySelectorAll("input")];
function getIds(){
  const selected=new Set(boxes.filter(b=>b.checked).map(b=>CATEGORY_ORDER[b.value]));
  return QUIZ_QUESTIONS.filter(q=>selected.has(q.b)).map(q=>q.id);
}
function pick(){
  const ids=getIds();
  if($("shuffle").checked) for(let i=ids.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];
  }
  return ids;
}
function selection(){
  const n=getIds().length, minutes=Math.round(n*QUESTION_TIME_LIMIT/60);
  const c=boxes.filter(b=>b.checked).length;
  $("number").textContent=n;
  $("selection").textContent=c?plural(c,"категория","категории","категорий")+" · "+qLabel(n):"Выбери категории";
  $("duration").textContent=n?"До "+(minutes>=60?Math.floor(minutes/60)+" ч ":"")+(minutes%60?minutes%60+" мин":"")+" на ответы":"Выбери хотя бы одну категорию";
  $("all").disabled=c===boxes.length;$("none").disabled=!c;
  const total=Object.keys(state?.players||{}).length;
  $("start").disabled=!n||!total||busy;
  $("join-hint").textContent=!n?"Выбери категории ниже":total?plural(total,"игрок","игрока","игроков")+" · "+qLabel(n):"Ждём игроков…";
}
function rememberSelection(){
  try{
    const categories=boxes.filter(b=>b.checked).map(b=>CATEGORY_ORDER[b.value]);
    sessionStorage.setItem("quiz-december-setup",JSON.stringify({categories,shuffle:$("shuffle").checked}));
  }catch{}
  selection();
}
try{
  const saved=JSON.parse(sessionStorage.getItem("quiz-december-setup"));
  if(Array.isArray(saved?.categories)){
    boxes.forEach(b=>b.checked=saved.categories.includes(CATEGORY_ORDER[b.value]));
    $("shuffle").checked=!!saved.shuffle;
  }
}catch{}
categories.onchange=$("shuffle").onchange=rememberSelection;
$("all").onclick=()=>{boxes.forEach(b=>b.checked=true);rememberSelection();};
$("none").onclick=()=>{boxes.forEach(b=>b.checked=false);rememberSelection();};
selection();
function showRoom(){
  const url=new URL("player.html?code="+code,location.href).href;
  $("welcome").hidden=true;$("room").hidden=false;
  $("guest-url").href=url;$("url").value=url;
  $("pin").textContent=code;$("large-pin").textContent=code;
  for(const name of ["qr","qr-large"]){
    const target=$(name);
    target.replaceChildren();
    new QRCode(target,{text:url,width:420,height:420,colorDark:"#10092e",colorLight:"#fff",correctLevel:QRCode.CorrectLevel.M});
  }
  $("qr").onclick=()=>$("big-qr").showModal();
  $("url").onclick=()=>$("url").select();
  $("copy").onclick=async()=>{
    try{
      await navigator.clipboard.writeText(url);
      $("copy").innerHTML=icon("check")+"Ссылка скопирована";
      setTimeout(()=>$("copy").innerHTML=icon("copy")+"Скопировать ссылку",2000);
    }catch{$("big-qr").showModal();$("url").select();}
  };
  document.body.classList.add("with-room");
}
async function openRoom(resume){
  $("create").disabled=true;
  $("create").textContent="Подключаемся…";
  notify();
  try{
    const db=await connect();
    if(resume){
      room=db.ref(roomKey(code));
      if(!(await room.once("value")).exists()) throw new Error("gone");
    }else{
      // Reserve a new unused PIN atomically. Never reset an existing session.
      let created=false;
      for(let trial=0;trial<20 && !created;trial++){
        code=String(Math.floor(1000+Math.random()*9000));
        room=db.ref(roomKey(code));
        const result=await room.transaction(v=>v==null?{status:"lobby",currentQuestion:0,createdAt:stamp()}:undefined,undefined,false);
        created=result.committed;
      }
      if(!created) throw new Error("busy");
      const next=new URL(location.href);next.searchParams.set("code",code);next.hash="";
      try{history.replaceState(null,"",next.href);}catch{}
    }
    showRoom();
    room.on("value",snap=>{
      if(!snap.exists()){notify("Комната закрыта. Открой новую игру.");return;}
      render(snap.val());
    },gameError);
  }catch(e){
    room=null;
    if(e.message==="gone") notify("Комната не найдена. Можно создать новую.");
    else gameError();
    $("create").disabled=false;$("create").innerHTML=icon("qr")+"Собрать игроков";selection();
  }
}
$("create").onclick=()=>openRoom(false);
$("start").onclick=()=>{
  const questionIds=pick();
  if(!questionIds.length||!Object.keys(state?.players||{}).length) return;
  $("start").disabled=true;
  setQuestion(0,questionIds);
};
$("again").onclick=()=>{
  clearInterval(timer);
  location.href=location.href.split(/[?#]/)[0];
};
const current=()=>QUESTIONS_BY_ID[state.questionIds[state.currentQuestion]];
function write(patch){
  room.update(patch).catch(()=>{busy=false;gameError();selection();});
}
function setQuestion(index,ids){
  busy=false;
  write({status:"question",currentQuestion:index,questionStartedAt:stamp(),paused:false,pausedAt:null,pausedAccumMs:0,...(ids?{questionIds:ids}:{})});
}
function render(s){
  const key=s.status+"-"+s.currentQuestion;
  const changed=active!==key;
  active=key;state=s;
  const people=Object.values(s.players||{});
  if(changed){
    clearInterval(timer);busy=false;
    show(s.status==="finished"?"final":s.status);
  }
  if(s.status==="lobby"){
    $("players").innerHTML=people.map(p=>'<span>'+esc(p.name)+'</span>').join("");
    selection();return;
  }
  if(s.status==="finished"){
    $("podium").innerHTML=sorted(s.players).slice(0,3).map(([,p],i)=>'<div class="place"><b>'+icon(i?"flake":"shine")+(i+1)+' место</b><strong>'+esc(p.name)+'</strong>'+pointsLabel(p.score)+'</div>').join("");
    ranking(document.querySelector("#final .ranking"),s.players);
    $("again").innerHTML="Новая игра "+icon("replay");
    return;
  }
  const q=current();
  if(!q){notify("Банк вопросов изменился. Обнови страницу.");return;}
  const answers=people.map(p=>p.answers?.[q.id]).filter(a=>a?.choice!=null);
  $("progress").textContent="Вопрос "+(s.currentQuestion+1)+" из "+s.questionIds.length;
  $("game-code").textContent="Код игры "+code;
  $("leaders").innerHTML='<h3>'+icon("shine")+' Рейтинг</h3><div></div>';
  ranking($("leaders").lastElementChild,s.players,null,10);
  if(s.status==="question"){
    if(changed){
      questionView($("question"),q);
      timer=setInterval(tick,180);
    }
    $("responded").textContent="Ответили "+answers.length+" из "+people.length;
    $("pause").innerHTML=s.paused?icon("play")+"Продолжить":icon("pause")+"Пауза";
    tick();
    if(!s.paused&&people.length&&answers.length===people.length) finishAnswer();
  }else if(s.status==="reveal"){
    const counts=q.o.map((_,i)=>answers.filter(a=>a.choice===i).length);
    questionView($("reveal"),q,null,counts);
    $("result-msg").textContent="Верно ответили "+counts[q.a]+" из "+people.length;
    $("next").innerHTML=(s.currentQuestion+1===s.questionIds.length?"Показать итоги":"Далее")+icon("arrow");
    $("next").disabled=false;
    extras(document.querySelector("#reveal .extra"),q.id);
  }
}
function tick(){
  if(state.status!=="question"||busy) return;
  if(!paintTime(state)&&!state.paused) finishAnswer();
}
$("pause").onclick=()=>{
  if(busy) return;
  write(state.paused?{paused:false,pausedAt:null,pausedAccumMs:(state.pausedAccumMs||0)+Math.max(0,serverNow()-state.pausedAt)}:{paused:true,pausedAt:stamp()});
};
$("skip").onclick=()=>finishAnswer();
function score(s,q){
  const paused=(s.pausedAccumMs||0)+(s.paused?Math.max(0,serverNow()-s.pausedAt):0);
  for(const p of Object.values(s.players||{})){
    p.answers??={};
    const ans=p.answers[q.id]??={};
    const duration=Math.min(QUESTION_TIME_LIMIT*1000,Math.max(0,(ans.answeredAt||s.questionStartedAt)-s.questionStartedAt-paused));
    ans.correct=ans.choice===q.a;
    ans.points=ans.correct?Math.round(50+50*(1-duration/(QUESTION_TIME_LIMIT*1000))):0;
    p.score=(p.score||0)+ans.points;
  }
  s.status="reveal";
  return s;
}
async function finishAnswer(){
  if(busy||state.status!=="question") return;
  busy=true;
  const q=current(),index=state.currentQuestion;
  try{
    await room.transaction(s=>{
      if(!s||s.status!=="question"||s.currentQuestion!==index) return;
      return score(s,q);
    },undefined,false);
  }catch{gameError();}
  finally{busy=false;}
}
$("next").onclick=()=>{
  if(state.status!=="reveal") return;
  $("next").disabled=true;
  if(state.currentQuestion+1===state.questionIds.length) write({status:"finished"});
  else setQuestion(state.currentQuestion+1);
};
if(/^\d{4}$/.test(code)) openRoom(true);
