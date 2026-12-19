/* ===== p196：十個新方向（旁白、相簿、朋友圈、天災時事、遺憾、寵物、家族傳承、日記、結局劇本、難度） ===== */
const PL196=(k,d)=>{try{return lsGet(PREFK,{})[k]==null?d:lsGet(PREFK,{})[k]}catch(e){return d}};
PERSON182.push('diary196','alb196','news196','reg196','pet196','nar196','petY196','trav196','fr196');
const DF196=[['輕鬆','好事照舊、壞事減輕三成',.7,1],['標準','原本的難度',1,1],['殘酷','壞事加重三成、好事略減',1.3,.9],['地獄','壞事加重七成、好事打八折，中年後身體每年多衰退',1.7,.8]];
const dfi196=()=>Math.max(0,Math.min(3,PL196('df',1)|0));
/* ---- 1. 每年旁白 ---- */
const NO196=['春天來得很早','這一年的夏天特別長','秋風悄悄吹進窗縫','冬天的第一波冷氣團來了','日子像往常一樣流過去','年尾的街上亮起了燈','雨下了好幾個星期','天氣一下子轉涼','城市比去年更吵了一點'];
function nar196(){const a=S.age,m=[],mood=[];
 if(a<4)m.push('世界對你來說還很大，也很新','你學會了一些昨天還不會的事');
 else if(a<7)m.push('你的問題比大人的答案還多','你開始分辨什麼叫做朋友');
 else if(S.school)m.push('你背著書包穿過熟悉的走廊','你在課本與考卷之間慢慢長大','下課鐘一響，操場上全是奔跑的聲音');
 else if(S.job&&a<65)m.push(`你在${S.job.t}的位置上繼續撐著`,'你又一次在下班的人潮裡回家','日曆上的格子被工作一格一格填滿');
 else if(a>=65||(S.flags&&S.flags.retired))m.push('你把早晨留給了茶和報紙','你開始習慣慢慢走路，慢慢看','過去的事偶爾自己浮上來，像舊相簿被風吹開');
 else m.push('你還在找下一步該往哪裡走','你的日子沒有人催，卻也沒有人等');
 if(S.happy>=78)mood.push('心裡有些輕盈的東西','你笑的次數比去年多');
 if(S.happy<=30)mood.push('心裡有一塊地方悶悶的','你常常對著窗外發呆');
 if(S.stress>=70)mood.push('肩膀緊得像一條拉直的線');
 if(S.money<0)mood.push('帳單比月亮還準時');
 if(S.partner)mood.push('身邊有人陪著，日子溫了一點');
 if(S.health<35)mood.push('身體開始提醒你該慢下來');
 const pk=(L,k)=>{const o=L.filter((_,i)=>i!==S.nar196?.[k]),o2=o.length?o:L;const v=o2[Math.floor(Math.random()*o2.length)];S.nar196=S.nar196||{};S.nar196[k]=L.indexOf(v);return v};
 return `${pk(NO196,'o')}，${pk(m,'m')}${mood.length?'；'+pk(mood,'d'):''}。`}
/* ---- 3. 朋友圈 ---- */
const FP196=[['升遷成主管了',1],['買了新房子',2],['結婚了',1],['換到更好的公司',1],['出國旅行，貼了好多照片',0],['生了小寶寶',0],['開始創業',1],['考上了研究所',1],['年終拿到很多獎金',1],['住院開刀了，大家都在關心',-1],['被公司裁員了',-1],['剛跑完人生第一場馬拉松',0],['搬到另一個城市重新開始',0],['家裡養了新的小狗',0]];
function friends196(){const l=[];(S.friends||[]).forEach(f=>l.push(f));try{if(S.wk){(S.wk.peers||[]).forEach(x=>l.push(x))}}catch(e){}return l}
function news196(){const L=friends196();if(!L.length)return;S.news196=S.news196||[];const nw=netWorth();
 L.forEach(f=>{if(f.w196==null)f.w196=Math.round(Math.max(0,nw)*R(60,140)/100+R(-150000,200000));else f.w196=Math.round(f.w196*(1+R(0,7)/100)+R(0,120000))});
 const n=Math.min(2,1+(chance(.4)?1:0));for(let i=0;i<n;i++){const f=pick(L),p=pick(FP196);S.news196.push({age:S.age,n:f.n,t:p[0],v:p[1]});
  if(p[1]>0&&chance(.12)&&nw<(f.w196||0)){chg('stress',1);S.news196[S.news196.length-1].cmp='看到這則動態，你忍不住想了想自己的處境。'}
  else if(p[1]>=0&&(f.rel||0)>60&&chance(.25)){chg('happy',1);S.news196[S.news196.length-1].cmp='你替他高興。'}}
 if(S.news196.length>40)S.news196=S.news196.slice(-40)}
