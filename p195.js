/* ===== p195：主畫面常駐動畫小人（會走路、隨年齡換風景、對事件有反應） ===== */
const SC195={key:null,age:null,n:0,bad:0};
function sceneEl195(){let e=document.getElementById('scene195');if(e)return e;const f=document.getElementById('feed');if(!f||!f.parentNode)return null;
 e=document.createElement('div');e.id='scene195';e.innerHTML='<div class="sky195"><i class="cl195 c1"></i><i class="cl195 c2"></i><i class="sun195"></i></div><div class="far195"></div><div class="near195"></div><div class="gd195"></div><div class="who195"><div class="fig195"></div><div class="props195"></div><div class="sh195"></div></div><div class="cap195"></div><div class="fx195"></div>';
 f.parentNode.insertBefore(e,f.nextSibling);return e}
const ITEM195=[
 /*0 嬰幼兒*/['<svg viewBox="0 0 40 40"><rect x="6" y="22" width="28" height="10" rx="4" fill="#e9b872"/><circle cx="14" cy="18" r="6" fill="#e58a8a"/><circle cx="26" cy="16" r="5" fill="#8ab6e5"/></svg>','<svg viewBox="0 0 40 40"><path d="M20 4l5 14h-10z" fill="#9bc79c"/><rect x="18" y="18" width="4" height="14" fill="#a98467"/></svg>'],
 /*1 學生*/['<svg viewBox="0 0 40 40"><rect x="8" y="14" width="24" height="18" fill="#e8c9a0"/><path d="M5 14l15-9 15 9z" fill="#c9674a"/><rect x="17" y="22" width="6" height="10" fill="#8a5a3c"/></svg>','<svg viewBox="0 0 40 40"><circle cx="20" cy="14" r="11" fill="#7fb77e"/><rect x="18" y="22" width="4" height="12" fill="#8a6a4a"/></svg>'],
 /*2 青年*/['<svg viewBox="0 0 40 40"><rect x="9" y="6" width="22" height="26" fill="#9fb4c7"/><g fill="#f4e7b2"><rect x="13" y="10" width="4" height="4"/><rect x="23" y="10" width="4" height="4"/><rect x="13" y="18" width="4" height="4"/><rect x="23" y="18" width="4" height="4"/></g></svg>','<svg viewBox="0 0 40 40"><rect x="17" y="10" width="3" height="22" fill="#777"/><circle cx="18.5" cy="9" r="4" fill="#f2d16b"/></svg>'],
 /*3 壯年*/['<svg viewBox="0 0 40 40"><rect x="7" y="14" width="26" height="18" fill="#d9c3a5"/><path d="M4 14l16-10 16 10z" fill="#7d6b8f"/><rect x="17" y="21" width="6" height="11" fill="#6b4f3a"/></svg>','<svg viewBox="0 0 40 40"><circle cx="20" cy="14" r="11" fill="#6fa57a"/><rect x="18" y="22" width="4" height="12" fill="#8a6a4a"/></svg>'],
 /*4 長者*/['<svg viewBox="0 0 40 40"><rect x="6" y="20" width="28" height="4" rx="2" fill="#a98467"/><rect x="9" y="24" width="3" height="8" fill="#6b4f3a"/><rect x="28" y="24" width="3" height="8" fill="#6b4f3a"/></svg>','<svg viewBox="0 0 40 40"><path d="M20 30c-2-8-10-8-12-16 6 0 10 4 12 8 2-4 6-8 12-8-2 8-10 8-12 16z" fill="#e9a8b4"/></svg>']];
