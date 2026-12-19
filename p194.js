/* ===== p194：音效與動畫 ===== */
const SFX194=(()=>{let ac=null,last=0;
const on=()=>{try{return localStorage.getItem('lifesim_snd')==='1'}catch(e){return false}};
const ctx=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}catch(e){return null}};
function tone(f,t0,d,o){const a=ctx();if(!a)return;const g=a.createGain(),s=a.createOscillator();s.type=(o&&o.w)||'sine';s.frequency.setValueAtTime(f,a.currentTime+t0);if(o&&o.to)s.frequency.exponentialRampToValueAtTime(o.to,a.currentTime+t0+d);const v=(o&&o.v)||.05,T=a.currentTime+t0;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+.012);g.gain.exponentialRampToValueAtTime(.0001,T+d);s.connect(g);g.connect(a.destination);s.start(T);s.stop(T+d+.02)}
const P={
 tap:()=>tone(520,0,.05,{v:.025,w:'triangle'}),
 age:()=>{tone(392,0,.09,{w:'triangle'});tone(523,.08,.12,{w:'triangle'})},
 good:()=>{tone(587,0,.1);tone(784,.09,.16)},
 bad:()=>{tone(220,0,.18,{w:'sawtooth',v:.035,to:150})},
 money:()=>{tone(1319,0,.06,{v:.04});tone(1760,.06,.14,{v:.04})},
 ach:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.18,{v:.05}))},
 open:()=>tone(330,0,.08,{w:'triangle',v:.03,to:440}),
 flip:()=>{tone(300,0,.07,{w:'square',v:.02,to:700});tone(900,.07,.12,{v:.035})},
 end:()=>{[392,330,262,196].forEach((f,i)=>tone(f,i*.22,.4,{w:'triangle',v:.05}))},
 birth:()=>{[523,659,784].forEach((f,i)=>tone(f,i*.1,.22,{w:'triangle'}))}
};
return{on,play(n,gap){try{if(!on())return;const t=Date.now();if(gap&&t-last<gap)return;last=t;P[n]&&P[n]()}catch(e){}}}})();
if(localStorage.getItem('lifesim_snd')===null&&!localStorage.getItem('lifesim_snd194')){try{localStorage.setItem('lifesim_snd','1');localStorage.setItem('lifesim_snd194','1')}catch(e){}}
beep177=function(f,d,v){SFX194.play('tap')};
try{document.addEventListener('click',e=>{const t=e.target&&e.target.closest&&e.target.closest('button,.btn,.tile,.tab,[data-a]');if(!t)return;
 if(t.id==='ageBtn')return;
 if(t.getAttribute('data-a')==='bb:open'){SFX194.play('flip');const c=t.closest('.bb192')||t;c.classList.remove('flip194');void c.offsetWidth;c.classList.add('flip194');return}
 if(t.classList.contains('p')||t.id==='go'){t.classList.add('press194');setTimeout(()=>t.classList.remove('press194'),180)}
 SFX194.play('tap',40)},true)}catch(e){}
const _tt194=toast;toast=function(t){const r=_tt194.apply(this,arguments);try{const s=String(t);if(/成就|解鎖/.test(s))SFX194.play('ach');const e=document.getElementById('toast');if(e){e.classList.remove('bump194');void e.offsetWidth;e.classList.add('bump194')}}catch(e){}return r};
const _ask194=ask;ask=function(){const r=_ask194.apply(this,arguments);try{SFX194.play('open');const p=document.getElementById('modalBody');if(p){p.classList.remove('pop194');void p.offsetWidth;p.classList.add('pop194')}}catch(e){}return r};
const _se194=showEnd;showEnd=function(){const r=_se194.apply(this,arguments);try{SFX194.play('end');const p=document.getElementById('modalBody');if(p){p.classList.add('endfade194')}}catch(e){}return r};
let PV194={age:null,money:null,n:0,st:{},id:null};
const cnt194=()=>{let n=0;for(const y of S.log)n+=y.lines.length;return n};
function cntUp194(el,from,to){try{if(RM194()||!el)return;const t0=performance.now(),D=600;const f=x=>{const k=Math.min(1,(x-t0)/D),v=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));el.textContent=money(v);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}catch(e){}}
const RM194=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};
const _rd194=render;render=function(){const r=_rd194.apply(this,arguments);try{if(!S)return r;
 const key=S.name+'|'+(S.gen||1);if(PV194.id!==key){PV194={age:S.age,money:S.money,n:cnt194(),st:{},id:key};STATS.forEach(([k])=>PV194.st[k]=S[k]);if(PV194.fresh!==0){}return r}
 const n=cnt194();let good=0,bad=0,money=0;
 if(n>PV194.n&&S.age>=PV194.age){const L=S.log[S.log.length-1].lines;for(const l of L.slice(-(n-PV194.n))){if(l.c==='good')good++;else if(l.c==='bad')bad++;if(/\$|元|萬|薪|獎金|中獎|賺|收入/.test(l.t||''))money++}}
 const aged=S.age>PV194.age;
 if(aged)SFX194.play('age');
 setTimeout(()=>{if(bad)SFX194.play('bad');else if(good)SFX194.play('good');if(money&&!bad)setTimeout(()=>SFX194.play('money'),230)},aged?160:0);
 const els=document.querySelectorAll('#stats .st');STATS.forEach(([k],i)=>{const d=S[k]-(PV194.st[k]==null?S[k]:PV194.st[k]);if(d&&els[i]){els[i].classList.add(d>0?'up194':'dn194');setTimeout(()=>els[i]&&els[i].classList.remove('up194','dn194'),900);const em=els[i].querySelector('em');if(em&&Math.abs(d)>=1){const f=document.createElement('i');f.className='fl194 '+(d>0?'u':'d');f.textContent=(d>0?'+':'')+d;els[i].appendChild(f);setTimeout(()=>f.remove(),1100)}}PV194.st[k]=S[k]});
 if(S.money!==PV194.money){const chips=document.querySelectorAll('#hSub .chip');const c=chips[chips.length-1];if(c&&PV194.money!=null){c.classList.add(S.money>PV194.money?'mu194':'md194');setTimeout(()=>c.classList.remove('mu194','md194'),900);if(Math.abs(S.money-PV194.money)>0&&!RM194())cntUp194(c,PV194.money,S.money)}}
 if(aged){const a=document.getElementById('hAn');if(a){a.classList.remove('age194');void a.offsetWidth;a.classList.add('age194')}}
 if(bad&&!RM194()){const m=document.getElementById('feed');if(m){m.classList.remove('shake194');void m.offsetWidth;m.classList.add('shake194')}}
 const lns=document.querySelectorAll('#feed .yr:last-child .ln');for(let i=Math.max(0,lns.length-(n-PV194.n));i<lns.length;i++){lns[i].style.animationDelay=((i-Math.max(0,lns.length-(n-PV194.n)))*90)+'ms';lns[i].classList.add('in194')}
 PV194.age=S.age;PV194.money=S.money;PV194.n=n}catch(e){}return r};
