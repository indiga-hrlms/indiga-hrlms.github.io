/* INDIGA Academy — demo rejim: server o'rniga brauzer ichidagi ma'lumot */
(function(){
const KEY='indiga_lms_demo_v1',STAFF=['hr','sa'];
const ROLES={xodim:'Xodim',mentor:'Mentor',sv:'Supervayzer',fr:'Filial rahbari',hr:'HR',sa:'Super admin'};
const POS=['Konsultant','Kassir','Supervayzer','Filial rahbari','Ombor xodimi','Tozalik xodimi'];
const DM={Kassir:'Bosh kassir','Ombor xodimi':'Ombor mudiri','Tozalik xodimi':'',Supervayzer:'Filial rahbari','Filial rahbari':"Savdo bo'limi rahbari",Konsultant:''};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d)};
function seed(){return{seq:10,cur:null,users:[
 {id:1,login:'zarina',pw:'demo123',n:'HR Admin',role:'sa',pos:'HR',b:'Ofis',sh:null,start:ago(30),mentor:'',active:true,learner:false,done:[],sc:{},hist:[],progress:{}},
 {id:2,login:'dilnoza',pw:'demo123',n:'Dilnoza Karimova',role:'xodim',pos:'Konsultant',b:'5-mkr',sh:2,start:ago(3),mentor:'',active:true,learner:true,done:[1],sc:{},hist:[],progress:{ack:{ly08l1:'2026-12-08T10:15'},lp:{ly08l1:100},vs0:{v1l1:{st:2,ix:{},q:{},qd:false,sit:null},v1l2:{st:2,ix:{},q:{},qd:false,sit:null},v1l3:{st:2,ix:{},q:{},qd:false,sit:null},}},hrd_id:'h1',hrdStart:ago(6),dep:'Savdo',tel:'',courses:[{id:'ly08',due:ago(-2),m:true,at:ago(2)}]},
 {id:3,login:'malika',pw:'demo123',n:'Malika Rahimova',role:'xodim',pos:'Kassir',b:'5-mkr',sh:1,start:ago(6),mentor:'Bosh kassir',active:true,learner:true,done:[1,3],sc:{},hist:[],progress:{disc:{s:{D:1,I:2,S:4,C:5},t:'C',t2:'S',at:ago(2)},lp:{},vs0:{v3l1:{st:2,ix:{},q:{},qd:false,sit:null}}},hrd_id:'h2',hrdStart:ago(9),dep:'Savdo',tel:'',courses:[{id:'ly02',due:ago(-1),m:true,at:ago(5)}]},
 {id:4,login:'sevinch',pw:'demo123',n:'Sevinch Tursunova',role:'xodim',pos:'Kassir',b:'Kitob',sh:3,start:ago(1),mentor:'Bosh kassir',active:true,learner:true,done:[],sc:{},hist:[],progress:{},hrd_id:'h3',hrdStart:ago(4),dep:'Savdo',tel:'',courses:[]}],
 hrd:[{id:'h1',n:'Dilnoza Karimova',pos:'Konsultant',b:'5-mkr',start:ago(6),st:'ishlaydi'},{id:'h2',n:'Malika Rahimova',pos:'Kassir',b:'5-mkr',start:ago(9),st:'ishlaydi'},{id:'h3',n:'Sevinch Tursunova',pos:'Kassir',b:'Kitob',start:ago(4),st:'ishlaydi'},{id:'h4',n:'Sabina Qodirova',pos:'SMM menejer',b:'Ofis',start:ago(1),st:'ishlaydi'},{id:'h5',n:'Nodira Saidova',pos:'Ombor xodimi',b:'Markaziy ombor',start:ago(3),st:'ishlaydi'},{id:'h6',n:'Gulshan Hamroyeva',pos:'Kassir',b:'Kitob',start:ago(2),st:'ishlaydi'},{id:'h7',n:'Dilafruz Ergasheva',pos:'Marketing bo\'limi boshlig\'i',b:'Ofis',start:ago(60),st:'ishlaydi'},{id:'h8',n:'Kamila Usmonova',pos:'Mobilograf',b:'Ofis',start:ago(20),st:'ishlaydi'},{id:'h9',n:'Feruza Jalilova',pos:'Kassir',b:'5-mkr',start:ago(90),st:'bo\'shatilgan'}],hrdLast:null,ann:"Dekabr oyi: yangi o'quv dasturi\nBarcha sotuv xodimlari 25-dekabrgacha lavozim yo'riqnomasi bilan tanishib chiqishi va 1-kursni tugatishi kerak. Savollar bo'lsa — menejerga.",
 shifts:[{id:1,n:'1-smena',s:'09:00',e:'17:00',off:'Dushanba',b:'5-mkr'},{id:2,n:'2-smena',s:'16:00',e:'23:00',off:'Juma',b:'5-mkr'},{id:3,n:'1-smena',s:'09:00',e:'17:00',off:'Seshanba',b:'Kitob'},{id:4,n:'2-smena',s:'16:00',e:'23:00',off:'Seshanba',b:'Kitob'}],
 audit:[],media:{}}}