/* ---- 2. 相簿 ---- */
function album196(){try{const Ls=S.log[S.log.length-1];if(!Ls)return;const k=/結婚|出生|畢業|考上|錄取|創業|升職|升遷|買了|移民|退休|得獎|冠軍|當選|孫|畢業典禮/;
 for(const l of Ls.lines){const t=(l.t||'').replace(/<[^>]+>/g,'');if(k.test(t)&&!/成就解鎖|預告|今年目標/.test(t)){S.alb196=S.alb196||[];if(!S.alb196.some(x=>x.age===S.age)){S.alb196.push({age:S.age,y:calYear(),t:t.slice(0,60),h:S.happy,st:stageOf(S.age)});if(S.alb196.length>70)S.alb196.shift()}break}}}catch(e){}}
/* ---- 5. 遺憾 ---- */
function regrets196(){const a=S.age,L=[];S.reg196=S.reg196||{};const R_=(id,t,fix,cost)=>{L.push({id,t,fix,cost:cost||0,done:!!S.reg196[id]})};
 if(a>=40&&!S.partner)R_('love','一直沒有遇到可以牽手走一輩子的人','報名交友社團，認識新朋友');
 if(a>=40&&!(S.kids&&S.kids.length))R_('kid','身邊沒有孩子，家裡總是安靜','到育幼機構當志工，陪孩子長大');
 if(a>=35&&S.edu<3)R_('edu','學業沒有好好完成','報名夜間進修，補上學位',30000);
 if(a>=40&&(S.friends||[]).length<=1)R_('fri','身邊能說話的朋友太少了','主動聯絡老同學，重新連結');
 if(a>=50&&!(S.flags&&S.flags.trav196))R_('trav','沒有好好出去看過這個世界','安排一趟遠行',150000);
 if(a>=45&&S.happy<45)R_('rest','這些年一直在撐，沒有好好為自己活過','給自己一段長假，停下來',60000);
 return L}
function fixReg196(id){const r=regrets196().find(x=>x.id===id);if(!r||r.done)return;if(r.cost&&S.money<r.cost)return B('現金不足。');S.money-=r.cost;S.reg196[id]=S.age;
 if(id==='love'){chg('happy',6);S.friends.push(newFriend('朋友'))}else if(id==='kid'){chg('happy',7);chg('stress',-3)}else if(id==='edu'){S.edu=Math.max(S.edu,3);chg('smarts',4);chg('happy',3)}
 else if(id==='fri'){S.friends.push(newFriend('朋友'),newFriend('朋友'));chg('happy',5)}else if(id==='trav'){S.flags.trav196=1;chg('happy',10);chg('stress',-6)}else{chg('happy',8);chg('stress',-8);chg('health',3)}
 return G(`你補上了一個遺憾：${r.t}。`)}
