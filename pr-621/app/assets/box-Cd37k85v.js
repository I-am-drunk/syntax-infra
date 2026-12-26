import{T as w,c as b}from"./run-CMQe8wAA.js";const h={late:w,halted:{name:"Halted",message:"",line:null},failed:{name:"NoRunner",message:"This browser did not let the code run. Reload the page and try again. If it happens again, update your browser.",line:null}};function R(e){const t=[],a=[];return{printed:t,tests:a,watch:{...e,onStep(r){typeof r.line=="string"&&t.push(r.line),r.test&&a.push(r.test),e.onStep?.(r)}}}}const S=(e,{printed:t,tests:a})=>"done"in e?b(e.done):{printed:t,more:!1,stopped:h[e.cut],tests:a},g=3e4,k=700,y=`
const answer = self.postMessage.bind(self)
let run = null, stays = false
const hear = event => {
  const { boot, keeps, parts, job, limit } = event.data
  if (boot) {
    stays = keeps
    for (const name of ['postMessage', 'fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'WebTransport', 'importScripts', 'indexedDB', 'caches',
      'BroadcastChannel', 'Worker', 'setTimeout', 'setInterval', 'requestAnimationFrame', 'close', 'navigator', 'location']) {
      for (let at = self; at; at = Object.getPrototypeOf(at)) { try { delete at[name] } catch {} }
    }
    Promise.resolve(parts).then((0, eval)(boot)).then(made => { run = made; answer({ ready: true }) }, error => answer({ failed: String(error && error.stack || error) }))
    return
  }
  if (!stays) removeEventListener('message', hear)
  const until = Date.now() + limit
  Promise.resolve().then(() => run(job, step => answer({ step }), () => Date.now() > until)).then(done => answer({ done }), error => answer({ failed: String(error && error.stack || error) }))
}
addEventListener('message', hear)
`,v=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:">
<script>
const url = URL.createObjectURL(new Blob([${JSON.stringify(y).replaceAll("<","\\u003c")}], { type: 'text/javascript' }))
const kits = {}
const start = kit => {
  const worker = new Worker(url)
  const ready = new Promise((resolve, reject) => {
    worker.onmessage = ({ data }) => data.ready ? resolve(worker) : reject(new Error(data.failed))
    worker.onerror = event => reject(new Error(event.message))
  })
  worker.postMessage({ boot: kit.boot, keeps: kit.keeps, parts: kit.parts })
  ready.catch(() => {})
  return kit.next = { worker, ready }
}
const compiled = async parts => Object.fromEntries(await Promise.all(Object.entries(parts).map(async ([name, bytes]) => [name, name.endsWith('.wasm') ? await WebAssembly.compile(bytes) : bytes])))
onmessage = async ({ data, ports: [port] }) => {
  if (data.kit) {
    try {
      const kit = kits[data.kit] = { boot: data.boot, keeps: data.keeps, parts: await compiled(data.parts) }
      await start(kit).ready
      port.postMessage({ ready: true })
    } catch (error) { port.postMessage({ failed: String(error && error.stack || error) }) }
    return
  }
  const kit = kits[data.use], mine = kit.next || start(kit)
  let over = false
  const leave = clean => {
    if (over) return
    over = true
    if (!(kit.keeps && clean)) { mine.worker.terminate(); if (kit.next === mine) kit.next = null }
    if (!kit.next) start(kit)
  }
  if (!kit.keeps) kit.next = null
  // Pressed again before the last word of a run: the worker that is waiting is cut off as well.
  port.onmessage = () => leave(false)
  try { await mine.ready } catch (error) { leave(false); port.postMessage({ failed: String(error) }); return }
  if (over) return
  mine.worker.onmessage = heard => {
    port.postMessage(heard.data)
    if ('done' in heard.data || heard.data.failed) leave('done' in heard.data)
  }
  mine.worker.onerror = event => { port.postMessage({ failed: event.message }); leave(false) }
  port.postMessage({ began: true })
  mine.worker.postMessage({ job: data.job, limit: data.limit }, data.job.moves || [])
}
<\/script>`;let M=null;const m=()=>M??=new Promise(e=>{const t=document.createElement("iframe");t.setAttribute("sandbox","allow-scripts"),t.setAttribute("aria-hidden","true"),t.title="Runs the code",t.tabIndex=-1,t.style.display="none",t.srcdoc=v,t.onload=()=>e(t),document.body.append(t)}),u=new Map;function E(e,t){const a=u.get(e.name);if(a)return a;const r=(async()=>{const[i,c]=await Promise.all([m(),e.parts(t)]),{port1:s,port2:p}=new MessageChannel;await new Promise((l,d)=>{s.onmessage=({data:o})=>o.failed?d(new Error(o.failed)):l(),i.contentWindow.postMessage({kit:e.name,boot:e.boot,keeps:e.keeps,parts:c},"*",[p,...Object.values(c)])}).finally(()=>s.close())})();return u.set(e.name,r),r.catch(()=>u.delete(e.name)),r}async function T(e,t,{limit:a,onStep:r,signal:i}){await E(e);const c=await m(),{port1:s,port2:p}=new MessageChannel;return new Promise(l=>{let d=0;const o=n=>{window.clearTimeout(d),i?.removeEventListener("abort",f),"cut"in n&&s.postMessage("stop"),s.close(),l(n)},f=()=>o({cut:"halted"});if(d=window.setTimeout(()=>o({cut:"failed"}),g),s.onmessage=({data:n})=>{n.began?(window.clearTimeout(d),d=window.setTimeout(()=>o({cut:"late"}),a+k)):n.failed!==void 0?o({cut:"failed"}):"done"in n?o({done:n.done}):r?.(n.step)},i?.aborted)return f();i?.addEventListener("abort",f),c.contentWindow.postMessage({use:e.name,job:t,limit:a},"*",[p])})}async function x(e,t,a){const r=await fetch(e);if(!r.ok)throw new Error(`${e} did not arrive (${r.status})`);if(!a||!r.body)return r.arrayBuffer();const i=r.body.getReader(),c=[];let s=0;for(;;){const{done:p,value:l}=await i.read();if(p)break;c.push(l),s+=l.length,a(Math.min(1,s/t))}return new Blob(c).arrayBuffer()}export{S as a,x as f,R as g,T as r,E as s};