const _ss194=showStart;showStart=function(){const r=_ss194.apply(this,arguments);try{PV194.id=null}catch(e){}return r};
try{const st=document.createElement('style');st.textContent=`
@keyframes in194{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}
.ln.in194{animation:in194 .38s cubic-bezier(.2,.8,.2,1) both}
@keyframes up194{0%{background:color-mix(in srgb,var(--good) 28%,transparent)}100%{background:transparent}}
@keyframes dn194{0%{background:color-mix(in srgb,var(--bad) 28%,transparent)}100%{background:transparent}}
.st{position:relative;border-radius:10px}.st.up194{animation:up194 .9s ease-out}.st.dn194{animation:dn194 .9s ease-out}
@keyframes fl194{0%{opacity:0;transform:translateY(6px)}20%{opacity:1}100%{opacity:0;transform:translateY(-16px)}}
.fl194{position:absolute;right:6px;top:-2px;font-style:normal;font-weight:700;font-size:13px;pointer-events:none;animation:fl194 1.1s ease-out forwards}.fl194.u{color:var(--good)}.fl194.d{color:var(--bad)}
@keyframes mu194{0%,100%{transform:none}35%{transform:scale(1.14);box-shadow:0 0 0 4px color-mix(in srgb,var(--good) 30%,transparent)}}
@keyframes md194{0%,100%{transform:none}25%{transform:translateX(-3px)}50%{transform:translateX(3px)}75%{transform:translateX(-2px)}}
.chip.mu194{animation:mu194 .8s ease-out}.chip.md194{animation:md194 .5s ease-out}
@keyframes age194{0%{transform:translateY(8px) scale(.85);opacity:.3}60%{transform:scale(1.12)}100%{transform:none;opacity:1}}
#hAn.age194{display:inline-block;animation:age194 .5s cubic-bezier(.2,.9,.3,1.2)}
@keyframes shake194{0%,100%{transform:none}20%{transform:translateX(-4px)}40%{transform:translateX(4px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}
#feed.shake194{animation:shake194 .35s ease-out}
@keyframes pop194{0%{transform:translateY(24px) scale(.97);opacity:.2}100%{transform:none;opacity:1}}
#modalBody.pop194{animation:pop194 .3s cubic-bezier(.2,.8,.2,1)}
#modalBody.endfade194{animation:pop194 .9s ease-out}
@keyframes bump194{0%{transform:translateX(-50%) translateY(-14px) scale(.9);opacity:0}60%{transform:translateX(-50%) scale(1.05)}100%{transform:translateX(-50%);opacity:1}}
#toast.bump194{animation:bump194 .35s cubic-bezier(.2,.9,.3,1.2)}
@keyframes flip194{0%{transform:perspective(600px) rotateY(0)}50%{transform:perspective(600px) rotateY(90deg)}100%{transform:perspective(600px) rotateY(0)}}
.flip194{animation:flip194 .5s ease-in-out}
.btn,.tile,.tab{transition:transform .12s ease,filter .12s ease}.btn:active,.tile:active,.tab:active{transform:scale(.96)}
.btn.press194{animation:pop194 .18s ease-out}
#ageBtn:not(:disabled){animation:agepulse194 2.6s ease-in-out infinite}
@keyframes agepulse194{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--acc) 0%,transparent)}50%{box-shadow:0 0 0 7px color-mix(in srgb,var(--acc) 22%,transparent)}}
.tile,.card{animation:in194 .3s ease-out both}
@media (prefers-reduced-motion:reduce){.ln.in194,.fl194,#hAn.age194,#feed.shake194{animation:none!important}.fl194{display:none}}`;document.head.appendChild(st)}catch(e){}