/* ---- 6. 寵物 ---- */
const PN196=['小白','奶茶','黑糖','麻糬','阿福','豆豆','胖虎','可樂','毛毛','Lucky','Momo','栗子'];
function pet196(){try{if(S.flags.pet&&!S.pet196){S.pet196={t:S.flags.pet,n:pick(PN196),age:0,bond:30,petY:-1}}
 const p=S.pet196;if(!p||p.dead)return;p.age++;p.bond=cl(p.bond+(p.petY===S.age-1?2:-3));
 const life=p.t==='貓'?R(14,19):R(11,16);
 if(p.age>=life){p.dead=S.age;S.flags.pet=null;chg('happy',-10);log(`陪了你 ${p.age} 年的${p.t}${p.n}，安靜地離開了。`,'bad');return}
 if(chance(.12)){const c=Math.min(S.money,3000);S.money-=c;log(`${p.n}生病了，看獸醫花了 NT$${c.toLocaleString()}。`,'bad')}
 else if(chance(.3))log(pick([`${p.n}今天又把拖鞋叼到你面前。`,`${p.n}靠在你腳邊睡著了。`,`${p.n}把家裡弄得一團亂，你卻笑了。`]),'good'),chg('happy',1)}catch(e){}}
/* ---- 7. 家族傳承 ---- */
const HR196=[['jade','祖傳玉鐲','傳給下一代時，新人生起始存款多 NT$100,000'],['photo','泛黃的全家福','傳承時，新人生快樂 +5'],['recipe','阿嬤的食譜本','傳承時，新人生健康 +4'],['watch','祖父留下的懷錶','傳承時，新人生智力 +3'],['key','老家的鑰匙','傳承時，新人生起始存款多 NT$60,000']];
const MO196=[['勤儉持家','新人生起始存款加成翻倍'],['耕讀傳家','新人生智力 +5'],['和氣生財','新人生快樂 +6、人緣較好'],['行善積德','新人生健康 +3、快樂 +3']];
function fam196(){S.fam196=S.fam196||{rep:0,heir:[],motto:-1,gen:1};return S.fam196}
function repNow196(){let r=Math.floor(Math.max(0,netWorth())/5000000);try{r+=Math.floor(Object.keys(lsGet(ACHK,{})).length/8)}catch(e){}if(S.pol&&S.pol.rep)r+=Math.floor(S.pol.rep/25);return r}
/* ---- 9. 結局劇本 ---- */
const EN196=[
 ['傳奇富豪','你留下的不只是錢，還有一個讓人記住名字的故事。',S=>netWorth()>=1e8],
 ['家族之光','孩子與孫子圍在身邊，你的家是這一生最大的作品。',S=>S.kids&&S.kids.length>=3],
 ['平凡幸福','沒有轟轟烈烈，但每個早晨都有人和你說早安。',S=>S.happy>=68&&S.partner&&S.kids&&S.kids.length>=1],
 ['求知一生','你把好奇心帶進了最後一天，書桌上還攤著沒讀完的書。',S=>S.smarts>=88],
 ['溫柔的人','你幫過的人，比你記得的還多。',S=>(S.net||0)>=3],
 ['浪子回頭','你走過彎路，最後還是走回光亮的地方。',S=>S.record&&S.happy>=50],
 ['孤獨的隱者','你一個人把日子過得很安靜，也過得很完整。',S=>!S.partner&&(S.friends||[]).length<=1],
 ['早逝的流星',  '你的時間不長，卻亮得讓人記得。',S=>S.age<40],
 ['拚命三郎','你的人生有一半在工作裡，另一半也在想著工作。',S=>S.stress>=65],
 ['波瀾人生','起起伏伏，你都走過了，這就是你的故事。',S=>true]];
