/* INDIGA HR LMS — interaktiv "story" darslar (ekranma-ekran). courses.json ichidagi lessons[].screens bo'yicha ishlaydi. */
(function(){
const css=`
.st{--b:#7A0019;--r:#E1A8A6;--p:#F8ECEB;--t:#2A1A1D;--m:#6E6264}
.st-top{display:flex;align-items:center;gap:10px;margin:2px 0 12px}
.st-x{border:0;background:#fff;border-radius:12px;width:38px;height:38px;font-size:18px;color:var(--b);box-shadow:0 2px 8px rgba(122,0,25,.08);cursor:pointer;flex:none}
.st-bar{flex:1;display:flex;gap:4px}.st-bar i{flex:1;height:5px;border-radius:3px;background:#ead9d8;transition:.3s}.st-bar i.st-on{background:var(--b)}
.st-n{font-size:12px;color:var(--m);font-weight:700;flex:none}
.st-card{background:#fff;border-radius:22px;padding:18px;box-shadow:0 8px 30px rgba(122,0,25,.08);animation:stin .35s ease}
@keyframes stin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.st-hero{position:relative;border-radius:18px;overflow:hidden;margin:-4px -4px 14px;min-height:230px;background:linear-gradient(135deg,#7A0019,#4E0010);display:flex;align-items:flex-end}
.st-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.st-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(42,0,10,0) 35%,rgba(42,0,10,.82))}
.st-hero .st-in{position:relative;z-index:1;padding:18px;color:#fff}
.st-hero .st-k{font-size:11px;letter-spacing:.12em;font-weight:800;color:#F3C9C7}
.st-hero h2{color:#fff!important;font-size:23px;line-height:1.2;margin:6px 0 0!important;text-align:left!important}
.st-hero.noimg{min-height:190px}.st-hero.noimg:before{content:"";position:absolute;right:-40px;top:-40px;width:220px;height:220px;border-radius:50%;border:34px solid rgba(225,168,166,.18)}
.st-lead{font-size:15px;line-height:1.6;color:var(--t);margin:0 0 6px}
.st-md{font-size:15px;line-height:1.62;color:var(--t)}.st-md h3{font-size:18px;color:var(--b);margin:16px 0 6px}.st-md p{margin:6px 0}
.st-img{margin:12px -4px;border-radius:16px;overflow:hidden;background:#f3eceb}.st-img img{width:100%;display:block}.st-img figcaption{font-size:12.5px;color:var(--m);padding:8px 12px}
.st-cards{display:grid;grid-template-columns:repeat(var(--c,2),1fr);gap:10px;margin:12px 0}
@media(max-width:520px){.st-cards[data-c="3"]{grid-template-columns:1fr}}
.st-cd{background:var(--p);border-radius:16px;padding:12px 13px}.st-cd .st-e{font-size:22px;line-height:1}.st-cd b{display:block;font-size:14px;margin:6px 0 3px;color:var(--t)}.st-cd span{font-size:13px;color:var(--m);line-height:1.45}
.st-tip{background:linear-gradient(135deg,#FBF1EF,#F6E3E1);border-left:4px solid var(--b);border-radius:14px;padding:12px 14px;margin:12px 0;font-size:14px;line-height:1.55}
.st-steps{margin:12px 0;position:relative}.st-step{display:flex;gap:12px;padding:8px 0;position:relative}.st-step .st-d{width:28px;height:28px;border-radius:50%;background:var(--b);color:#fff;font-size:12px;font-weight:800;display:grid;place-items:center;flex:none;z-index:1}
.st-step:not(:last-child):before{content:"";position:absolute;left:13px;top:34px;bottom:-6px;width:2px;background:#ead9d8}
.st-step b{display:block;font-size:14.5px;color:var(--t)}.st-step span{font-size:13px;color:var(--m)}
.st-flips{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}@media(max-width:420px){.st-flips{grid-template-columns:1fr}}
.st-fl{border:0;border-radius:16px;min-height:96px;padding:14px;text-align:left;cursor:pointer;background:#fff;box-shadow:inset 0 0 0 1.5px #ead9d8;font:inherit;color:var(--t);transition:.25s}
.st-fl b{font-size:15px}.st-fl small{display:block;color:var(--m);font-size:11.5px;margin-top:6px}
.st-fl.st-on{background:var(--b);color:#fff;box-shadow:none}.st-fl.st-on small{display:none}.st-fl .st-bk{display:none;font-size:13.5px;line-height:1.5}.st-fl.st-on .st-bk{display:block}.st-fl.st-on .st-fr{display:none}
.st-talk{margin:12px 0;display:flex;flex-direction:column;gap:8px}.st-talk .st-ph{border-radius:16px;overflow:hidden;margin-bottom:4px}.st-talk .st-ph img{width:100%;display:block}
.st-bub{max-width:86%;padding:10px 13px;border-radius:18px;font-size:14px;line-height:1.5}
.st-bub em{display:block;font-style:normal;font-size:11px;font-weight:800;letter-spacing:.05em;opacity:.75;margin-bottom:2px}
.st-bub.st-k{background:var(--b);color:#fff;align-self:flex-start;border-bottom-left-radius:6px}.st-bub.st-m{background:#F2ECEB;color:var(--t);align-self:flex-end;border-bottom-right-radius:6px}
.st-dd{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}@media(max-width:420px){.st-dd{grid-template-columns:1fr}}
.st-dd>div{border-radius:16px;padding:12px 13px;font-size:13.5px;line-height:1.5}.st-dd .st-y{background:#E7F3EC;color:#1d5c3d}.st-dd .st-nn{background:#FBECEA;color:#8e1f19}.st-dd b{display:block;font-size:12px;letter-spacing:.06em;margin-bottom:4px}
.st-dd img{width:100%;border-radius:10px;margin-bottom:8px;display:block}
.st-q{background:#FBF7F6;border-radius:18px;padding:14px;margin:12px 0}.st-q .st-h{font-size:11px;font-weight:800;letter-spacing:.1em;color:var(--b)}.st-q b.st-qq{display:block;font-size:15px;margin:6px 0 8px;color:var(--t)}
.st-q button{display:block;width:100%;text-align:left;border:1.5px solid #ead9d8;background:#fff;border-radius:12px;padding:11px 13px;margin:6px 0;font:inherit;font-size:14px;cursor:pointer;color:var(--t)}
.st-q button.st-ok{border-color:#3F8F6B;background:#E7F3EC}.st-q button.st-no{border-color:#c0392b;background:#FBECEA}.st-q button:disabled{cursor:default}
.st-q .st-ex{font-size:13.5px;margin-top:6px;padding:8px 10px;border-radius:10px}.st-q .st-ex.st-ok{background:#E7F3EC;color:#1d5c3d}.st-q .st-ex.st-no{background:#FBECEA;color:#8e1f19}
.st-quote{margin:12px 0;padding:30px 18px 18px;border-radius:18px;background:var(--b);color:#fff;font-size:15px;line-height:1.6;position:relative}.st-quote:before{content:"“";position:absolute;top:-10px;left:12px;font-size:64px;color:var(--r);font-family:Georgia,serif}.st-quote i{display:block;font-style:normal;font-size:12px;color:#F3C9C7;margin-top:8px;font-weight:700}
.st-big{display:flex;gap:14px;align-items:center;margin:12px 0;padding:14px;border-radius:18px;background:linear-gradient(135deg,#7A0019,#4E0010);color:#fff}.st-big b{font-size:30px;font-weight:900;color:#F3C9C7;flex:none}.st-big span{font-size:13.5px;line-height:1.45}
.st-org{container-type:inline-size;margin:12px 0;display:flex;flex-direction:column;align-items:stretch}.st-oar{font-size:11.5px;font-weight:700;color:#b08a8f;padding:3px 0 3px 18px}.st-odt{font-size:12px;color:var(--m);margin:14px 0 6px;text-align:center}
.st-on1{box-sizing:border-box;border-radius:16px;padding:10px 14px;text-align:left;background:var(--b);color:#fff}
.st-on1 small{display:block;font-size:11px;letter-spacing:.1em;font-weight:800;color:#F3C9C7;text-transform:uppercase}.st-on1 b{display:block;font-size:16px;margin:2px 0}.st-on1 span{font-size:12.5px;opacity:.85}
.st-on1.st-l{background:#fff;color:var(--t);box-shadow:inset 0 0 0 1.5px #ead9d8}.st-on1.st-l small{color:var(--b)}.st-on1.st-l span{color:var(--m);opacity:1}
.st-on1.st-me{background:linear-gradient(135deg,#E1A8A6,#F3C9C7);color:#4E0010;box-shadow:0 8px 22px rgba(122,0,25,.18)}.st-on1.st-me small{color:#7A0019}
.st-oln{width:2px;height:16px;background:#d9bfc0}
.st-odp{display:flex;flex-wrap:nowrap;gap:min(6px,1cqw);justify-content:center;padding:10px 6px;border-radius:14px;background:var(--p);width:100%;box-sizing:border-box}
.st-odp i{font-style:normal;font-size:min(12.5px,2.8cqw);font-weight:700;padding:5px min(10px,1.5cqw);border-radius:99px;background:#fff;color:var(--m);white-space:nowrap}.st-odp i.h{background:var(--b);color:#fff}
.st-sy{margin:12px 0}.st-syq{background:#FBF7F6;border-radius:18px;padding:14px;margin:10px 0}.st-syq b.q{display:block;font-size:15px;margin-bottom:8px;color:var(--t)}
.st-syq button{display:block;width:100%;text-align:left;border:1.5px solid #ead9d8;background:#fff;border-radius:12px;padding:11px 13px;margin:6px 0;font:inherit;font-size:14px;cursor:pointer;color:var(--t)}
.st-syq button.sel{border-color:var(--b);background:var(--p);font-weight:700}
.st-syr{border-radius:20px;padding:18px;background:linear-gradient(135deg,#7A0019,#4E0010);color:#fff;margin-top:12px}.st-syr small{font-size:11px;letter-spacing:.1em;font-weight:800;color:#F3C9C7}.st-syr h4{font-size:21px;margin:4px 0 8px;color:#fff}.st-syr p{font-size:14px;line-height:1.55;margin:6px 0}
.st-syb{display:flex;align-items:center;gap:8px;font-size:12.5px;margin:6px 0}.st-syb u{flex:1;height:8px;border-radius:4px;background:rgba(255,255,255,.18);text-decoration:none;overflow:hidden}.st-syb u i{display:block;height:100%;background:#F3C9C7;border-radius:4px}.st-syb span{width:92px}
.st-syn{font-size:12.5px;color:var(--m);margin-top:10px;line-height:1.5}
.nw{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -4px 6px;padding:2px 4px 8px;scrollbar-width:none}.nw::-webkit-scrollbar{display:none}
.nw-c{position:relative;flex:0 0 88%;min-height:190px;border-radius:22px;overflow:hidden;scroll-snap-align:center;display:flex;align-items:flex-end;background:#4E0010;box-shadow:0 10px 26px rgba(122,0,25,.22)}
.nw-c:only-child{flex-basis:100%}
.nw-c .bg{position:absolute;inset:-24px;background-size:cover;background-position:center 25%;filter:blur(4px) saturate(1.1);transform:scale(1.08)}
.nw-c:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(78,0,16,.2),rgba(60,0,14,.82))}
.nw-c .tx{position:relative;z-index:1;padding:16px 18px;color:#fff}
.nw-c .tg{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.08em;padding:5px 10px;border-radius:99px;background:rgba(255,255,255,.2);backdrop-filter:blur(4px)}
.nw-c b{display:block;font-size:19px;line-height:1.25;margin:9px 0 5px}.nw-c p{margin:0;font-size:13.5px;line-height:1.5;opacity:.92}.nw-c em{display:block;font-style:normal;font-size:11.5px;opacity:.7;margin-top:8px}
.nw-d{display:flex;gap:5px;justify-content:center;margin-bottom:10px}.nw-d i{width:6px;height:6px;border-radius:50%;background:#dcc5c6}.nw-d i:first-child{background:#7A0019;width:16px;border-radius:3px}
.st-svgw{margin:12px -4px}.st-svg{overflow-x:auto;border-radius:16px;background:#fff;box-shadow:inset 0 0 0 1.5px #ead9d8;padding:12px 8px;-webkit-overflow-scrolling:touch}.st-svg svg{display:block}.st-svgh{font-size:12px;font-weight:700;color:#7A0019;margin:0 6px 6px;text-align:right}@media(min-width:900px){.st-svgh{display:none}}
.st-nav{display:flex;gap:10px;margin-top:14px;position:sticky;bottom:8px;z-index:5}
.st-nav button{flex:1;border:0;border-radius:14px;padding:14px;font:inherit;font-weight:800;font-size:15px;cursor:pointer}
.st-nav .st-p{background:#fff;color:var(--b);box-shadow:inset 0 0 0 1.5px #ead9d8;flex:0 0 30%}.st-nav .st-nn{background:var(--b);color:#fff;box-shadow:0 6px 18px rgba(122,0,25,.25)}.st-nav .st-nn:disabled{background:#c9a0a8;box-shadow:none}
.st-done{text-align:center;padding:10px 0}.st-done .ic{font-size:44px}
.st-all .st-card{margin-bottom:14px;box-shadow:none;border:1px solid #f0e3e1}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MD=t=>E(t).split('\n').map(line=>{let x=line.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');if(x.startsWith('## '))return `<h3>${x.slice(3)}</h3>`;if(/^- /.test(x))return `<p style="padding-left:16px;position:relative"><span style="position:absolute;left:2px">•</span>${x.slice(2)}</p>`;return x?`<p>${x}</p>`:''}).join('');
const SS=()=>{const S=window.__S;S.sp=S.sp||{};S.sq=S.sq||{};S.sf=S.sf||{};return S};
function block(b,key,bi,live){
 const t=b.t;
 if(t=='hero')return `<div class="st-hero ${b.img?'':'noimg'}">${b.img?`<img src="${E(b.img)}" alt="">`:''}<div class="st-in"><div class="st-k">${E(b.kick)}</div><h2>${E(b.title)}</h2></div></div><p class="st-lead">${E(b.text)}</p>`;
 if(t=='text')return `<div class="st-md">${MD(b.md)}</div>`;
 if(t=='tip')return `<div class="st-tip">${MD(b.md).replace(/<\/?p>/g,'')}</div>`;
 if(t=='img')return `<figure class="st-img" style="margin:12px -4px"><img src="${E(b.img)}" alt="" loading="lazy">${b.cap?`<figcaption>${E(b.cap)}</figcaption>`:''}</figure>`;
 if(t=='cards')return `<div class="st-cards" data-c="${b.cols||2}" style="--c:${b.cols||2}">${b.items.map(i=>`<div class="st-cd"><div class="st-e">${E(i[0])}</div><b>${E(i[1])}</b>${i[2]?`<span>${E(i[2])}</span>`:''}</div>`).join('')}</div>`;
 if(t=='steps')return `<div class="st-steps">${b.items.map((i,k)=>`<div class="st-step"><div class="st-d">${k+1}</div><div><b>${E(i[0])}</b>${i[1]?`<span>${E(i[1])}</span>`:''}</div></div>`).join('')}</div>`;
 if(t=='flip'){const S=SS();return `<div class="st-flips">${b.items.map((i,k)=>{const id=key+':'+bi+':'+k,on=live&&S.sf[id];return `<button class="st-fl ${on||!live?'st-on':''}" data-stf="${id}"><div class="st-fr"><b>${E(i[0])}</b><small>Bosing →</small></div><div class="st-bk"><b style="display:block;font-size:12px;opacity:.8;margin-bottom:4px">${E(i[0])}</b>${E(i[1])}</div></button>`}).join('')}</div>`}
 if(t=='talk')return `<div class="st-talk">${b.img?`<div class="st-ph"><img src="${E(b.img)}" alt="" loading="lazy"></div>`:''}${b.lines.map(l=>`<div class="st-bub ${l[0]=='Mijoz'?'st-m':'st-k'}"><em>${E(l[0]).toUpperCase()}</em>${E(l[1])}</div>`).join('')}</div>`;
 if(t=='dd')return `<div class="st-dd"><div class="st-y">${b.do[0]?`<img src="${E(b.do[0])}" alt="">`:''}<b>${E(b.lab?b.lab[0]:'✓ TO‘G‘RI')}</b>${E(b.do[1])}</div><div class="st-nn">${b.no[0]?`<img src="${E(b.no[0])}" alt="">`:''}<b>${E(b.lab?b.lab[1]:'✗ NOTO‘G‘RI')}</b>${E(b.no[1])}</div></div>`;
 if(t=='org'){const L=b.levels,N=L.length;const n=(x,c,k)=>`<div class="st-on1 ${c}" style="margin-left:${k*9}px"><small>${E(x[0])}</small><b>${E(x[1])}</b><span>${E(x[2])}</span></div>`;
  return `<div class="st-org">${L.map((x,i)=>n(x,i<2?'':'st-l',N-i)+`<div class="st-oar" style="margin-left:${(N-i)*9-4}px">↑ bo‘ysunadi</div>`).join('')}${n(b.me,'st-me',0)}<div class="st-odt">Savdodan tashqari bo‘limlar (ular ham ijrochi direktorga bo‘ysunadi):</div><div class="st-odp">${b.deps.map(d=>`<i>${E(d)}</i>`).join('')}</div></div>`}
 if(t=='style'){const S=SS();S.sy=S.sy||{};const id=key+':'+bi,A=S.sy[id]=S.sy[id]||{};const n=b.items.length,done=Object.keys(A).length>=n;
  let res='';if(done||!live){const cnt={};Object.keys(b.keys).forEach(k=>cnt[k]=0);Object.values(A).forEach(k=>cnt[k]++);const ord=Object.keys(cnt).sort((x,y)=>cnt[y]-cnt[x]);const top=b.keys[ord[0]],sec=b.keys[ord[1]];
   res=live?`<div class="st-syr"><small>SIZNING ISH USLUBINGIZ</small><h4>${E(top[0])}</h4><p>${E(top[1])}</p><p><b>Kuchli tomoningiz:</b> ${E(top[2])}</p><p><b>Yana kuchliroq bo‘lish uchun:</b> ${E(top[3])}</p>${ord.map(k=>`<div class="st-syb"><span>${E(b.keys[k][0])}</span><u><i style="width:${Math.round(cnt[k]/n*100)}%"></i></u>${cnt[k]}/${n}</div>`).join('')}${cnt[ord[1]]?`<p style="opacity:.85">Ikkinchi uslubingiz — ${E(sec[0])}.</p>`:''}</div><div class="st-syn">Bu baho emas va «yaxshi/yomon» degani emas — har bir uslub jamoaga kerak. Natijani HR bilan birga muhokama qilasiz.</div>`:`<div class="st-syn">Uslublar: ${Object.values(b.keys).map(k=>'<b>'+E(k[0])+'</b> — '+E(k[1])).join(' · ')}</div>`}
  return `<div class="st-sy">${b.items.map((q,qi)=>`<div class="st-syq"><b class="q">${qi+1}. ${E(q.q)}</b>${q.o.map((o,oi)=>`<button data-sty="${id}|${qi}|${o[1]}" class="${live&&A[qi]==o[1]?'sel':''}">${E(o[0])}${live?'':' <span style="color:#9a8f91">→ '+E(b.keys[o[1]][0])+'</span>'}</button>`).join('')}</div>`).join('')}${res}</div>`}
 if(t=='svg')return `<div class="st-svgw">${b.hint?`<div class="st-svgh">${E(b.hint)}</div>`:''}<div class="st-svg"${b.fit?' style="overflow:hidden;padding:10px 6px"':''}><div style="width:${b.fit?'100%':(b.w||760)+'px'}">${b.svg}</div></div></div>`;
 if(t=='quote')return `<div class="st-quote">${E(b.text)}<i>— ${E(b.who)}</i></div>`;
 if(t=='big')return `<div class="st-big"><b>${E(b.n)}</b><span>${E(b.label)}</span></div>`;
 if(t=='check'){const S=SS(),id=key+':'+bi,a=live?S.sq[id]:b.c,done=a!=null;
  return `<div class="st-q"><div class="st-h">⚡ TEZKOR SAVOL</div><b class="st-qq">${E(b.q)}</b>${b.o.map((o,j)=>`<button data-stq="${id}:${j}" ${done?'disabled':''} class="${done&&j==b.c?'st-ok':done&&j==a?'st-no':''}">${E(o)}</button>`).join('')}${done?`<div class="st-ex ${a==b.c?'st-ok':'st-no'}">${a==b.c?'✓ ':'✗ Unday emas. '}${E(b.e)}</div>`:''}</div>`}
 return '';
}
const checksDone=(l,si)=>{const S=SS();S.sy=S.sy||{};return l.screens[si].every((b,bi)=>b.t=='check'?S.sq[l.id+':'+si+':'+bi]!=null:b.t=='style'?Object.keys(S.sy[l.id+':'+si+':'+bi]||{}).length>=b.items.length:true)};
window.storyView=function(c,l){const S=SS();const n=l.screens.length+(l.quiz&&l.quiz.length?1:0);let i=Math.min(S.sp[l.id]||0,n-1);
 if(S._sl!==l.id){S._sl=l.id;S.qa={};S.qdone=false}
 const bar=Array.from({length:n},(_,k)=>`<i class="${k<=i?'st-on':''}"></i>`).join('');
 let body,nav;
 if(i<l.screens.length){body=l.screens[i].map((b,bi)=>block(b,l.id+':'+i,bi,true)).join('');const ok=checksDone(l,i);
  nav=`<div class="st-nav">${i>0?`<button class="st-p" data-stn="-1">←</button>`:''}<button class="st-nn" data-stn="1" ${ok?'':'disabled'}>${ok?(i==l.screens.length-1?(n>l.screens.length?'Testga o‘tish →':'Darsni yakunlash ✓'):'Davom etish →'):'Avval savolga javob bering'}</button></div>`}
 else{S.qkey=l.id;S.qQ=l.quiz;body=`<div class="st-hero noimg" style="min-height:140px"><div class="st-in"><div class="st-k">DARS TESTI</div><h2>Bilimingizni tekshiring</h2></div></div><p class="st-lead">${l.quiz.length} ta savol. O‘tish bali — ${S.test.pass}%. Har bir javobdan keyin izoh chiqadi.</p>`+quizBlock(l.id,l.quiz,true);
  nav=`<div class="st-nav" style="position:static"><button class="st-p" data-stn="-1">← Darsga qaytish</button></div>`}
 return `<div class="st"><div class="st-top"><button class="st-x" data-vc2="${c.id}" title="Kursga qaytish">✕</button><div class="st-bar">${bar}</div><span class="st-n">${i+1}/${n}</span></div><div class="st-card" id="stcard">${body}</div>${nav}</div>`};
window.storyAll=function(l){return `<div class="st st-all">${l.screens.map((sc,si)=>`<div class="st-card"><div class="st-n" style="margin-bottom:8px">EKRAN ${si+1}/${l.screens.length}</div>${sc.map((b,bi)=>block(b,'hr'+l.id+':'+si,bi,false)).join('')}</div>`).join('')}</div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-stn],[data-stq],[data-stf],[data-sty]');if(!b)return;e.preventDefault();e.stopPropagation();const S=SS(),d=b.dataset;
 if(d.sty){const p=d.sty.split('|');S.sy=S.sy||{};(S.sy[p[0]]=S.sy[p[0]]||{})[p[1]]=p[2];const y=(document.querySelector('.pbody')||document.scrollingElement).scrollTop;route();const pb=document.querySelector('.pbody')||document.scrollingElement;pb.scrollTop=y;return}
 if(d.stf){S.sf[d.stf]=!S.sf[d.stf];b.classList.toggle('st-on');return}
 if(d.stq){const p=d.stq.split(':');const j=+p.pop();const id=p.join(':');if(S.sq[id]!=null)return;S.sq[id]=j;route();return}
 if(d.stn){const l=__VL[S.vl].l,n=l.screens.length+(l.quiz.length?1:0);let i=(S.sp[l.id]||0)+(+d.stn);
  if(i>=l.screens.length&&!l.quiz.length){S.lp[l.id]=100;try{S.xp=(S.xp||0)+20}catch(x){}S.sp[l.id]=0;S.vc=__VL[S.vl].c.id;S.vl=null;location.hash='x-kurs';route();window.toast&&toast('Dars yakunlandi ✓');return}
  S.sp[l.id]=Math.max(0,Math.min(i,n-1));route();const pb=document.querySelector('.pbody');(pb||window).scrollTo(0,0);window.scrollTo(0,0)}
},true);
window.newsBanner=function(){const N=window.__NEWS;return `<div class="nw">${N.map(n=>`<div class="nw-c">${n.img?`<div class="bg" style="background-image:url(${E(n.img)})"></div>`:''}<div class="tx"><span class="tg">${E(n.tag||'E‘LON')}</span><b>${E(n.title)}</b><p>${E(n.text)}</p>${n.date?`<em>${E(n.date)}</em>`:''}</div></div>`).join('')}</div>${N.length>1?`<div class="nw-d">${N.map(()=>'<i></i>').join('')}</div>`:''}`};
fetch('news.json?v='+Date.now()).then(r=>r.json()).then(n=>{window.__NEWS=n;try{route()}catch(e){}}).catch(()=>{});
(function h(){if(!window.__STORYHOOK||!window.COURSES_REF||!COURSES_REF().length)return setTimeout(h,300);__STORYHOOK()})();
})();
