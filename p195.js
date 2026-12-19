/* ===== p195：主畫面常駐動畫小人（會走路、隨年齡換風景、對事件有反應） ===== */
const SC195={key:null,age:null,n:0,bad:0};
function sceneEl195(){let e=document.getElementById('scene195');if(e)return e;const f=document.getElementById('feed');if(!f||!f.parentNode)return null;
 e=document.createElement('div');e.id='scene195';e.innerHTML='<div class="sky195"><i class="cl195 c1"></i><i class="cl195 c2"></i><i class="sun195"></i></div><div class="far195"></div><div class="near195"></div><div class="gd195"></div><div class="who195"><div class="fig195"></div><div class="sh195"></div></div><div class="fx195"></div>';
 f.parentNode.insertBefore(e,f.nextSibling);return e}
const ITEM195=[
 /*0 嬰幼兒*/['<svg viewBox="0 0 40 40"><rect x="6" y="22" width="28" height="10" rx="4" fill="#e9b872"/><circle cx="14" cy="18" r="6" fill="#e58a8a"/><circle cx="26" cy="16" r="5" fill="#8ab6e5"/></svg>','<svg viewBox="0 0 40 40"><path d="M20 4l5 14h-10z" fill="#9bc79c"/><rect x="18" y="18" width="4" height="14" fill="#a98467"/></svg>'],
 /*1 學生*/['<svg viewBox="0 0 40 40"><rect x="8" y="14" width="24" height="18" fill="#e8c9a0"/><path d="M5 14l15-9 15 9z" fill="#c9674a"/><rect x="17" y="22" width="6" height="10" fill="#8a5a3c"/></svg>','<svg viewBox="0 0 40 40"><circle cx="20" cy="14" r="11" fill="#7fb77e"/><rect x="18" y="22" width="4" height="12" fill="#8a6a4a"/></svg>'],
 /*2 青年*/['<svg viewBox="0 0 40 40"><rect x="9" y="6" width="22" height="26" fill="#9fb4c7"/><g fill="#f4e7b2"><rect x="13" y="10" width="4" height="4"/><rect x="23" y="10" width="4" height="4"/><rect x="13" y="18" width="4" height="4"/><rect x="23" y="18" width="4" height="4"/></g></svg>','<svg viewBox="0 0 40 40"><rect x="17" y="10" width="3" height="22" fill="#777"/><circle cx="18.5" cy="9" r="4" fill="#f2d16b"/></svg>'],
 /*3 壯年*/['<svg viewBox="0 0 40 40"><rect x="7" y="14" width="26" height="18" fill="#d9c3a5"/><path d="M4 14l16-10 16 10z" fill="#7d6b8f"/><rect x="17" y="21" width="6" height="11" fill="#6b4f3a"/></svg>','<svg viewBox="0 0 40 40"><circle cx="20" cy="14" r="11" fill="#6fa57a"/><rect x="18" y="22" width="4" height="12" fill="#8a6a4a"/></svg>'],
 /*4 長者*/['<svg viewBox="0 0 40 40"><rect x="6" y="20" width="28" height="4" rx="2" fill="#a98467"/><rect x="9" y="24" width="3" height="8" fill="#6b4f3a"/><rect x="28" y="24" width="3" height="8" fill="#6b4f3a"/></svg>','<svg viewBox="0 0 40 40"><path d="M20 30c-2-8-10-8-12-16 6 0 10 4 12 8 2-4 6-8 12-8-2 8-10 8-12 16z" fill="#e9a8b4"/></svg>']];
function build195(st){const a=ITEM195[st];const row=(n,off)=>Array.from({length:n},(_,i)=>`<b style="left:${(i*(100/n)+off)}%">${a[(i+off|0)%2]}</b>`).join('');return row(6,3)+row(6,3)}
function body195(){try{const a=avSelf(),g=a.g,age=S.age,sc=age<3?.5:age<7?.62:age<13?.78:age<19?.92:1;
 const head=avSVG(a,60).replace(/<circle cx="50" cy="50" r="49"[^>]*\/>/,'').replace(/width="60" height="60"/,'x="0" y="-4" width="60" height="60"');
 const o=a.o||{},outf=avOutfit({job:a.job,age,sx:a.sx,o}),sk=avSkinCol(g.sk,g.ut),pant=age<19?'#5b6b8c':'#3f4a5e',old=age>=65;
 return `<svg viewBox="0 0 60 104" width="${Math.round(60*sc)}" height="${Math.round(104*sc)}" class="bd195${old?' old':''}">
 <g class="lg195 l"><rect x="19" y="64" width="9" height="32" rx="4" fill="${pant}"/><rect x="17" y="92" width="14" height="7" rx="3.5" fill="#33291f"/></g>
 <g class="lg195 r"><rect x="32" y="64" width="9" height="32" rx="4" fill="${pant}"/><rect x="30" y="92" width="14" height="7" rx="3.5" fill="#33291f"/></g>
 <g class="am195 l"><rect x="6" y="46" width="8" height="26" rx="4" fill="${sk}"/></g>
 <g class="am195 r"><rect x="46" y="46" width="8" height="26" rx="4" fill="${sk}"/></g>
 <rect x="12" y="44" width="36" height="26" rx="9" fill="${outf.col}"/>
 ${old?'<rect x="52" y="52" width="2.5" height="46" rx="1" fill="#7a5a3a"/>':''}
 ${head}</svg>`}catch(e){return '<span style="font-size:48px">'+avatar()+'</span>'}}