let D;try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!D)D=seed();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const day=u=>Math.max(1,Math.floor((Date.now()-new Date(u.start+'T00:00:00'))/864e5)+1+((u.dayAdj)|0));
const DEPS={Savdo:['Konsultant','Sotuvchi-maslahatchi','Kassir','Bosh kassir','Supervayzer','Supervayzer-kassir','Filial rahbari','Filial menejeri','ROP'],Marketing:["Marketing bo'limi boshlig'i",'SMM menejer','Mobilograf','Storismeyker','Model (Brandface)'],Ombor:['Ombor xodimi','Ombor rahbari','Ombor operatori','Omborchi-qadoqlovchi'],"Moliya va ta'minot":["Moliya bo'limi boshlig'i",'Buxgalter','Zakup xodimi'],'Boshqaruv va HR':['HR menejer','HR','Ijrochi direktor'],"Xo'jalik":['Tozalik xodimi']};
const depOf=p=>Object.keys(DEPS).find(d=>DEPS[d].includes(p))||'Boshqa';
const out=(u,staff)=>{const o={id:u.id,n:u.n,pos:u.pos,b:u.b,sh:u.sh,day:day(u),start:u.start,mentor:u.mentor,role:u.role,active:u.active,learner:u.learner,done:u.done,sc:u.sc,hist:u.hist,lp:(u.progress||{}).lp||{},disc:(u.progress||{}).disc||null,ack:(u.progress||{}).ack||{},cr:(u.progress||{}).cr||{},seen:Object.entries((u.progress||{}).vs||{}).filter(([k,v])=>v&&v.st>=2).map(([k])=>k),dep:u.dep||depOf(u.pos),tel:u.tel||'',courses:u.courses||[],hrd:!!u.hrd_id,hrdStart:u.hrdStart||null,leftAt:u.leftAt||null};if(staff){o.login=u.login;o.credPending=!!u.tmp}return o};
const TRIAL=3;
function hrdSync(who){const today=new Date();today.setHours(0,0,0,0);const res={added:[],blocked:[],trial:[],updated:0,at:new Date().toISOString().slice(0,16)};const seen=new Set(D.hrd.map(h=>h.id));
 for(const h of D.hrd){const u=D.users.find(x=>x.hrd_id==h.id);const wd=Math.floor((today-new Date(h.start+'T00:00:00'))/864e5)+1;
  if(h.st=="bo'shatilgan"){if(u&&u.active){blk(u,who,"HRD'da bo'shatilgan");res.blocked.push(u.n)}continue}
  if(u)continue;
  if(wd<=TRIAL){const j=new Date(h.start+'T00:00:00');j.setDate(j.getDate()+TRIAL);res.trial.push({n:h.n,pos:h.pos,b:h.b,day:wd,joins:iso(j)});continue}
  const base=h.n.split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g,'')||'xodim';let lg=base,k=1;while(D.users.some(z=>z.login==lg))lg=base+(++k);const p=pw();const st=new Date(h.start+'T00:00:00');st.setDate(st.getDate()+TRIAL);
  const e={id:++D.seq,login:lg,pw:p,tmp:p,n:h.n,role:'xodim',pos:h.pos,b:h.b,sh:null,start:iso(st),mentor:DM[h.pos]||'',active:true,learner:true,done:[],sc:{},hist:[],progress:{},hrd_id:h.id,hrdStart:h.start,dep:depOf(h.pos),tel:'',courses:[]};
  D.users.unshift(e);res.added.push({id:e.id,n:e.n,login:lg,password:p});aud(who,'HRD',`${e.n} HRD'dan qabul qilindi (${wd}-ish kuni): ${e.pos}, ${e.b}`)}
 for(const u of D.users)if(u.hrd_id&&!seen.has(u.hrd_id)&&u.active){blk(u,who,"HRD ro'yxatidan o'chirilgan");res.blocked.push(u.n)}
 if(who=='HRD avtomat'&&!res.added.length&&!res.blocked.length&&D.hrdLast){D.hrdLast.trial=res.trial;save();return D.hrdLast}aud(who,'HRD',`Sinxronizatsiya: +${res.added.length} qabul, ${res.blocked.length} bloklandi, ${res.trial.length} sinovda`);D.hrdLast=res;save();return res}
