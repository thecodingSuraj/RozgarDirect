const BASE='http://localhost:8080/api';
export const currentUser=()=>JSON.parse(localStorage.getItem('rd_user')||'null');
export async function api(path,opts={}){const token=localStorage.getItem('rd_token');const r=await fetch(BASE+path,{...opts,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...(opts.headers||{})}});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||d.message||`Request failed (${r.status})`);return d;}
