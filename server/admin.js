// Tiny inbox page. The admin token is typed in and kept only in this browser tab's sessionStorage.
export const adminPage = () => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Portfolio inbox</title>
<style>
:root{--bg:#131211;--panel:#1a1918;--line:#2b2927;--ink:#ecebe9;--mute:#a9a5a0;--red:#ef4444}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,Segoe UI,Arial,sans-serif}
main{max-width:860px;margin:auto;padding:28px 16px}h1{font-size:22px;margin:0 0 4px}p.m{color:var(--mute);margin:0 0 18px}
form{display:flex;gap:8px;margin-bottom:18px}input{flex:1;background:var(--panel);border:1px solid var(--line);color:var(--ink);padding:10px}
button{background:var(--red);color:#fff;border:0;padding:10px 16px;cursor:pointer}article{border:1px solid var(--line);background:var(--panel);padding:14px 16px;margin-bottom:10px}
article.unread{border-left:3px solid var(--red)}.h{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:baseline}.h b{font-size:16px}
.t{font:12px ui-monospace,monospace;color:var(--mute)}.tag{font:11px ui-monospace,monospace;color:var(--red);text-transform:uppercase}
pre{white-space:pre-wrap;font:inherit;margin:10px 0 8px}a{color:#f87171}.row{display:flex;gap:12px;font-size:13px}.row button{padding:4px 10px;font-size:12px;background:transparent;border:1px solid var(--line);color:var(--mute)}
</style></head><body><main>
<h1>Portfolio inbox</h1><p class="m">Messages sent through the contact form on turjo-portfolio.onrender.com.</p>
<form id="f"><input id="k" type="password" placeholder="Admin token" autocomplete="current-password"><button>Open</button></form>
<div id="out"></div></main>
<script>
const out=document.getElementById('out'),k=document.getElementById('k');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function load(){const t=sessionStorage.getItem('t');if(!t)return;out.textContent='Loading…';
const r=await fetch('/api/messages',{headers:{Authorization:'Bearer '+t}});
if(!r.ok){out.textContent='Wrong token.';sessionStorage.removeItem('t');return}
const {messages}=await r.json();
out.innerHTML=messages.length?messages.map(m=>'<article class="'+(m.read?'':'unread')+'"><div class="h"><b>'+esc(m.name)+'</b><a href="mailto:'+esc(m.email)+'?subject=Re: '+encodeURIComponent(m.subject)+'">'+esc(m.email)+'</a><span class="tag">'+esc(m.topic)+'</span><span class="t">'+new Date(m.createdAt).toLocaleString()+(m.emailed?' · emailed':' · not emailed')+'</span></div><div class="t" style="margin-top:4px">'+esc(m.subject)+'</div><pre>'+esc(m.message)+'</pre><div class="row"><button data-id="'+esc(m.id)+'" data-r="'+(!m.read)+'">Mark as '+(m.read?'unread':'read')+'</button></div></article>').join(''):'<p class="m">No messages yet.</p>';}
document.getElementById('f').onsubmit=e=>{e.preventDefault();sessionStorage.setItem('t',k.value);k.value='';load()};
out.onclick=async e=>{const b=e.target.closest('button[data-id]');if(!b)return;
await fetch('/api/messages/'+encodeURIComponent(b.dataset.id),{method:'PATCH',headers:{Authorization:'Bearer '+sessionStorage.getItem('t'),'Content-Type':'application/json'},body:JSON.stringify({read:b.dataset.r==='true'})});load()};
load();
</script></body></html>`;
