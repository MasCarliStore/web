function setToken(t){ localStorage.setItem("token", t || ""); }
function getToken(){ return localStorage.getItem("token") || ""; }

async function apiGet(url){
  const r = await fetch(url, { headers: { Authorization: "Bearer " + getToken() } });
  const j = await r.json().catch(()=> ({}));
  if(!r.ok) throw new Error(j.message || "Error");
  return j;
}

async function apiPost(url, body){
  const r = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type":"application/json",
      Authorization: "Bearer " + getToken()
    },
    body: JSON.stringify(body||{})
  });
  const j = await r.json().catch(()=> ({}));
  if(!r.ok) throw new Error(j.message || "Error");
  return j;
}

function rupiah(n){
  return Number(n||0).toLocaleString("id-ID");
}

function normalizePhoneInput(s){
  let wa = String(s||"").replace(/[^\d]/g,"");
  if(wa.startsWith("0")) wa = "62" + wa.slice(1);
  if(!wa.startsWith("62")) wa = "62" + wa;
  return wa;
}