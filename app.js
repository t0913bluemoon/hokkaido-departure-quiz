const DATA=[
{name:"小幌",reading:"こぼろ",route:"室蘭本線",dirs:[["長万部方面",["08:35","15:06","17:39","20:21"]],["東室蘭方面",["15:46","19:55"]]]},
{name:"糠南",reading:"ぬかなん",route:"宗谷本線",dirs:[["稚内方面",["06:30","10:06","18:04"]],["名寄方面",["06:47","12:09","19:41"]]]},
{name:"山崎",reading:"やまさき",route:"函館本線",dirs:[["長万部方面",["07:35","10:30","14:27","17:30","19:44","22:06"]],["函館方面",["06:57","09:35","14:00","16:44"]]]}
,{name:"赤井川",reading:"あかいがわ",route:"函館本線",dirs:[["函館方面",["06:43","10:43","12:16","14:31","16:37"]]]},
{name:"比羅夫",reading:"ひらふ",route:"函館本線",dirs:[["倶知安・小樽方面",["06:46","07:29","09:04","11:34","16:08","18:03","21:28"]]]},
{name:"瑞穂",reading:"みずほ",route:"宗谷本線",dirs:[["旭川方面",["06:59","11:15","17:39","19:36"]],["名寄・稚内方面",["07:23","09:19","15:14","18:01"]]]},
{name:"栗丘",reading:"くりおか",route:"室蘭本線",dirs:[["苫小牧方面",["06:15","09:20","13:21","15:23","16:53","19:56","21:50"]],["岩見沢方面",["06:32","07:21","09:53","14:33","18:32","21:02","22:34"]]]}
,{name:"昆布盛",reading:"こんぶもり",route:"根室本線",dirs:[["釧路方面",["08:43","11:28","13:52","16:26","19:17"]],["根室方面",["10:37","15:43","18:29","22:06"]]]},
{name:"渡島沼尻",reading:"おしまぬまじり",route:"函館本線",dirs:[["函館方面",["06:08","06:33","08:27","15:17","16:29","18:17","20:33"]],["森・長万部方面",["07:16","15:41","18:35","20:15","21:32"]]]},
{name:"下沼",reading:"しもぬま",route:"宗谷本線",dirs:[["稚内方面",["07:06","11:04","18:47"]],["名寄方面",["06:17","11:25","19:09","21:12"]]]}
,{name:"鹿部",reading:"しかべ",route:"函館本線",dirs:[["函館方面",["06:17","06:43","08:36","15:31","16:39","18:26","20:42"]],["森・長万部方面",["07:07","15:31","18:26","20:03","21:20"]]]}
];
let q=1,score=0,current=null;
const $=id=>document.getElementById(id);
const toMin=t=>{const[a,b]=t.split(":").map(Number);return a*60+b};
const fmt=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function makeQuestion(){
  const st=DATA[Math.floor(Math.random()*DATA.length)];
  const [dir,times]=st.dirs[Math.floor(Math.random()*st.dirs.length)];
  const idx=Math.floor(Math.random()*times.length);
  const answer=times[idx];
  const prev=idx>0?toMin(times[idx-1]):toMin(answer)-180;
  const nowMin=Math.max(300,prev+15+Math.floor(Math.random()*Math.max(20,toMin(answer)-prev-30)));
  const now=fmt(Math.min(nowMin,toMin(answer)-5));
  const decoys=new Set();
  while(decoys.size<3){
    const d=[-95,-65,-40,-25,25,40,65,95,130][Math.floor(Math.random()*9)];
    const t=toMin(answer)+d;
    if(t>toMin(now)&&t<1440&&!times.includes(fmt(t)))decoys.add(fmt(t));
  }
  current={st,dir,times,answer,now,choices:shuffle([answer,...decoys])};
}
function render(){
  $("q-label").textContent=`第${q}問 / 10`;$("score-label").textContent=`正解 ${score}`;
  $("question").innerHTML=`<div class="station">${current.st.name}駅</div><p>${current.st.reading}・${current.st.route}<br>いま <b>${current.now}</b>。${current.dir}の次の列車は？</p>`;
  $("choices").innerHTML=current.choices.map(t=>`<button type="button" data-t="${t}">${t}</button>`).join("");
  $("result").hidden=true;$("btn-next").hidden=true;$("btn-again").hidden=true;
  document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>answer(b));
}
function answer(btn){
  const ok=btn.dataset.t===current.answer;
  if(ok)score++;
  document.querySelectorAll("[data-t]").forEach(b=>{b.disabled=true;if(b.dataset.t===current.answer)b.classList.add("correct");else if(b===btn)b.classList.add("wrong")});
  const wait=toMin(current.answer)-toMin(current.now);
  $("result").hidden=false;
  $("result").innerHTML=`<b>${ok?"正解！":"残念…"}</b> 次は ${current.answer} 発（あと${Math.floor(wait/60)}時間${wait%60}分）。<br>${current.dir}は1日${current.times.length}本：${current.times.join(" / ")}`;
  $("score-label").textContent=`正解 ${score}`;
  if(q<10)$("btn-next").hidden=false;
  else{$("btn-again").hidden=false;$("result").innerHTML+=`<br><b>結果 ${score} / 10問正解</b>`}
}
$("btn-next").onclick=()=>{q++;makeQuestion();render()};
$("btn-again").onclick=()=>{q=1;score=0;makeQuestion();render()};
makeQuestion();render();