function ending196(){const e=EN196.find(x=>{try{return x[2](S)}catch(_){return false}})||EN196[EN196.length-1];let n=1;try{const s=new Set(lsGet('lifesim_end196',[]));s.add(e[0]);localStorage.setItem('lifesim_end196',JSON.stringify([...s]));n=s.size}catch(_){}return {t:e[0],s:e[1],n}}
/* ---- 年度掛鉤 ---- */
const _y196=yearly;yearly=function(){let b=null;try{if(S&&!S.dead)b={h:S.health,p:S.happy,s:S.stress}}catch(e){}
 const r=_y196.apply(this,arguments);
 try{if(!S||S.dead)return r;
  const df=DF196[dfi196()];
  if(b){const sc=(k,v0,inv)=>{const d=S[k]-v0,bad=inv?d>0:d<0;if(d)S[k]=cl(v0+Math.round(d*(bad?df[2]:df[3])))};sc('health',b.h);sc('happy',b.p);sc('stress',b.s,1);
   if(dfi196()===3&&S.age>40){chg('health',-1);if(chance(.3))chg('stress',1)}}
  if(!(typeof lgOn==='function'&&lgOn()))log(nar196(),'');
  news196();pet196();album196();
  if(S.age===55||S.age===70){if(regrets196().some(x=>!x.done))log('你開始整理人生，心裡浮現幾件一直放不下的事。（人生頁可以看「人生遺憾」）','')}
  const f=fam196();if(S.age%5===0)f.rep=Math.max(f.rep,repNow196())}catch(e){}return r};
/* ---- 事件：天災時事、寵物、傳家物 ---- */
E69('dz_quake',0,100,1,()=>true,()=>({t:'深夜，房子劇烈搖晃，是大地震。',c:[
 ch('躲到桌子底下',()=>{chg('stress',4);if(S.house&&chance(.4)){const l=Math.round(S.house.value*.04);S.house.value-=l;return B('你平安，但房子受損，價值少了 NT$'+l.toLocaleString()+'。')}return N('搖了很久才停，你安然無恙。')}),
 ch('衝出門外',()=>{if(chance(.25)){chg('health',-6);return B('你在樓梯間跌了一跤，受了點傷。')}chg('stress',3);return N('你站在街上和鄰居一起等天亮。')})]}));
E69('dz_typhoon',0,100,1.3,()=>true,()=>({t:'強颱逼近，明天可能停班停課。',c:[
 ch('提前備糧、固定門窗',()=>{S.money-=1500;chg('stress',-1);return G('颱風來了，你家平安度過。')}),
 ch('不理它',()=>{if(chance(.4)){S.money-=Math.min(S.money,6000);chg('stress',3);return B('窗戶被吹壞了，積水也淹進家裡。')}return N('這次風雨沒你想像的大。')})]}));
E69('dz_rec',22,62,1.1,()=>true,()=>({t:'景氣急轉直下，新聞天天在談裁員潮。',c:[
 ch('趁機進修，讓自己更值錢',()=>{S.money-=Math.min(S.money,20000);chg('smarts',3);chg('stress',2);return G('你把不安化成了動力。')}),
 ch('縮衣節食，存錢過冬',()=>{chg('happy',-2);chg('stress',2);return N('你把花費壓到最低，等風頭過去。')}),
 ch('相信公司，照常過日子',()=>{if(S.job&&chance(.25)){S.job=null;chg('stress',6);return B('公司還是裁員了，你失業了。')}return N('這次沒波及到你。')})]}));
E69('dz_infl',20,90,1.1,()=>S.money>50000,()=>{const l=Math.round(S.money*.03);S.money-=l;return B(`物價一路上漲，你的存款實質縮水，感覺少了 NT$${l.toLocaleString()}。`)});
E69('dz_boom',25,70,.8,()=>!!S.house,()=>{const g=Math.round(S.house.value*.08);S.house.value+=g;return G(`房市升溫，你的房子市值多了 NT$${g.toLocaleString()}。`)});
E69('dz_heat',0,100,.9,()=>S.age<8||S.age>60,()=>{chg('health',-3);return B('連日高溫，家裡冷氣開不停，身體有些吃不消。')});
E69('pet2',20,70,1.2,()=>!S.flags.pet&&(!S.pet196||S.pet196.dead),()=>({t:'一隻流浪貓（或狗）跟著你回到家門口，眼睛亮亮的。',c:[
 ch('帶牠回家',()=>{const t=pick(['貓','狗']);S.flags.pet=t;S.pet196={t,n:pick(PN196),age:0,bond:30,petY:-1};chg('happy',6);return G(`你收養了一隻${t}，取名${S.pet196.n}。`)}),
 ch('幫牠找個家',()=>{chg('happy',1);return N('你貼了領養文，最後牠找到了好人家。')})]}));
