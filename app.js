const API="https://biquote.io/api";
const $=id=>document.getElementById(id);
let timeframe="1m";
function fmt(n,d=2){return Number.isFinite(Number(n))?Number(n).toFixed(d):"—"}
function timePK(){return new Intl.DateTimeFormat("en-PK",{timeZone:"Asia/Karachi",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date())}
function setConnection(ok){$("connection").textContent=ok?"API REACHABLE":"API ERROR";$("connection").className="pill "+(ok?"good":"bad")}
async function getJSON(url){const r=await fetch(url,{cache:"no-store"});if(!r.ok)throw new Error("HTTP "+r.status);return r.json()}
async function loadQuote(){
 try{
  const q=await getJSON(`${API}/XAUUSD`);
  const age=Number(q.quoteAgeSeconds||0), stale=Boolean(q.stale)||age>300||q.marketState==="closed";
  $("price").textContent=fmt(q.mid??((Number(q.bid)+Number(q.ask))/2),2);
  $("bid").textContent=fmt(q.bid,2);$("ask").textContent=fmt(q.ask,2);$("spread").textContent=fmt(q.spread,3);
  $("source").textContent="Source: "+(q.source||"Unknown");
  $("quoteTime").textContent="Quote: "+(q.timestamp?new Date(q.timestamp).toLocaleString():"Unknown");
  $("marketState").textContent=stale?"MARKET CLOSED / STALE":"LIVE QUOTE";
  $("marketState").className="pill "+(stale?"warn":"good");
  $("quoteNote").textContent=stale?`Last known price only. Quote age: ${Math.floor(age/3600)}h ${Math.floor((age%3600)/60)}m. Live trading signals are disabled until a fresh quote arrives.`:"Fresh quote received. This is an indicative third-party feed, not your Exness execution price.";
  setConnection(true);
 }catch(e){setConnection(false);$("marketState").textContent="NO FRESH DATA";$("marketState").className="pill bad";$("quoteNote").textContent="Could not retrieve quote: "+e.message+". No trading signal will be generated."}
}
async function loadCandles(){
 $("candleStatus").textContent="Loading "+timeframe+" candles…";
 try{
  const data=await getJSON(`${API}/XAUUSD/ohlc?interval=${timeframe}&limit=12`);
  const bars=Array.isArray(data.bars)?data.bars:[];
  $("candleCount").textContent=bars.length+" bars";
  if(!bars.length){$("candles").textContent="No candle data available.";return}
  $("candles").innerHTML='<div class="candle head"><span>Time UTC</span><span>Open</span><span>High</span><span>Low</span><span>Close</span></div>'+bars.slice().reverse().map(b=>{
   const cls=Number(b.close)>=Number(b.open)?"up":"down";
   const t=b.openTime?new Date(b.openTime).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"—";
   return `<div class="candle ${cls}"><span>${t}${b.isOpen?" OPEN":""}</span><span>${fmt(b.open)}</span><span>${fmt(b.high)}</span><span>${fmt(b.low)}</span><span>${fmt(b.close)}</span></div>`
  }).join("");
  $("candleStatus").textContent="Candles loaded · "+timeframe.toUpperCase();
 }catch(e){$("candleStatus").textContent="Candle feed unavailable";$("candles").textContent=e.message}
}
$("timeframes").addEventListener("click",e=>{const b=e.target.closest("button[data-tf]");if(!b)return;timeframe=b.dataset.tf;document.querySelectorAll("[data-tf]").forEach(x=>x.classList.toggle("active",x===b));loadCandles()});
function updateClock(){
 $("pkTime").textContent=timePK();
 const h=Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Karachi",hour:"2-digit",hourCycle:"h23"}).format(new Date()));
 $("session").textContent=h>=5&&h<13?"Asia":h>=13&&h<18?"London (approx.)":h>=18&&h<22?"New York (approx.)":"Off-session";
}
$("notify").addEventListener("change",async e=>{if(e.target.checked&&"Notification"in window){const p=await Notification.requestPermission();if(p!=="granted")e.target.checked=false;}});
$("testNotify").addEventListener("click",()=>{if("Notification"in window&&Notification.permission==="granted")new Notification("Gold Monitor",{body:"Test notification received."});else alert("Enable notifications first and allow browser permission.")});
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
loadQuote();loadCandles();updateClock();setInterval(loadQuote,30000);setInterval(updateClock,1000);