function build195(st){const a=ITEM195[st];const row=(n,off)=>Array.from({length:n},(_,i)=>`<b style="left:${(i*(100/n)+off)}%">${a[(i+off|0)%2]}</b>`).join('');return row(6,3)+row(6,3)}
function body195(){try{const a=avSelf(),g=a.g,age=S.age,o=a.o||{},f=a.sx==='女',bd=(o.build||0);
 const sc=age<3?.62:age<7?.74:age<13?.86:age<19?.95:1;
 const sh=11.5+bd*2.2+(g.bm-.5)*2.5+(f?-1.2:0),wa=9.5+bd*2.5+(g.bm-.5)*2.5+(f?-1:0),hp=(f?11.5:10.5)+bd*2.2+(g.bm-.5)*2;
 const hy=68,th=15,sn=15,ar=12,fa=11,sy=47;
 const hs=avSVG(a,64).replace(/<circle cx="50" cy="50" r="49"[^>]*\/>/,'').replace(/<svg viewBox="0 0 100 100" width="64" height="64"/,'<svg viewBox="0 0 100 72" x="8" y="0" width="64" height="46" style="overflow:hidden"');
 const outf=avOutfit({job:a.job,age,sx:a.sx,o}),sk=avSkinCol(g.sk,g.ut),pant=age<19?'#5b6b8c':f?'#4b5a78':'#3f4a5e';
 const leg=(x,s)=>`<g class="lg195 ${s}" style="transform-origin:${x}px ${hy}px"><rect x="${x-4}" y="${hy-2}" width="8" height="${th+3}" rx="4" fill="${pant}"/><g class="sn195 ${s}" style="transform-origin:${x}px ${hy+th}px"><rect x="${x-3.7}" y="${hy+th-2}" width="7.4" height="${sn}" rx="3.7" fill="${pant}"/><ellipse cx="${x+(s==='l'?-.8:.8)}" cy="${hy+th+sn+.5}" rx="5.4" ry="3" fill="#33291f"/></g></g>`;
 const arm=(x,s)=>`<g class="am195 ${s}" style="transform-origin:${x}px ${sy}px"><rect x="${x-3.4}" y="${sy-3}" width="6.8" height="${ar+3}" rx="3.4" fill="${outf.mode==='formal'||outf.mode==='uniform'?outf.col:sk}"/><g class="fa195 ${s}" style="transform-origin:${x}px ${sy+ar}px"><rect x="${x-3}" y="${sy+ar-2}" width="6" height="${fa}" rx="3" fill="${sk}"/><circle cx="${x}" cy="${sy+ar+fa}" r="3.6" fill="${sk}"/></g></g>`;
 const skirt=f&&outf.mode!=='sport'&&outf.mode!=='uniform'?`<path d="M${40-hp} ${hy-6} L${40+hp} ${hy-6} L${40+hp+5} ${hy+13} Q40 ${hy+17} ${40-hp-5} ${hy+13}Z" fill="${outf.col}"/>`:'';
 const tor=`<path d="M${40-sh} ${sy-2} Q40 ${sy-8} ${40+sh} ${sy-2} L${40+wa} ${hy-14} Q${40+hp} ${hy-6} ${40+hp} ${hy+3} L${40-hp} ${hy+3} Q${40-hp} ${hy-6} ${40-wa} ${hy-14}Z" fill="${outf.col}"/>`;
 return `<svg viewBox="0 0 80 106" width="${Math.round(80*sc*.95)}" height="${Math.round(106*sc*.95)}" class="bd195${age>=70?' old':''}">
 ${leg(40-hp*.5,'l')}${leg(40+hp*.5,'r')}<g class="up195" style="transform-origin:40px ${hy}px">${arm(40-sh-1.2,'l')}${arm(40+sh+1.2,'r')}${tor}${skirt}${hs}</g></svg>`}catch(e){return '<span style="font-size:48px">'+avatar()+'</span>'}}