function setFig195(){try{const e=sceneEl195();if(!e||!S)return;const fg=e.querySelector('.fig195');
 const k=S.name+'|'+S.gen+'|'+S.age+'|'+(S.dead?1:0)+'|'+(S.job?1:0)+'|'+S.happy%2;
 if(SC195.fk!==k){SC195.fk=k;fg.innerHTML=body195()}
 const st=stageOf(S.age);if(SC195.st!==st){SC195.st=st;e.querySelector('.near195').innerHTML=build195(st);e.querySelector('.far195').innerHTML=''}
 e.className='s'+st+(S.dead?' dead':'')+(S.stress>=70?' tired':'')+(S.happy<=25?' sad':'')+(S.happy>=80?' glad':'')}catch(x){}}
function react195(c){try{const e=sceneEl195();if(!e)return;const w=e.querySelector('.who195'),fx=e.querySelector('.fx195');w.classList.remove('jump195','hit195','hop195');void w.offsetWidth;w.classList.add(c);
 const t={jump195:['★','♪'],hit195:['…','!'],hop195:['♥','✦']}[c]||['✦'];for(let i=0;i<3;i++){const s=document.createElement('span');s.textContent=t[i%t.length];s.style.left=(42+i*8)+'%';s.style.animationDelay=(i*90)+'ms';fx.appendChild(s);setTimeout(()=>s.remove(),1300)}}catch(x){}}
const _rd195=render;render=function(){const pre=(()=>{try{return S&&!S.dead?{age:S.age,ln:S.log.reduce((n,y)=>n+y.lines.length,0),bad:S.log.reduce((n,y)=>n+y.lines.filter(l=>l.c==='bad').length,0),good:S.log.reduce((n,y)=>n+y.lines.filter(l=>l.c==='good').length,0)}:null}catch(e){return null}})();
 const r=_rd195.apply(this,arguments);try{if(!S)return r;sceneEl195();setFig195();
 const nb=S.log.reduce((n,y)=>n+y.lines.filter(l=>l.c==='bad').length,0),ng=S.log.reduce((n,y)=>n+y.lines.filter(l=>l.c==='good').length,0),key=S.name+'|'+S.gen;
 if(SC195.key!==key){SC195.key=key;SC195.age=S.age;SC195.bad=nb;SC195.good=ng}
 else{if(nb>SC195.bad)react195('hit195');else if(ng>SC195.good)react195('hop195');else if(S.age>SC195.age)react195('jump195');SC195.age=S.age;SC195.bad=nb;SC195.good=ng}}catch(x){}return r};