E69('hr_item',22,75,1.4,()=>{const f=fam196();return f.heir.length<HR196.length},()=>{const f=fam196(),L=HR196.filter(x=>!f.heir.includes(x[0])),x=pick(L);f.heir.push(x[0]);chg('happy',3);return G(`你在整理老東西時，找到了「${x[1]}」。它會成為家族的傳家物。`)});
E69('reg_talk',58,80,1.2,()=>regrets196().some(x=>!x.done),()=>{const r=regrets196().filter(x=>!x.done);const x=pick(r);return {t:`最近你常常想起一件事：${x.t}。`,c:[
 ch(x.fix+(x.cost?`（NT$${x.cost.toLocaleString()}）`:''),()=>fixReg196(x.id)||N('現在還沒辦法。')),
 ch('讓它過去吧',()=>{chg('happy',-2);return N('你嘆了口氣，把這件事收回心底。')})]}});
/* ---- 家族傳承：換代時套用 ---- */
const _as196=applySuccession;applySuccession=function(r,k){let f=null;try{f=fam196();f.rep=Math.max(f.rep,repNow196());f.pnw=Math.max(0,netWorth())}catch(e){}
 const g0=S.gen,res=_as196.apply(this,arguments);
 try{if(S.gen>g0&&f){S.fam196=f;f.gen=S.gen;let m=Math.min(600000,f.rep*20000);if(f.motto===0)m*=2;if(f.heir.includes('jade'))m+=100000;if(f.heir.includes('key'))m+=60000;S.money+=m;
  if(f.heir.includes('photo'))chg('happy',5);if(f.heir.includes('recipe'))chg('health',4);if(f.heir.includes('watch'))chg('smarts',3);
  if(f.motto===1)chg('smarts',5);if(f.motto===2)chg('happy',6);if(f.motto===3){chg('health',3);chg('happy',3)}
  if(m>0||f.heir.length||f.motto>=0)log(`家族的名聲與傳家物帶來了一點底氣${m?`（起始存款 +NT$${m.toLocaleString()}）`:''}。`,'good')}}catch(e){}return res};
/* ---- 結局：劇本＋日記 ---- */
const _se196=showEnd;showEnd=function(){const r=_se196.apply(this,arguments);
 try{const mb=document.getElementById('modalBody');if(mb&&mb.insertAdjacentHTML&&!document.getElementById('en196')){const e=ending196(),d=Object.entries(S.diary196||{}).slice(-4);
  mb.insertAdjacentHTML('afterbegin',`<div id="en196" style="margin:8px 0 12px;padding:12px;border-radius:14px;background:color-mix(in srgb,var(--acc,#5b8a72) 12%,var(--card,#fff));border:1px solid var(--line,#0002)"><div class="sub" style="margin:0">這一生的劇本</div><div style="font-size:20px;font-weight:700;margin:2px 0">${e.t}</div><div class="sub" style="margin:0">${e.s}</div><div class="sub" style="margin-top:6px">已收集結局：${e.n} / ${EN196.length}</div>${d.length?`<div class="sub" style="margin-top:8px"><b>你的日記</b></div>${d.map(([a,t])=>`<div class="sub">${a} 歲：${esc(t)}</div>`).join('')}`:''}</div>`)}}catch(x){}return r};