const PV195={
 desk:'<svg class="pr195 desk" viewBox="0 0 120 44" preserveAspectRatio="none"><rect x="4" y="0" width="112" height="7" rx="3" fill="#b98b5e"/><rect x="10" y="7" width="6" height="37" fill="#8f6a45"/><rect x="104" y="7" width="6" height="37" fill="#8f6a45"/><rect x="4" y="7" width="112" height="14" fill="#d5ae82"/></svg>',
 book:'<svg class="pr195 book" viewBox="0 0 40 14"><path d="M2 12L20 4l18 8V8L20 0 2 8z" fill="#fff" stroke="#999" stroke-width=".8"/><path d="M20 4v8" stroke="#999" stroke-width=".8"/></svg>',
 lap:'<svg class="pr195 lap" viewBox="0 0 44 30"><rect x="6" y="0" width="32" height="22" rx="3" fill="#6e7681"/><rect x="9" y="3" width="26" height="16" rx="1" fill="#9fd0f5" class="scr"/><rect x="0" y="22" width="44" height="5" rx="2" fill="#8b929b"/></svg>',
 bowl:'<svg class="pr195 bowl" viewBox="0 0 30 16"><path d="M2 2h26c0 8-6 13-13 13S2 10 2 2z" fill="#e8dccb" stroke="#b9a68b"/><ellipse cx="15" cy="2" rx="12" ry="2.5" fill="#d9a15a"/></svg>',
 cup:'<svg class="pr195 cup" viewBox="0 0 20 30"><path d="M5 12h10v10a5 5 0 0 1-10 0z" fill="#fff" stroke="#b9a68b"/><path d="M15 14h2a3 3 0 0 1 0 6h-2" fill="none" stroke="#b9a68b"/><path class="stm" d="M8 9q-2-3 0-5M12 9q-2-3 0-5" fill="none" stroke="#bbb" stroke-linecap="round"/></svg>',
 phone:'<svg class="pr195 phone" viewBox="0 0 12 20"><rect x="1" y="1" width="10" height="18" rx="2" fill="#2f3640"/><rect x="2.5" y="3" width="7" height="12" fill="#8ed0ff" class="scr"/></svg>',
 bed:'<svg class="pr195 bed" viewBox="0 0 150 40"><rect x="0" y="14" width="150" height="14" rx="5" fill="#9a7bb5"/><rect x="0" y="26" width="7" height="14" fill="#6c5280"/><rect x="143" y="26" width="7" height="14" fill="#6c5280"/><rect x="6" y="6" width="26" height="11" rx="5" fill="#f4efe6"/></svg>',
 blank:'<svg class="pr195 blank" viewBox="0 0 100 30"><path d="M0 8Q50-2 100 8v20H0z" fill="#d9738a"/></svg>',
 ball:'<svg class="pr195 ball" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#e5645b"/><path d="M1 10h18M10 1v18" stroke="#fff8" /></svg>',
 rod:'<svg class="pr195 rod" viewBox="0 0 90 70"><path d="M2 64L70 4" stroke="#7a5a3a" stroke-width="2.2" fill="none"/><path d="M70 4V52" stroke="#555" stroke-width=".8"/><circle class="bob" cx="70" cy="52" r="3" fill="#e5645b"/></svg>',
 water:'<svg class="pr195 water" viewBox="0 0 80 14"><path d="M0 4q10-5 20 0t20 0 20 0 20 0v10H0z" fill="#7cb7e0"/></svg>',
 chair:'<svg class="pr195 chair" viewBox="0 0 80 50"><rect x="10" y="18" width="46" height="8" rx="3" fill="#a9785a"/><rect x="8" y="0" width="7" height="30" rx="3" fill="#a9785a"/><rect x="12" y="26" width="5" height="22" fill="#7d553d"/><rect x="50" y="26" width="5" height="22" fill="#7d553d"/></svg>',
 zzz:'<div class="pr195 zzz"><span>Z</span><span>z</span><span>z</span></div>'};
const POSE195={
 walk:{t:'散步',en:'Taking a walk',p:[],scroll:1},
 study:{t:'讀書',en:'Studying',p:['desk','book']},
 work:{t:'工作中',en:'Working',p:['desk','lap']},
 eat:{t:'吃飯',en:'Having a meal',p:['desk','bowl']},
 tea:{t:'喝杯茶',en:'Having tea',p:['cup']},
 phone:{t:'滑手機',en:'Scrolling phone',p:['phone']},
 read:{t:'看書',en:'Reading',p:['book']},
 sleep:{t:'睡覺',en:'Sleeping',p:['bed','blank','zzz']},
 jack:{t:'運動',en:'Working out',p:[]},
 dance:{t:'跳舞',en:'Dancing',p:[]},
 wave:{t:'打招呼',en:'Waving hello',p:[]},
 play:{t:'玩球',en:'Playing ball',p:['ball']},
 fish:{t:'釣魚',en:'Fishing',p:['rod','water']},
 taichi:{t:'打太極',en:'Tai chi',p:[]},
 rock:{t:'坐著休息',en:'Resting',p:['chair']}};
function pick195(){const a=S.age,L=[];
 if(S.dead)return 'wave';
 if(a<3)L.push('play','wave','sleep','play');
 else if(a<7)L.push('play','play','walk','wave','eat','dance');
 else if(S.school)L.push('study','study','walk','play','read','eat','jack','phone');
 else if(a>=65||(S.flags&&S.flags.retired))L.push('taichi','fish','rock','walk','tea','read','eat');
 else if(S.job)L.push('work','work','tea','walk','phone','jack','eat');
 else L.push('phone','walk','jack','read','tea','dance','eat');
 if(S.happy>=80)L.push('dance','wave');if(S.stress>=70)L.push('sleep','tea');if(S.health<35)L.push('rock','sleep');
 const o=L.filter(x=>x!==SC195.pose);return o[Math.floor(Math.random()*o.length)]||'walk'}
