"use strict";
let code=new URLSearchParams(location.search).get("code"),room=null,pid=null,roomState=null;
let active="",timer=null,pendingChoice=null;
const storageId=()=>"quiz_"+code+"_playerId";
const fail=message=>{show("error");$("reason").textContent=message;};
$("code-form").onsubmit=e=>{
  e.preventDefault();code=$("pin-input").value.trim();
  const next=new URL(location.href);next.searchParams.set("code",code);
  try{history.replaceState(null,"",next.href);}catch{}
  joinRoom();
};
async function joinRoom(){
  show("loading");
  try{
    const db=await connect();
    room=db.ref(roomKey(code));
    room.on("value",keepRoom,gameError);
    const s=(await room.once("value")).val();
    if(!s) return fail("Игры с таким кодом нет. Уточни код у ведущего.");
    $("player-title").textContent="Код "+code;
    try{pid=localStorage.getItem(storageId());}catch{}
    if(pid&&s.players?.[pid]) return listen();
    if(s.status!=="lobby") return fail("Игра уже началась. Дождись следующей.");
    show("name");
  }catch{fail("Проверь подключение к интернету и попробуй снова.");}
}
$("name-form").onsubmit=async e=>{
  e.preventDefault();
  const name=$("name-input").value.trim();
  if(!name){$("name-input").focus();notify("Введи имя");return;}
  $("join").disabled=true;
  notify();
  try{
    pid=room.child("players").push().key;
    const result=await room.transaction(s=>{
      if(!s||s.status!=="lobby") return;
      s.players??={};s.players[pid]={name,score:0};return s;
    },undefined,false);
    if(!result.committed) return fail("Игра уже началась. Дождись следующей.");
    try{localStorage.setItem(storageId(),pid);}catch{}
    listen();
  }catch{gameError();$("join").disabled=false;}
};
function keepRoom(snapshot){roomState=snapshot.val();}
function listen(){room.on("value",snap=>update(snap.val()),gameError);room.off("value",keepRoom);}
function update(s){
  if(!s?.players?.[pid]) return fail("Комната закрыта.");
  roomState=s;
  const me=s.players[pid];
  const id=s.questionIds?.[s.currentQuestion];
  const q=QUESTIONS_BY_ID[id];
  const ans=me.answers?.[id];
  const section=({lobby:"waiting",question:"question",reveal:"result",finished:"final"})[s.status];
  const key=section+"-"+id;
  if(active!==key){
    active=key;clearInterval(timer);pendingChoice=null;show(section);
    if(section==="waiting") $("welcome-name").textContent="Привет, "+me.name+"!";
    if(section==="question"){
      if(!q) return fail("Обнови страницу, чтобы загрузить вопросы.");
      $("counter").textContent="Вопрос "+(s.currentQuestion+1)+" из "+s.questionIds.length;
      questionView($("question"),q,answer);
      timer=setInterval(tick,180);
    }
    if(section==="result"){
      const missed=ans?.choice==null;
      $("result-icon").className="round "+(missed?"timeout":ans.correct?"good":"miss");
      $("result-icon").innerHTML=icon(missed?"clock":ans.correct?"check":"close");
      $("headline").textContent=ans?.correct?"Правильно!":ans?.choice==null?"Время вышло":"В этот раз мимо";
      $("bonus").textContent=ans?.correct?"+"+pointsLabel(ans.points):"";
      $("total").textContent=pointsLabel(me.score)+" за игру";
      $("mistake").hidden=missed||ans.correct;
      $("incorrect").replaceChildren();
      if(!$("mistake").hidden) $("incorrect").appendChild(answerOption(q,ans.choice,{revealed:true}));
      $("correct").replaceChildren(answerOption(q,q.a,{revealed:true}));
      extras(document.querySelector("#result .extra"),id);
      if(ans?.correct&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
        for(let i=0;i<20;i++){
          const bit=document.createElement("i");
          bit.className="confetti";bit.style.background=["#f47f99","#ffda80","#aea5ff","#85cabb"][i%4];
          bit.style.left=(Math.random()*96)+"%";bit.style.animationDelay=Math.random()*.32+"s";
          document.body.appendChild(bit);setTimeout(()=>bit.remove(),1800);
        }
      }
    }
  }
  if(section==="question") paintVote();
  if(section==="result") ranking(document.querySelector("#result .ranking"),s.players,pid,5);
  if(section==="final"){
    $("position").textContent="У тебя "+(sorted(s.players).findIndex(([k])=>k===pid)+1)+"-е место!";
    ranking(document.querySelector("#final .ranking"),s.players,pid);
  }
}
function acceptedChoice(s){
  return s.players[pid].answers?.[s.questionIds[s.currentQuestion]]?.choice;
}
function paintVote(){
  const accepted=acceptedChoice(roomState);
  const selected=accepted??pendingChoice;
  $("points").textContent=accepted!=null?"Ответ принят":pendingChoice!=null?"Отправляем…":pointsLabel(roomState.players[pid].score);
  $("question").querySelectorAll(".opt").forEach((el,i)=>{
    el.setAttribute("aria-pressed",String(i===selected));
  });
  tick();
}
function tick(){
  const s=roomState;
  const remaining=paintTime(s);
  $("pause-notice").hidden=!s.paused;
  const locked=pendingChoice!=null||acceptedChoice(s)!=null||s.paused||remaining<=0;
  $("question").querySelectorAll(".opt").forEach(el=>el.disabled=locked);
}
async function answer(choice){
  if(pendingChoice!=null||roomState.paused||roomState.status!=="question"||acceptedChoice(roomState)!=null||elapsed(roomState)>=QUESTION_TIME_LIMIT*1000) return;
  pendingChoice=choice;paintVote();
  const id=roomState.questionIds[roomState.currentQuestion];
  try{
    const saved=await room.transaction(s=>{
      if(!s||s.status!=="question"||s.paused||s.questionIds[s.currentQuestion]!==id||elapsed(s)>=QUESTION_TIME_LIMIT*1000) return;
      const p=s.players[pid];
      p.answers??={};
      if(p.answers[id]) return;
      p.answers[id]={choice,answeredAt:stamp()};return s;
    },undefined,false);
    if(!saved.committed&&active==="question-"+id){pendingChoice=null;paintVote();}
  }catch{
    if(active==="question-"+id){pendingChoice=null;paintVote();gameError();}
  }
}
if(/^\d{4}$/.test(code)) joinRoom();