/* ---- 人生頁：新區塊 ---- */
function sec196(t,b){return `<details style="margin:10px 0"><summary>${t}</summary>${b}</details>`}
function views196(){const f=fam196(),L=regrets196(),p=S.pet196,ns=(S.news196||[]).slice(-12).reverse(),al=(S.alb196||[]).slice().reverse(),dy=Object.entries(S.diary196||{}).reverse();let h='';
 /* 日記 */
 h+=sec196(`日記本（${dy.length} 篇）`,`<div class="sub">今年想對自己說一句話（最多 40 字）。結局時會一起出現。</div><textarea id="dy196" rows="2" maxlength="40" style="width:100%;border:1px solid var(--line);border-radius:10px;padding:8px;font-size:15px" placeholder="例如：今年學會了慢一點。">${esc((S.diary196||{})[S.age]||'')}</textarea><button class="btn" data-a="k196:dy:save">寫下今年（${S.age} 歲）</button>${dy.slice(0,8).map(([a,t])=>`<div class="sub"><b>${a} 歲</b>　${esc(t)}</div>`).join('')}`);
 /* 相簿 */
 h+=sec196(`人生相簿（${al.length} 張）`,al.length?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${al.slice(0,12).map(x=>`<div style="border-radius:12px;padding:8px;background:linear-gradient(${x.h>=60?'#fbe9c8,#f7d6c0':x.h>=35?'#e2ecf3,#d6e4ea':'#dcdbe3,#cfd0d9'});border:1px solid #0001"><div style="font-size:12px;opacity:.7">${x.age} 歲・${x.y} 年</div><div style="font-size:14px;line-height:1.4;margin-top:3px">${esc(x.t)}</div></div>`).join('')}</div><button class="btn" data-a="k196:alb:copy" style="margin-top:8px">複製相簿文字</button>`:'<div class="sub">重要時刻（畢業、結婚、升遷、買房……）會自動留下一張。</div>');
 /* 朋友圈 */
 const fl=friends196(),mine=netWorth();let rk='';if(fl.length&&fl.some(x=>x.w196!=null)){const w=fl.filter(x=>x.w196!=null),k=w.filter(x=>x.w196>mine).length+1;rk=`<div class="sub">和 ${w.length} 位朋友、同事相比，你的財富排第 ${k}。（朋友的數字是模擬估計）</div>`}
 h+=sec196(`朋友圈動態（${(S.news196||[]).length} 則）`,rk+(ns.length?ns.map(x=>`<div class="sub"><b>${esc(x.n)}</b>（${x.age} 歲）${x.t}${x.cmp?`<br><i>${x.cmp}</i>`:''}</div>`).join(''):'<div class="sub">交到朋友、同事後，近況會出現在這裡。</div>'));
 /* 遺憾 */
 h+=sec196(`人生遺憾（${L.filter(x=>!x.done).length} 件未補）`,L.length?L.map(x=>`<div class="sub"><b>${x.done?'已補上':'遺憾'}</b>　${x.t}</div>${x.done?'':`<button class="btn" data-a="k196:rg:fix:${x.id}">${x.fix}${x.cost?`（NT$${x.cost.toLocaleString()}）`:''}</button>`}`).join(''):'<div class="sub">年紀還輕，目前沒有放不下的事。</div>');
 /* 寵物 */
 h+=sec196(`寵物${p?`（${esc(p.n)}）`:''}`,p?`<div class="sub">${p.dead?`${esc(p.n)}已在 ${p.dead} 歲那年離開。`:`${p.t}　${esc(p.n)}　${p.age} 歲　親密度 ${p.bond}`}</div>${p.dead?'':`<button class="btn" data-a="k196:pt:pat">${p.petY===S.age?'今年陪過了':'陪牠玩、餵牠吃好料'}</button>`}`:'<div class="sub">還沒有寵物。小時候家人會問你，長大後也可能遇到流浪的小傢伙。</div>');
 /* 家族 */
 h+=sec196(`家族傳承（名聲 ${Math.max(f.rep,repNow196())}）`,`<div class="sub">名聲：${Math.max(f.rep,repNow196())}。每 NT$500 萬淨資產、每 8 個成就、政治聲望都會累積。傳給下一代時，每點名聲換 NT$2 萬起始存款（最多 60 萬）。</div><div class="sub"><b>傳家物</b>：${f.heir.length?f.heir.map(i=>{const x=HR196.find(z=>z[0]===i);return `${x[1]}（${x[2]}）`}).join('、'):'還沒有，整理老東西時可能發現。'}</div><div class="sub"><b>家訓</b>（下一代開始時生效）</div>${MO196.map((m,i)=>`<button class="btn${f.motto===i?' p':''}" data-a="k196:fm:m:${i}">${m[0]}<small>${m[1]}</small></button>`).join('')}`);
 /* 結局 */
 let c=0;try{c=lsGet('lifesim_end196',[]).length}catch(e){}
 h+=sec196(`結局劇本（已收集 ${c}/${EN196.length}）`,`<div class="sub">每一局結束時，你的人生會被定調成一種劇本：</div>${EN196.map(x=>`<div class="sub"><b>${x[0]}</b>　${x[1]}</div>`).join('')}`);
 /* 難度 */
 const d=dfi196();
 h+=sec196(`難度：${DF196[d][0]}`,`${DF196.map((x,i)=>`<button class="btn${d===i?' p':''}" data-a="k196:df:${i}">${x[0]}<small>${x[1]}</small></button>`).join('')}<div class="sub">難度影響之後每一年的健康、快樂、壓力變化；不影響金錢。</div>`);
 return h}
const _lf196=lifeHTML;lifeHTML=function(){let h=_lf196.apply(this,arguments);try{h+=`<h3 style="margin-top:18px">更多人生</h3>`+views196()}catch(e){}return h};
const _hd196=handle;handle=function(a){
 if(typeof a==='string'&&S&&/^k196:/.test(a)){const p=a.split(':').slice(1);
  const done=m=>{if(m)view.msg=m;try{save&&save()}catch(e){}render();try{showSheet(view.tab,view.sub)}catch(e){}};
  if(p[0]==='dy'){const el=document.getElementById('dy196'),v=el?el.value.trim().slice(0,40):'';if(v){S.diary196=S.diary196||{};S.diary196[S.age]=v;done(G('日記寫好了。'))}else done(N('還沒有寫任何字。'));return}
  if(p[0]==='alb'){const t=(S.alb196||[]).map(x=>`${x.age} 歲（${x.y}）${x.t}`).join('\n');try{navigator.clipboard.writeText(`${S.name} 的人生相簿\n${t}`);done(G('已複製。'))}catch(e){done(N('這個瀏覽器無法複製。'))}return}
  if(p[0]==='rg'){done(fixReg196(p[2]));return}
  if(p[0]==='pt'){const q=S.pet196;if(q&&!q.dead&&q.petY!==S.age){q.petY=S.age;q.bond=cl(q.bond+6);chg('happy',2);chg('stress',-2);S.money-=Math.min(S.money,500);done(G(`${q.n}開心地蹭著你。`))}else done(N('今年已經陪過了。'));return}
  if(p[0]==='fm'){fam196().motto=+p[2];done(G(`家訓定為「${MO196[+p[2]][0]}」。`));return}
  if(p[0]==='df'){const k=+p[1];lsSet(PREFK,Object.assign({},lsGet(PREFK,{}),{df:k}));done(G(`難度改為「${DF196[k][0]}」。`));return}}
 return _hd196.apply(this,arguments)};
/* 起始畫面：難度選擇 */
const _ex196=extras177;extras177=function(){_ex196.apply(this,arguments);try{const x=$('x177');if(!x||$('df196'))return;const d=dfi196(),w=document.createElement('div');w.id='df196';w.style.cssText='margin:8px 0';
 w.innerHTML=`<div class="sub" style="margin:4px 0">難度</div><div class="seg">${DF196.map((q,i)=>`<button class="${d===i?'on':''}" data-df="${i}">${q[0]}</button>`).join('')}</div><div class="sub" id="dfd196">${DF196[d][1]}</div>`;
 x.insertBefore(w,x.firstChild);w.querySelectorAll('button').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const k=+b.dataset.df;lsSet(PREFK,Object.assign({},lsGet(PREFK,{}),{df:k}));w.querySelectorAll('button').forEach(z=>z.classList.toggle('on',z===b));$('dfd196').textContent=DF196[k][1]})}catch(e){}};
