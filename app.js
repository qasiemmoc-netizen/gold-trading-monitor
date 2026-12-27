const $=s=>document.querySelector(s);
const master=$("#master"), children=[...document.querySelectorAll(".child")];
function applyMaster(){children.forEach(x=>{x.disabled=!master.checked;x.closest(".line").style.opacity=master.checked?"1":".45";});}
master.addEventListener("change",()=>{localStorage.setItem("gold_master",master.checked);applyMaster();});
children.forEach((x,i)=>x.addEventListener("change",()=>localStorage.setItem("gold_child_"+i,x.checked)));
if(localStorage.getItem("gold_master")!==null)master.checked=localStorage.getItem("gold_master")==="true";
children.forEach((x,i)=>{const v=localStorage.getItem("gold_child_"+i);if(v!==null)x.checked=v==="true";});
applyMaster();
$("#today").textContent=new Intl.DateTimeFormat("en-PK",{dateStyle:"medium"}).format(new Date());
$("#connection").textContent=navigator.onLine?"Online":"Offline";
addEventListener("online",()=>$("#connection").textContent="Online");
addEventListener("offline",()=>$("#connection").textContent="Offline");
let installPrompt=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#installBtn").hidden=false;});
$("#installBtn").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#installBtn").hidden=true;});
if(matchMedia("(display-mode: standalone)").matches)$("#installHelp").textContent="Gold Monitor is running as an installed app.";
$("#testNotification").addEventListener("click",async()=>{
 const status=$("#notificationStatus");
 if(!master.checked){status.textContent="All notifications are switched off.";return;}
 if(!("Notification" in window)){status.textContent="This browser does not support notifications.";return;}
 let p=Notification.permission;if(p==="default")p=await Notification.requestPermission();
 if(p==="granted"){new Notification("Gold Monitor",{body:"Test notification only. Live trading alerts are not connected yet."});status.textContent="Test notification sent.";}
 else status.textContent="Permission not granted. Enable notifications for this site in Chrome and Android settings.";
});
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");}));
if("serviceWorker" in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{});