const _ss195=showStart;showStart=function(){const r=_ss195.apply(this,arguments);try{const e=document.getElementById('scene195');if(e)e.style.display='none'}catch(x){}return r};
const _rd195b=render;render=function(){const r=_rd195b.apply(this,arguments);try{const e=document.getElementById('scene195');if(e&&S)e.style.display=''}catch(x){}return r};
try{const st=document.createElement('style');st.textContent=`
#scene195{position:relative;flex:none;height:clamp(130px,19dvh,170px);margin:0 12px 34px;border-radius:18px;overflow:hidden;background:linear-gradient(#cfe6f2,#eef6ea);border:1px solid var(--line,#0001);--g:#b9d9a4}
#scene195.s2{background:linear-gradient(#bcd7ee,#eaf1e6)}#scene195.s3{background:linear-gradient(#e7d9bd,#f2ecdc);--g:#c8d3a0}#scene195.s4{background:linear-gradient(#f3d9c4,#f6ecdc);--g:#cdd6a8}
#scene195.tired{filter:saturate(.7)}#scene195.sad{filter:grayscale(.45)}#scene195.dead{filter:grayscale(1) brightness(.92)}
@media (prefers-color-scheme:dark){#scene195{background:linear-gradient(#233046,#2c3a33);--g:#3b5340}}
.sky195{position:absolute;inset:0}.sun195{position:absolute;right:14%;top:12%;width:22px;height:22px;border-radius:50%;background:#ffd86b;box-shadow:0 0 18px #ffd86b99;animation:sun195 6s ease-in-out infinite}
.cl195{position:absolute;height:12px;width:44px;border-radius:12px;background:#fff9;top:16%;left:-60px;animation:cloud195 26s linear infinite}.cl195.c2{top:36%;width:30px;height:9px;animation-duration:38s;animation-delay:-14s}.cl195.c1{animation-delay:-6s}
.gd195{position:absolute;left:0;right:0;bottom:0;height:26%;background:var(--g);border-top:2px solid #0000001a}
.near195{position:absolute;left:0;right:0;bottom:22%;height:46%;width:200%;animation:scroll195 24s linear infinite}
.near195 b{position:absolute;bottom:0;width:calc(100%/12*.9);max-width:46px;height:100%}.near195 svg{width:100%;height:100%}
.who195{position:absolute;left:50%;bottom:15%;width:68px;margin-left:-34px;transform-origin:50% 100%}
.fig195{animation:walk195 .62s ease-in-out infinite;transform-origin:50% 100%}.fig195 svg{display:block;margin:0 auto;overflow:visible}.bd195 .lg195,.bd195 .am195{transform-box:fill-box;transform-origin:50% 8%}.lg195.l{animation:lgA195 .62s ease-in-out infinite}.lg195.r{animation:lgA195 .62s ease-in-out infinite reverse}.am195.l{animation:lgA195 .62s ease-in-out infinite reverse}.am195.r{animation:lgA195 .62s ease-in-out infinite}.bd195.old .lg195,.bd195.old .am195{animation-duration:1.1s}@keyframes lgA195{0%,100%{transform:rotate(-26deg)}50%{transform:rotate(26deg)}}
.sh195{position:absolute;left:12px;right:12px;bottom:-4px;height:7px;border-radius:50%;background:#0002;animation:shad195 .62s ease-in-out infinite}
.fx195 span{position:absolute;bottom:52%;font-size:16px;font-weight:700;color:#e9a63a;opacity:0;animation:fx195 1.2s ease-out forwards;pointer-events:none}
.who195.jump195{animation:jump195 .55s cubic-bezier(.2,.9,.3,1.1)}.who195.hit195{animation:hit195 .5s ease-out}.who195.hop195{animation:hop195 .6s ease-out}
#scene195.sad .lg195,#scene195.tired .lg195,#scene195.sad .am195,#scene195.tired .am195{animation-duration:1.1s}#scene195.glad .lg195,#scene195.glad .am195{animation-duration:.45s}
#scene195.dead .fig195,#scene195.dead .lg195,#scene195.dead .am195,#scene195.dead .near195,#scene195.dead .cl195{animation:none}#scene195.dead .fig195{transform:rotate(-6deg)}
@keyframes walk195{0%,100%{transform:translateY(0) rotate(-1.5deg)}25%{transform:translateY(-4px) rotate(0)}50%{transform:translateY(0) rotate(1.5deg)}75%{transform:translateY(-4px) rotate(0)}}
@keyframes shad195{0%,100%{transform:scaleX(1);opacity:.35}25%,75%{transform:scaleX(.85);opacity:.25}}
@keyframes scroll195{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes cloud195{from{transform:translateX(0)}to{transform:translateX(480px)}}
@keyframes sun195{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
@keyframes jump195{0%{transform:none}35%{transform:translateY(-34px) scale(1.04)}70%{transform:translateY(0) scaleY(.9)}100%{transform:none}}
@keyframes hit195{0%,100%{transform:none}20%{transform:translateX(-7px) rotate(-5deg)}45%{transform:translateX(6px) rotate(4deg)}70%{transform:translateX(-3px)}}
@keyframes hop195{0%,100%{transform:none}30%{transform:translateY(-14px)}55%{transform:none}75%{transform:translateY(-7px)}}
@keyframes fx195{0%{opacity:0;transform:translateY(8px)}25%{opacity:1}100%{opacity:0;transform:translateY(-34px)}}
@media (prefers-reduced-motion:reduce){.fig195,.sh195,.near195,.cl195,.sun195,.lg195,.am195{animation:none!important}}`;document.head.appendChild(st)}catch(e){}
