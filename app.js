let n='Guest',w;
const m=document.getElementById('m'),t=document.getElementById('t');
const themeEl=document.getElementById('cTheme'),fontEl=document.getElementById('cFont');
let prefs={theme:'light',font:'baskerville',size:16};
try{Object.assign(prefs,JSON.parse(localStorage.getItem('prefs')||'{}'));}catch(e){}

function applyPrefs(){
  document.body.dataset.theme=prefs.theme;
  document.body.dataset.font=prefs.font;
  document.documentElement.style.setProperty('--size',prefs.size+'px');
  themeEl.value=prefs.theme;fontEl.value=prefs.font;
  document.getElementById('szv').textContent=prefs.size;
  try{localStorage.setItem('prefs',JSON.stringify(prefs));}catch(e){}
}
themeEl.onchange=()=>{prefs.theme=themeEl.value;applyPrefs();};
fontEl.onchange=()=>{prefs.font=fontEl.value;applyPrefs();};
function sz(d){prefs.size=Math.min(30,Math.max(12,prefs.size+d));applyPrefs();}
applyPrefs();

const bw=document.getElementById('bubbles');
for(let i=0;i<10;i++){
  const b=document.createElement('div');b.className='bub';
  const s=30+Math.random()*80;
  b.style.cssText='width:'+s+'px;height:'+s+'px;left:'+Math.random()*92+'%;animation-duration:'+(10+Math.random()*12)+'s;animation-delay:-'+Math.random()*15+'s';
  bw.appendChild(b);
}

function togglePanel(){
  const p=document.getElementById('panel');
  p.style.display=p.style.display==='flex'?'none':'flex';
}
function go(){
  const name=document.getElementById('nm').value.trim();
  if(!name){
    const nm=document.getElementById('nm');
    document.getElementById('err').textContent='Please enter your name to join';
    nm.classList.add('bad');nm.focus();
    return;
  }
  n=name;
  document.getElementById('join').style.display='none';
  document.getElementById('chat').style.display='flex';
  w=new WebSocket('ws://'+location.host);
  w.onmessage=e=>{
    const d=JSON.parse(e.data);
    const x=document.createElement('div');
    x.className='b'+(d.n===n?' me':'');
    const s=document.createElement('small');s.textContent=d.n;
    const p=document.createElement('span');p.textContent=d.t;
    x.append(s,p);m.appendChild(x);m.scrollTop=m.scrollHeight;
  };
}
function s(){if(!t.value||!w)return;w.send(JSON.stringify({n:n,t:t.value}));t.value='';}
t.onkeydown=e=>{if(e.key==='Enter')s();};
document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('button');if(!b)return;
  b.classList.remove('wobble');b.classList.add('down');
  const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2;
  const rp=document.createElement('span');rp.className='ripple';
  rp.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
  b.appendChild(rp);setTimeout(()=>rp.remove(),700);
});
function release(e){
  const b=e.target.closest&&e.target.closest('button');if(!b)return;
  b.classList.remove('down');b.classList.add('wobble');
  setTimeout(()=>b.classList.remove('wobble'),600);
}
const wv=document.createElement('div');wv.id='waves';document.body.appendChild(wv);

document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('button');
  if(b){
    b.classList.remove('wobble','slosh');b.classList.add('down');
    void b.offsetWidth;
    b.classList.add('slosh');
    setTimeout(()=>b.classList.remove('slosh'),1200);
    const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2;
    for(let i=0;i<3;i++){
      const rp=document.createElement('span');rp.className='ripple';
      rp.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px;animation-delay:'+(i*.18)+'s';
      b.appendChild(rp);setTimeout(()=>rp.remove(),1200);
    }
    return;
  }
  if(e.target.closest('input,select,.b,#panel'))return;
  for(let i=0;i<3;i++){
    const ring=document.createElement('div');ring.className='wring';
    ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px';
    ring.style.animationDelay=(i*.22)+'s';
    wv.appendChild(ring);setTimeout(()=>ring.remove(),2200);
  }
});
function release(e){
  const b=e.target.closest&&e.target.closest('button');if(!b)return;
  b.classList.remove('down');b.classList.add('wobble');
  setTimeout(()=>b.classList.remove('wobble'),600);
}
document.addEventListener('pointerup',release);
document.addEventListener('pointercancel',release);
document.getElementById('nm').addEventListener('input',()=>{
  document.getElementById('err').textContent='';
  document.getElementById('nm').classList.remove('bad');
});
document.getElementById('nm').addEventListener('keydown',e=>{if(e.key==='Enter')go();});