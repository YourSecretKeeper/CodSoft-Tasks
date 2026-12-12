const form=document.querySelector("#transactionForm"),list=document.querySelector("#transactionList"),filter=document.querySelector("#categoryFilter");
let entries=JSON.parse(localStorage.getItem("pocket-transactions")||"[]");
document.querySelector("#date").value=new Date().toISOString().slice(0,10);
document.querySelector("#monthLabel").textContent=new Intl.DateTimeFormat("en",{month:"long",year:"numeric"}).format(new Date());
const money=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"}).format(n);
function render(){
 const income=entries.filter(x=>x.type==="income").reduce((s,x)=>s+x.amount,0),expense=entries.filter(x=>x.type==="expense").reduce((s,x)=>s+x.amount,0);
 document.querySelector("#income").textContent=money(income);document.querySelector("#expenses").textContent=money(expense);document.querySelector("#balance").textContent=money(income-expense);
 const shown=entries.filter(x=>filter.value==="all"||x.category===filter.value);list.innerHTML="";
 shown.forEach(x=>{const li=document.createElement("li");li.className="transaction";const symbol=document.createElement("span");symbol.className="symbol";symbol.textContent=x.type==="income"?"↙":"↗";const details=document.createElement("div");details.className="details";const title=document.createElement("strong");title.textContent=x.description;const meta=document.createElement("small");meta.textContent=`${x.category} · ${x.date}`;details.append(title,meta);const value=document.createElement("span");value.className="value";value.style.color=x.type==="income"?"#548a58":"#c16c5b";value.textContent=(x.type==="income"?"+":"−")+money(x.amount);const del=document.createElement("button");del.textContent="×";del.setAttribute("aria-label","Delete transaction");del.addEventListener("click",()=>{entries=entries.filter(y=>y.id!==x.id);save()});li.append(symbol,details,value,del);list.append(li)});
 document.querySelector("#empty").classList.toggle("hidden",shown.length>0);
}
function save(){localStorage.setItem("pocket-transactions",JSON.stringify(entries));render()}
form.addEventListener("submit",e=>{e.preventDefault();const description=document.querySelector("#description").value.trim(),amount=Number(document.querySelector("#amount").value),date=document.querySelector("#date").value;if(!description||!Number.isFinite(amount)||amount<=0||!date)return;entries.unshift({id:crypto.randomUUID(),description,amount,type:document.querySelector("#type").value,category:document.querySelector("#category").value,date});form.reset();document.querySelector("#date").value=new Date().toISOString().slice(0,10);save()});
filter.addEventListener("change",render);render();