function setPose195(n){try{const e=sceneEl195();if(!e)return;const w=e.querySelector('.who195'),pd=POSE195[n]||POSE195.walk;SC195.pose=n;
 w.className='who195 pose-'+n;e.classList.toggle('scroll',!!pd.scroll);
 const pr=e.querySelector('.props195');pr.innerHTML=pd.p.map(k=>PV195[k]).join('');
 const cp=e.querySelector('.cap195');const en=(typeof lgOn==='function'&&lgOn());cp.textContent=en?pd.en:pd.t;cp.classList.remove('show');void cp.offsetWidth;cp.classList.add('show')}catch(x){}}
function petSVG195(t){return t==='貓'?'<svg viewBox="0 0 40 30"><g class="tl"><path d="M32 22q8-2 6-12" fill="none" stroke="#e39a4d" stroke-width="3" stroke-linecap="round"/></g><ellipse cx="18" cy="22" rx="13" ry="7" fill="#f0a95a"/><circle cx="9" cy="14" r="7" fill="#f0a95a"/><path d="M4 9l1-6 4 4zM14 9l-1-6-4 4z" fill="#f0a95a"/><circle cx="7" cy="14" r="1" fill="#333"/><circle cx="12" cy="14" r="1" fill="#333"/><rect x="8" y="27" width="3" height="3" rx="1.5" fill="#d9883c"/><rect x="22" y="27" width="3" height="3" rx="1.5" fill="#d9883c"/></svg>':'<svg viewBox="0 0 40 30"><g class="tl"><path d="M32 20q8-6 6-14" fill="none" stroke="#c99a5b" stroke-width="3" stroke-linecap="round"/></g><ellipse cx="18" cy="21" rx="14" ry="7.5" fill="#d9aa6a"/><circle cx="8" cy="13" r="7" fill="#d9aa6a"/><ellipse cx="3" cy="11" rx="3" ry="5" fill="#b9854a"/><circle cx="8" cy="13" r="1" fill="#333"/><circle cx="5" cy="16" r="1.2" fill="#333"/><rect x="8" y="26" width="3.5" height="4" rx="1.7" fill="#b9854a"/><rect x="24" y="26" width="3.5" height="4" rx="1.7" fill="#b9854a"/></svg>'}
function setPet195(){try{const e=sceneEl195();if(!e||!S)return;let d=e.querySelector('.pet195');const p=S.pet196,ok=p&&!p.dead;if(!ok){if(d)d.remove();return}if(!d){d=document.createElement('div');d.className='pet195';e.appendChild(d)}if(d.dataset.k!==p.t){d.dataset.k=p.t;d.innerHTML=petSVG195(p.t)}}catch(x){}}
function setFig195(){try{const e=sceneEl195();if(!e||!S)return;const fg=e.querySelector('.fig195');
 const k=S.name+'|'+S.gen+'|'+S.age+'|'+(S.dead?1:0)+'|'+(S.job?1:0)+'|'+S.happy%2;
 if(SC195.fk!==k){SC195.fk=k;fg.innerHTML=body195()}
 const st=stageOf(S.age);if(SC195.st!==st){SC195.st=st;e.querySelector('.near195').innerHTML=build195(st);e.querySelector('.far195').innerHTML=''}
 if(!SC195.pose)setPose195(pick195());e.className=(e.classList.contains('scroll')?'scroll ':'')+'s'+st+(S.dead?' dead':'')+(S.stress>=70?' tired':'')+(S.happy<=25?' sad':'')+(S.happy>=80?' glad':'')}catch(x){}}
function react195(c){try{const e=sceneEl195();if(!e)return;const w=e.querySelector('.who195'),fx=e.querySelector('.fx195');w.classList.remove('jump195','hit195','hop195');void w.offsetWidth;w.classList.add(c);setTimeout(()=>w.classList.remove(c),700);
 const t={jump195:['★','♪'],hit195:['…','!'],hop195:['♥','✦']}[c]||['✦'];for(let i=0;i<3;i++){const s=document.createElement('span');s.textContent=t[i%t.length];s.style.left=(42+i*8)+'%';s.style.animationDelay=(i*90)+'ms';fx.appendChild(s);setTimeout(()=>s.remove(),1300)}}catch(x){}}
