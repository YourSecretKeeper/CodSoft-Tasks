const form=document.querySelector("#taskForm"), input=document.querySelector("#taskInput"), list=document.querySelector("#taskList"), search=document.querySelector("#searchInput"), filter=document.querySelector("#filterSelect");
let tasks=JSON.parse(localStorage.getItem("daylist-tasks")||"[]");
document.querySelector("#today").textContent=new Intl.DateTimeFormat("en",{weekday:"long",month:"long",day:"numeric"}).format(new Date());
function save(){localStorage.setItem("daylist-tasks",JSON.stringify(tasks));render()}
function render(){
 const q=search.value.trim().toLowerCase(), mode=filter.value;
 const visible=tasks.filter(t=>t.text.toLowerCase().includes(q)&&(mode==="all"||(mode==="completed"?t.done:!t.done)));
 list.innerHTML="";
 visible.forEach(t=>{
  const li=document.createElement("li");li.className="task"+(t.done?" done":"");
  const check=document.createElement("input");check.type="checkbox";check.checked=t.done;check.setAttribute("aria-label","Mark task complete");check.addEventListener("change",()=>{t.done=check.checked;save()});
  const label=document.createElement("label");label.textContent=t.text;
  const del=document.createElement("button");del.type="button";del.textContent="×";del.setAttribute("aria-label","Delete task");del.addEventListener("click",()=>{tasks=tasks.filter(x=>x.id!==t.id);save()});
  li.append(check,label,del);list.append(li);
 });
 document.querySelector("#totalCount").textContent=tasks.length;
 document.querySelector("#pendingCount").textContent=tasks.filter(t=>!t.done).length;
 document.querySelector("#completedCount").textContent=tasks.filter(t=>t.done).length;
 document.querySelector("#emptyState").classList.toggle("hidden",visible.length>0);
}
form.addEventListener("submit",e=>{e.preventDefault();const text=input.value.trim();if(!text)return;tasks.unshift({id:crypto.randomUUID(),text,done:false});input.value="";save();input.focus()});
search.addEventListener("input",render);filter.addEventListener("change",render);render();