function blk(u,who,why){u.active=false;u.leftAt=iso(new Date());u.tmp=null;aud(who,'HRD',`${u.n}: hisob bloklandi — ${why}. O'qish tarixi saqlandi.`)}
const me=()=>D.users.find(u=>u.id===D.cur);
const stamp=()=>{const d=new Date();return String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const aud=(w,m,t)=>{D.audit.unshift([stamp(),w,m,t]);D.audit=D.audit.slice(0,200)};
const R=(st,j)=>new Response(JSON.stringify(j),{status:st,headers:{'content-type':'application/json'}});
const pw=()=>Math.random().toString(36).slice(2,10);
const vis=u=>{const L0=D.users.filter(x=>x.learner);if(STAFF.includes(u.role))return L0;const L=L0.filter(x=>x.active);if(u.role=='fr'||u.role=='sv')return L.filter(x=>x.b==u.b);if(u.role=='mentor')return L.filter(x=>x.id==u.id||x.mentor==u.n);return u.learner?[u]:[]};
const of=window.fetch.bind(window);
window.fetch=async function(url,o={}){
 const u=typeof url=='string'?url:url.url;if(!u.startsWith('/api/'))return of(url,o);
 const m=(o.method||'GET').toUpperCase();let b={};try{b=o.body&&typeof o.body=='string'?JSON.parse(o.body):{}}catch(e){}
 const M=me();
 if(u=='/api/auth/login'){const x=D.users.find(z=>z.login==(b.login||'').trim().toLowerCase()&&z.pw==b.password&&z.active);if(!x)return R(401,{detail:"Login yoki parol noto'g'ri"});D.cur=x.id;save();return R(200,{ok:true})}
 if(u=='/api/auth/logout'){D.cur=null;save();return R(200,{ok:true})}
 if(!M)return R(401,{detail:'Kirish kerak'});
 const staff=STAFF.includes(M.role);
 if(u=='/api/announce'){if(m=='PUT'){if(!staff)return R(403,{detail:"Ruxsat yo'q"});D.ann=b.t||'';aud(M.n,"E'lon","Xodimlar uchun e'lon yangilandi");save();return R(200,{ok:true})}return R(200,{t:D.ann||''})}
 if(u=='/api/bootstrap'&&staff)hrdSync('HRD avtomat');
 if(u=='/api/hrd/sync'){if(!staff)return R(403,{detail:"Ruxsat yo'q"});return R(200,hrdSync(M.n))}
 if(u=='/api/hrd/status'){if(!staff)return R(403,{detail:"Ruxsat yo'q"});return R(200,{api:false,demo:true,every:30,trialDays:TRIAL,last:D.hrdLast||{},pending:D.users.filter(x=>x.active&&x.tmp).map(x=>({id:x.id,n:x.n,login:x.login,password:x.tmp,b:x.b,pos:x.pos})),hrd:D.hrd})}
 if(u=='/api/hrd/import')return R(422,{detail:"Demo rejimida Excel import o'chirilgan — haqiqiy tizimda HRD eksport fayli shu yerda yuklanadi"});
 let hm=u.match(/^\/api\/hrd\/credentials\/(\d+)\/issued$/);if(hm){const e=D.users.find(z=>z.id==hm[1]);if(e){e.tmp=null;aud(M.n,'HRD',`${e.n}: login-parol xodimga topshirildi`);save()}return R(200,{ok:true})}
 if(u=='/api/hrd/_demo/add'){D.hrd.unshift({id:'h'+(++D.seq),n:b.n,pos:b.pos,b:b.b,start:b.start,st:'ishlaydi'});save();return R(200,{ok:true})}
 hm=u.match(/^\/api\/hrd\/_demo\/(fire|del)\/(.+)$/);if(hm){if(hm[1]=='del')D.hrd=D.hrd.filter(h=>h.id!=hm[2]);else{const h=D.hrd.find(h=>h.id==hm[2]);if(h)h.st="bo'shatilgan"}save();return R(200,{ok:true})}
 if(u=='/api/bootstrap')return R(200,{me:{...out(M,true),roleName:ROLES[M.role]},emp:vis(M).map(x=>out(x,staff)),staff:staff?D.users.filter(x=>!x.learner).map(x=>out(x,true)):[],shifts:D.shifts,audit:staff||M.role=='fr'?D.audit:[],progress:M.progress||{},positions:POS,roles:ROLES});
 if(u=='/api/progress'){const op=M.progress||{};M.progress=b.progress||{};['disc','ack','cr'].forEach(k=>{if(!M.progress[k]&&op[k])M.progress[k]=op[k]});save();return R(200,{ok:true})}
 if(u=='/api/employees'&&m=='POST'){if(!staff)return R(403,{detail:"Ruxsat yo'q"});const base=(b.n||'').trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g,'')||'xodim';let lg=base,k=1;while(D.users.some(z=>z.login==lg))lg=base+(++k);const p=pw();
  const e={id:++D.seq,login:lg,pw:p,n:b.n.trim(),role:b.role||'xodim',pos:b.pos,b:b.b,sh:b.sh||null,start:b.start||iso(new Date()),mentor:b.mentor!=null?b.mentor:(DM[b.pos]||''),active:true,learner:!STAFF.includes(b.role||'xodim'),done:[],sc:{},hist:[],progress:{}};
  D.users.unshift(e);aud(M.n,'Xodimlar',`${e.n} qo'shildi: ${e.pos}, ${e.b}`);save();return R(200,{emp:out(e,true),login:lg,password:p})}
 let mm=u.match(/^\/api\/employees\/(\d+)\/reset-password$/);if(mm){const e=D.users.find(z=>z.id==mm[1]);e.pw=pw();aud(M.n,'Xodimlar',`${e.n}: parol yangilandi`);save();return R(200,{login:e.login,password:e.pw})}
 mm=u.match(/^\/api\/employees\/(\d+)$/);if(mm){const e=D.users.find(z=>z.id==mm[1]);if(!e)return R(404,{detail:'Xodim topilmadi'});
  for(const k of Object.keys(b)){if(k=='done')e.done=[...new Set(b.done.map(Number))].filter(x=>[1,3,7,14,30].includes(x)).sort((a,c)=>a-c);else e[k]=b[k]}
  if('role' in b)e.learner=!STAFF.includes(e.role);save();return R(200,{emp:out(e,staff)})}
 if(u=='/api/me/password'){if(b.old!=M.pw)return R(422,{detail:"Eski parol noto'g'ri"});M.pw=b.new;save();return R(200,{ok:true})}
 if(u=='/api/shifts'&&m=='POST'){const s={id:++D.seq,n:b.n,s:b.s,e:b.e,off:b.off||'',b:b.b};D.shifts.push(s);aud(M.n,'Smenalar',`Yangi smena: ${b.b} ${b.n}`);save();return R(200,{id:s.id})}
 mm=u.match(/^\/api\/shifts\/(\d+)$/);if(mm){const s=D.shifts.find(z=>z.id==mm[1]);Object.assign(s,{n:b.n,s:b.s,e:b.e,off:b.off,b:b.b});save();return R(200,{ok:true})}
 if(u=='/api/audit'){aud(`${M.n} (${ROLES[M.role]})`,b.module,b.text);save();return R(200,{ok:true})}
 if(u=='/api/media'&&m=='GET')return R(200,window.__DM||{});
 mm=u.match(/^\/api\/media\/(.+)$/);if(mm){window.__DM=window.__DM||{};if(m=='DELETE'){delete window.__DM[mm[1]];return R(200,{ok:true})}
  const f=o.body&&o.body.get?o.body.get('file'):null;if(!f)return R(422,{detail:'Fayl yo‘q'});const url=URL.createObjectURL(f);window.__DM[mm[1]]={url,type:f.type,name:f.name};return R(200,{ok:true,url,type:f.type})}
 return R(404,{detail:'Topilmadi'});
};
window.__acadDemo=true;
document.addEventListener('DOMContentLoaded',()=>{const s=document.getElementById('ls');if(s)s.innerHTML='Demo: HR — <b>zarina</b> / <b>demo123</b> · Xodim — <b>dilnoza</b> / <b>demo123</b>';});
})();