const _rd195=render;render=function(){const pre=(()=>{try{return S&&!S.dead?{age:S.age,ln:S.log.reduce((n,y)=>n+y.lines.length,0),bad:S.log.reduce((n,y)=>n+y.lines.filter(l=>l.c==='bad').length,0),good:S.log.reduce((n,y)=>n+y.lines.filter(l=>l.c==='good').length,0)}:null}catch(e){return null}})();
 const r=_rd195.apply(this,arguments);try{if(!S)return r;sceneEl195();setFig195();setPet195();
 const nb=S.log.reduce((n,y)=>n+y.lines.filter(l=>l.c==='bad').length,0),ng=S.log.reduce((n,y)=>n+y.lines.filter(l=>l.c==='good').length,0),key=S.name+'|'+S.gen;
 if(SC195.key!==key){SC195.key=key;SC195.age=S.age;SC195.bad=nb;SC195.good=ng}
 else{if(nb>SC195.bad)react195('hit195');else if(ng>SC195.good)react195('hop195');else if(S.age>SC195.age)react195('jump195');SC195.age=S.age;SC195.bad=nb;SC195.good=ng}}catch(x){}return r};
setInterval(()=>{try{const e=document.getElementById('scene195');if(e&&S&&!S.dead&&e.style.display!=='none'&&!document.hidden)setPose195(pick195())}catch(x){}},7000);
const _ss195=showStart;showStart=function(){const r=_ss195.apply(this,arguments);try{const e=document.getElementById('scene195');if(e)e.style.display='none'}catch(x){}return r};
const _rd195b=render;render=function(){const r=_rd195b.apply(this,arguments);try{const e=document.getElementById('scene195');if(e&&S)e.style.display=''}catch(x){}return r};
try{const st=document.createElement('style');st.textContent=`
#scene195{position:relative;flex:none;height:clamp(165px,23dvh,200px);margin:0 12px 34px;border-radius:18px;overflow:hidden;background:linear-gradient(#cfe6f2,#eef6ea);border:1px solid var(--line,#0001);--g:#b9d9a4}
#scene195.s2{background:linear-gradient(#bcd7ee,#eaf1e6)}#scene195.s3{background:linear-gradient(#e7d9bd,#f2ecdc);--g:#c8d3a0}#scene195.s4{background:linear-gradient(#f3d9c4,#f6ecdc);--g:#cdd6a8}
#scene195.tired{filter:saturate(.7)}#scene195.sad{filter:grayscale(.45)}#scene195.dead{filter:grayscale(1) brightness(.92)}
@media (prefers-color-scheme:dark){#scene195{background:linear-gradient(#233046,#2c3a33);--g:#3b5340}}
.sky195{position:absolute;inset:0}.sun195{position:absolute;right:14%;top:12%;width:22px;height:22px;border-radius:50%;background:#ffd86b;box-shadow:0 0 18px #ffd86b99;animation:sun195 6s ease-in-out infinite}
.cl195{position:absolute;height:12px;width:44px;border-radius:12px;background:#fff9;top:16%;left:-60px;animation:cloud195 26s linear infinite}.cl195.c2{top:36%;width:30px;height:9px;animation-duration:38s;animation-delay:-14s}.cl195.c1{animation-delay:-6s}
.gd195{position:absolute;left:0;right:0;bottom:0;height:26%;background:var(--g);border-top:2px solid #0000001a}
.near195{position:absolute;left:0;right:0;bottom:22%;height:46%;width:200%;animation:scroll195 24s linear infinite;animation-play-state:paused}#scene195.scroll .near195{animation-play-state:running}
.near195 b{position:absolute;bottom:0;width:calc(100%/12*.9);max-width:46px;height:100%}.near195 svg{width:100%;height:100%}
.who195{position:absolute;left:50%;bottom:15%;width:140px;margin-left:-70px;height:120px;transform-origin:50% 100%}
.fig195{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:center;transform-origin:50% 100%}.fig195>svg{display:block;overflow:visible}
.props195{position:absolute;inset:0;pointer-events:none}.pr195{position:absolute;display:block}
.sh195{position:absolute;left:40px;right:40px;bottom:-4px;height:7px;border-radius:50%;background:#0002}
.cap195{position:absolute;left:10px;top:8px;font-size:12px;padding:2px 9px;border-radius:99px;background:#ffffffb8;color:#456;opacity:0;white-space:nowrap}.cap195.show{animation:cap195 2.8s ease-out}
@keyframes cap195{0%{opacity:0;transform:translateY(6px)}12%,80%{opacity:1;transform:none}100%{opacity:0}}
.fx195 span{position:absolute;bottom:52%;font-size:16px;font-weight:700;color:#e9a63a;opacity:0;animation:fx195 1.2s ease-out forwards;pointer-events:none}
.who195.jump195{animation:jump195 .55s cubic-bezier(.2,.9,.3,1.1)}.who195.hit195{animation:hit195 .5s ease-out}.who195.hop195{animation:hop195 .6s ease-out}
.bd195 g{transform-box:view-box}.fa195.l{transform:rotate(-7deg)}.fa195.r{transform:rotate(7deg)}
/* 預設站姿：呼吸 */
.fig195{animation:breath195 3s ease-in-out infinite}
@keyframes breath195{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.015)}}
@keyframes sw195{0%,100%{transform:rotate(-20deg)}50%{transform:rotate(20deg)}}
@keyframes bob195{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
/* 走路：面向前方的步行，抬腳、擺臂、重心左右移 */
.pose-walk .lg195.l{animation:stL195 .8s ease-in-out infinite}.pose-walk .lg195.r{animation:stL195 .8s ease-in-out infinite -.4s}
.pose-walk .am195.l{animation:amL195 .8s ease-in-out infinite -.4s}.pose-walk .am195.r{animation:amL195 .8s ease-in-out infinite}
.pose-walk .up195{animation:swy195 .8s ease-in-out infinite}.pose-walk .fig195{animation:bob195 .4s ease-in-out infinite}.pose-walk .fa195{animation:fw195 .8s ease-in-out infinite}
@keyframes stL195{0%,100%{transform:translateY(0) scaleY(1)}25%{transform:translateY(-6px) scaleY(.92) rotate(-2deg)}50%{transform:translateY(0)}}
@keyframes amL195{0%,100%{transform:rotate(7deg) scaleY(1)}50%{transform:rotate(-5deg) scaleY(.93)}}
@keyframes fw195{0%,100%{transform:rotate(14deg)}50%{transform:rotate(-4deg)}}
@keyframes swy195{0%,100%{transform:translateX(-1.6px) rotate(-1.2deg)}50%{transform:translateX(1.6px) rotate(1.2deg)}}
/* 書桌類：桌子遮住下半身 */
.pose-study .pr195.desk,.pose-work .pr195.desk,.pose-eat .pr195.desk{left:10px;bottom:0;width:120px;height:34px}
.pose-study .pr195.book{left:50px;bottom:30px;width:40px}.pose-work .pr195.lap{left:48px;bottom:32px;width:44px}.pose-eat .pr195.bowl{left:55px;bottom:33px;width:30px}
.pose-study .am195.l{transform:rotate(-30deg)}.pose-study .am195.r{transform:rotate(30deg);animation:wr195 2.4s ease-in-out infinite}
.pose-work .am195.l{animation:ty195 .22s linear infinite}.pose-work .am195.r{animation:ty195 .22s linear infinite reverse}
@keyframes ty195{0%,100%{transform:rotate(26deg)}50%{transform:rotate(36deg)}}
@keyframes wr195{0%,100%{transform:rotate(26deg)}50%{transform:rotate(38deg)}}
.pose-work .fig195,.pose-study .fig195{animation:breath195 2s infinite}
.pose-work .scr,.pose-phone .scr{animation:scr195 1.4s ease-in-out infinite}@keyframes scr195{50%{fill:#cfe9ff}}
.pose-eat .am195.r{animation:eat195 2.2s ease-in-out infinite}.pose-eat .am195.l{transform:rotate(-24deg)}
@keyframes eat195{0%,45%,100%{transform:rotate(24deg)}60%,80%{transform:rotate(150deg)}}
/* 喝茶、滑手機、看書 */
.pose-tea .am195.r{animation:eat195 3s ease-in-out infinite}.pose-tea .pr195.cup{left:58px;bottom:34px;width:20px;animation:cupm195 3s ease-in-out infinite}
@keyframes cupm195{0%,45%,100%{transform:translate(18px,16px)}60%,80%{transform:translate(2px,-30px)}}
.pose-tea .stm path,.pose-tea .stm{animation:stm195 1.6s ease-in-out infinite}@keyframes stm195{50%{opacity:.3}}
.pose-phone .am195.r{transform:rotate(125deg)}.pose-phone .pr195.phone{left:56px;bottom:50px;width:12px;transform:rotate(8deg)}.pose-phone .fig195{animation:breath195 2.2s infinite}
.pose-read .am195.r{transform:rotate(105deg)}.pose-read .am195.l{transform:rotate(-105deg)}.pose-read .pr195.book{left:50px;bottom:36px;width:40px;animation:bob195 2.6s ease-in-out infinite}
/* 睡覺 */
.pose-sleep .fig195{transform:translate(-4px,-14px) rotate(-90deg);transform-origin:50% 55%;animation:none}.pose-sleep .am195,.pose-sleep .lg195{animation:none}
.pose-sleep .pr195.bed{left:-6px;bottom:0;width:150px}.pose-sleep .pr195.blank{left:34px;bottom:12px;width:100px;animation:bth195 3s ease-in-out infinite}
@keyframes bth195{50%{transform:scaleY(1.08)}}
.zzz{left:100px;top:-4px}.zzz span{position:absolute;font-weight:700;color:#7a8fb0;animation:zz195 2.4s ease-out infinite;opacity:0}.zzz span:nth-child(2){animation-delay:.8s;font-size:12px}.zzz span:nth-child(3){animation-delay:1.6s;font-size:10px}
@keyframes zz195{0%{opacity:0;transform:translate(0,12px)}30%{opacity:1}100%{opacity:0;transform:translate(14px,-22px)}}
/* 運動、跳舞、招手 */
.pose-jack .fig195{animation:jh195 .8s ease-in-out infinite}.pose-jack .am195.r{animation:jaR195 .8s ease-in-out infinite}.pose-jack .am195.l{animation:jaL195 .8s ease-in-out infinite}.pose-jack .lg195.l{animation:jlL195 .8s ease-in-out infinite}.pose-jack .lg195.r{animation:jlR195 .8s ease-in-out infinite}
@keyframes jh195{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}@keyframes jaR195{0%,100%{transform:rotate(0)}50%{transform:rotate(-150deg)}}@keyframes jaL195{0%,100%{transform:rotate(0)}50%{transform:rotate(150deg)}}@keyframes jlL195{0%,100%{transform:rotate(0)}50%{transform:rotate(18deg)}}@keyframes jlR195{0%,100%{transform:rotate(0)}50%{transform:rotate(-18deg)}}
.pose-dance .fig195{animation:dn195 .9s ease-in-out infinite}.pose-dance .am195.r{animation:jaR195 .9s ease-in-out infinite}.pose-dance .am195.l{animation:jaL195 .9s ease-in-out infinite reverse}.pose-dance .lg195.l{animation:sw195 .9s ease-in-out infinite}.pose-dance .lg195.r{animation:sw195 .9s ease-in-out infinite reverse}
@keyframes dn195{0%,100%{transform:rotate(-5deg) translateY(0)}50%{transform:rotate(5deg) translateY(-6px)}}
.pose-wave .am195.r{animation:wv195 .7s ease-in-out infinite;transform:rotate(-140deg)}@keyframes wv195{0%,100%{transform:rotate(-125deg)}50%{transform:rotate(-165deg)}}
/* 玩球 */
.pose-play .pr195.ball{left:92px;bottom:0;width:22px;animation:ballb195 .9s cubic-bezier(.3,0,.6,1) infinite}@keyframes ballb195{0%,100%{transform:translateY(0)}50%{transform:translateY(-46px)}}
.pose-play .am195.r{animation:jaR195 .9s ease-in-out infinite}.pose-play .am195.l{animation:jaL195 .9s ease-in-out infinite}.pose-play .fig195{animation:jh195 .9s ease-in-out infinite}
/* 釣魚 */
.pose-fish .pr195.rod{left:70px;bottom:20px;width:90px}.pose-fish .pr195.water{left:92px;bottom:-2px;width:80px}.pose-fish .am195.r{transform:rotate(70deg);animation:fi195 3s ease-in-out infinite}.pose-fish .am195.l{transform:rotate(30deg)}.pose-fish .bob{animation:bobw195 1.8s ease-in-out infinite}
@keyframes fi195{0%,100%{transform:rotate(66deg)}50%{transform:rotate(80deg)}}@keyframes bobw195{50%{transform:translateY(4px)}}

.pose-eat .fa195.r,.pose-tea .fa195.r{animation:fE195 2.2s ease-in-out infinite}@keyframes fE195{0%,45%,100%{transform:rotate(20deg)}60%,80%{transform:rotate(60deg)}}
.pose-phone .fa195.r{transform:rotate(55deg)}.pose-read .fa195.r{transform:rotate(60deg)}.pose-read .fa195.l{transform:rotate(-60deg)}
.pose-study .fa195.l{transform:rotate(-40deg)}.pose-study .fa195.r{transform:rotate(40deg)}.pose-work .fa195.l{transform:rotate(-45deg)}.pose-work .fa195.r{transform:rotate(45deg)}
.pose-wave .fa195.r{animation:fwv195 .7s ease-in-out infinite}@keyframes fwv195{0%,100%{transform:rotate(-25deg)}50%{transform:rotate(20deg)}}
.pose-fish .fa195.r{transform:rotate(30deg)}.pose-play .fa195,.pose-jack .fa195,.pose-dance .fa195{transform:rotate(0)}
.pose-taichi .fa195.r{transform:rotate(-15deg)}.pose-taichi .fa195.l{transform:rotate(15deg)}
.pose-sleep .fa195,.pose-sleep .sn195{transform:none}
/* 太極、坐椅 */
.pose-taichi .fig195{animation:tc195 4s ease-in-out infinite}.pose-taichi .am195.r{animation:tcR195 4s ease-in-out infinite}.pose-taichi .am195.l{animation:tcL195 4s ease-in-out infinite}.pose-taichi .lg195.l{transform:rotate(8deg)}.pose-taichi .lg195.r{transform:rotate(-8deg)}
@keyframes tc195{0%,100%{transform:translateX(-5px) scaleY(.97)}50%{transform:translateX(5px) scaleY(.97)}}@keyframes tcR195{0%,100%{transform:rotate(-20deg)}50%{transform:rotate(-95deg)}}@keyframes tcL195{0%,100%{transform:rotate(95deg)}50%{transform:rotate(20deg)}}
.pose-rock .pr195.chair{left:30px;bottom:0;width:80px;transform-origin:50% 100%;animation:rk195 2.8s ease-in-out infinite}.pose-rock .fig195{animation:rk195 2.8s ease-in-out infinite;transform-origin:50% 100%}.pose-rock .am195.l{transform:rotate(-20deg)}.pose-rock .am195.r{transform:rotate(20deg)}
@keyframes rk195{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes shad195{0%,100%{transform:scaleX(1);opacity:.35}25%,75%{transform:scaleX(.85);opacity:.25}}
@keyframes scroll195{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes cloud195{from{transform:translateX(0)}to{transform:translateX(480px)}}
@keyframes sun195{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
@keyframes jump195{0%{transform:none}35%{transform:translateY(-34px) scale(1.04)}70%{transform:translateY(0) scaleY(.9)}100%{transform:none}}
@keyframes hit195{0%,100%{transform:none}20%{transform:translateX(-7px) rotate(-5deg)}45%{transform:translateX(6px) rotate(4deg)}70%{transform:translateX(-3px)}}
@keyframes hop195{0%,100%{transform:none}30%{transform:translateY(-14px)}55%{transform:none}75%{transform:translateY(-7px)}}
@keyframes fx195{0%{opacity:0;transform:translateY(8px)}25%{opacity:1}100%{opacity:0;transform:translateY(-34px)}}
.pet195{position:absolute;left:calc(50% - 98px);bottom:calc(15% - 2px);width:38px;animation:pet195 .5s ease-in-out infinite}.pet195 svg{display:block;overflow:visible}.pet195 .tl{transform-box:fill-box;transform-origin:0 100%;animation:tail195 .6s ease-in-out infinite alternate}
@keyframes pet195{50%{transform:translateY(-3px)}}@keyframes tail195{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
#scene195.dead .pet195,.pose-sleep~.pet195{animation:none}
.far195{position:absolute;left:0;right:0;bottom:20%;height:44%;opacity:.55;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 60' preserveAspectRatio='none'%3E%3Cpath d='M0 60V34Q40 8 80 30T160 26T240 30T300 34V60Z' fill='%2394b99a'/%3E%3Cpath d='M0 60V44Q50 24 100 42T200 40T300 44V60Z' fill='%23a9c9a4'/%3E%3C/svg%3E") repeat-x bottom/300px 100%}
#scene195.scroll .far195{animation:far195 60s linear infinite}@keyframes far195{to{background-position:-300px 0}}
#scene195{box-shadow:0 10px 26px -14px rgba(50,70,50,.5),inset 0 0 40px rgba(255,255,255,.18)}
.gd195{background:linear-gradient(var(--g),color-mix(in srgb,var(--g) 80%,#6a8f58));background-image:repeating-linear-gradient(90deg,#ffffff12 0 6px,transparent 6px 14px),linear-gradient(var(--g),color-mix(in srgb,var(--g) 80%,#6a8f58))}
.bar i{position:relative;overflow:hidden}.bar i::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(255,255,255,.42),rgba(255,255,255,0) 65%)}
#ageBtn{box-shadow:0 12px 26px -8px rgba(60,100,80,.6),inset 0 2px 0 rgba(255,255,255,.25)}
.yr{box-shadow:0 8px 22px -14px rgba(60,40,20,.35)}.chip{box-shadow:0 1px 0 #fff8 inset}
@media (prefers-reduced-motion:reduce){.fig195,.sh195,.near195,.cl195,.sun195,.lg195,.am195,.pr195,.cap195{animation:none!important}.cap195{opacity:1}}`;document.head.appendChild(st)}catch(e){}
