
// Club catalogue: initial worldwide-oriented index. Financial values are gameplay estimates, not audited accounts.
const clubCatalog = [
 {league:"إنجلترا - الدوري الممتاز",country:"إنجلترا",clubs:[
  ["أرسنال",95],["مانشستر سيتي",120],["ليفربول",110],["مانشستر يونايتد",85],["تشيلسي",90],["توتنهام هوتسبير",75],["نيوكاسل يونايتد",70],["أستون فيلا",55]]},
 {league:"إنجلترا - الدرجة الثانية",country:"إنجلترا",clubs:[["ليدز يونايتد",35],["ليستر سيتي",30],["ساوثهامبتون",25],["إيبسويتش تاون",25]]},
 {league:"إسبانيا - الدرجة الأولى",country:"إسبانيا",clubs:[["ريال مدريد",130],["برشلونة",100],["أتلتيكو مدريد",75],["أتلتيك بيلباو",35],["ريال سوسيداد",32],["إشبيلية",28],["فالنسيا",25]]},
 {league:"إسبانيا - الدرجة الثانية",country:"إسبانيا",clubs:[["ديبورتيفو لاكورونيا",12],["غرناطة",15],["ريال سرقسطة",14]]},
 {league:"إيطاليا - الدرجة الأولى",country:"إيطاليا",clubs:[["إنتر ميلان",85],["إيه سي ميلان",75],["يوفنتوس",80],["نابولي",70],["روما",55],["لاتسيو",42],["أتالانتا",48]]},
 {league:"إيطاليا - الدرجة الثانية",country:"إيطاليا",clubs:[["سامبدوريا",18],["باليرمو",20],["ساسولو",22]]},
 {league:"ألمانيا - الدرجة الأولى",country:"ألمانيا",clubs:[["بايرن ميونخ",100],["بوروسيا دورتموند",75],["باير ليفركوزن",65],["لايبزيغ",60],["شتوتغارت",45],["آينتراخت فرانكفورت",42]]},
 {league:"ألمانيا - الدرجة الثانية",country:"ألمانيا",clubs:[["هامبورغ",25],["شالكه 04",22],["هيرتا برلين",20]]},
 {league:"فرنسا - الدرجة الأولى",country:"فرنسا",clubs:[["باريس سان جيرمان",110],["مارسيليا",55],["موناكو",50],["ليون",45],["ليل",38],["نيس",32]]},
 {league:"السعودية - دوري روشن",country:"السعودية",clubs:[["الهلال",90],["النصر",85],["الاتحاد",80],["الأهلي",75],["الشباب",35],["القادسية",45],["الاتفاق",30]]},
 {league:"مصر - الدوري الممتاز",country:"مصر",clubs:[["الأهلي",18],["الزمالك",12],["بيراميدز",15],["المصري",5],["سيراميكا كليوباترا",4],["الاتحاد السكندري",3]]},
 {league:"البرتغال - الدرجة الأولى",country:"البرتغال",clubs:[["بنفيكا",65],["بورتو",60],["سبورتينغ لشبونة",58],["براغا",28]]},
 {league:"هولندا - الدرجة الأولى",country:"هولندا",clubs:[["أياكس",45],["آيندهوفن",48],["فينورد",42],["ألكمار",25]]},
 {league:"تركيا - الدرجة الأولى",country:"تركيا",clubs:[["غلطة سراي",55],["فنربخشة",52],["بشكتاش",40],["طرابزون سبور",28]]},
 {league:"اسكتلندا - الدرجة الأولى",country:"اسكتلندا",clubs:[["سيلتيك",38],["رينجرز",35]]},
 {league:"الولايات المتحدة - MLS",country:"الولايات المتحدة",clubs:[["إنتر ميامي",55],["لوس أنجلوس إف سي",42],["لوس أنجلوس غالاكسي",38],["سياتل ساوندرز",30]]},
 {league:"البرازيل - الدرجة الأولى",country:"البرازيل",clubs:[["فلامنغو",55],["بالميراس",52],["كورينثيانز",35],["ساو باولو",32],["سانتوس",28]]},
 {league:"الأرجنتين - الدرجة الأولى",country:"الأرجنتين",clubs:[["بوكا جونيورز",32],["ريفر بليت",38],["راسينغ كلوب",22],["إنديبندينتي",18]]},
 {league:"اليابان - J1",country:"اليابان",clubs:[["أوراوا ريد دايموندز",18],["يوكوهاما مارينوس",17],["في셀 كوبي",20]]},
 {league:"المغرب - البطولة الاحترافية",country:"المغرب",clubs:[["الوداد الرياضي",8],["الرجاء الرياضي",8],["الجيش الملكي",7]]},
 {league:"قطر - دوري نجوم قطر",country:"قطر",clubs:[["السد",25],["الدحيل",24],["الريان",18]]},
 {league:"الإمارات - دوري المحترفين",country:"الإمارات",clubs:[["العين",22],["شباب الأهلي",20],["الوصل",15],["الجزيرة",14]]}
];
const allClubs = clubCatalog.flatMap((l,li)=>l.clubs.map((c,ci)=>({id:`${li}-${ci}`,name:c[0],league:l.league,country:l.country,budget:c[1],currency:"€M",tier:/الدرجة الثانية/.test(l.league)?2:1})));

const initialPlayers = [
 {name:"عمر",position:"مهاجم",rating:91,value:7.2,age:24,club:"نادي العاصمة"},
 {name:"كريم",position:"جناح",rating:84,value:4.8,age:22,club:"نادي العاصمة"},
 {name:"آدم",position:"جناح",rating:82,value:3.9,age:21,club:"نادي العاصمة"},
 {name:"يوسف",position:"وسط",rating:85,value:5.2,age:25,club:"نادي العاصمة"},
 {name:"مالك",position:"وسط",rating:80,value:2.8,age:23,club:"نادي العاصمة"},
 {name:"زياد",position:"وسط",rating:83,value:3.5,age:22,club:"نادي العاصمة"},
 {name:"حسن",position:"دفاع",rating:79,value:2.4,age:24,club:"نادي العاصمة"},
 {name:"رامي",position:"دفاع",rating:81,value:3.1,age:26,club:"نادي العاصمة"},
 {name:"فارس",position:"دفاع",rating:82,value:3.3,age:23,club:"نادي العاصمة"},
 {name:"سيف",position:"دفاع",rating:78,value:2.1,age:21,club:"نادي العاصمة"},
 {name:"مروان",position:"حارس",rating:86,value:4.1,age:27,club:"نادي العاصمة"}
];
const marketPlayers = [
 {name:"ليوناردو سيلفا",position:"مهاجم",rating:87,value:8.5,age:25,club:"أتلتيكو مدريد"},
 {name:"إلياس مراد",position:"وسط",rating:83,value:5.2,age:21,club:"مارسيليا"},
 {name:"دانيال كروز",position:"دفاع",rating:85,value:6.1,age:27,club:"إشبيلية"},
 {name:"ريان منصور",position:"جناح",rating:80,value:3.4,age:19,club:"أياكس"},
 {name:"ماتيو روسي",position:"حارس",rating:82,value:4.0,age:24,club:"لاتسيو"},
 {name:"آدم ناصر",position:"مهاجم",rating:78,value:2.7,age:20,club:"ليل"},
 {name:"جوليان فيغا",position:"وسط",rating:88,value:10.2,age:26,club:"بنفيكا"},
 {name:"سامر خليل",position:"دفاع",rating:76,value:1.8,age:19,club:"سبورتينغ"}
];
const talents = [
 {name:"بدر الشامي",position:"وسط هجومي",rating:64,potential:86,age:17},
 {name:"أنس فؤاد",position:"جناح أيمن",rating:61,potential:83,age:16},
 {name:"حمزة عادل",position:"مدافع",rating:63,potential:85,age:18}
];
const fixtures = [
 {round:"الجولة 10",home:"نادي العاصمة",away:"النجوم",score:"2 - 0",status:"انتهت"},
 {round:"الجولة 11",home:"المدينة FC",away:"نادي العاصمة",score:"1 - 1",status:"انتهت"},
 {round:"الجولة 12",home:"نادي العاصمة",away:"رويال FC",score:"غدًا",status:"قادمة"},
 {round:"الجولة 13",home:"الاتحاد",away:"نادي العاصمة",score:"22 ديسمبر",status:"قادمة"},
 {round:"الجولة 14",home:"نادي العاصمة",away:"الصقور",score:"27 ديسمبر",status:"قادمة"}
];
let selectedClub = null;
let budget = 12.5;
let squad = [...initialPlayers];
let bought = [];
let playerCareerStarted = false;
let playerRating = 62, playerGoals = 0, playerApps = 0;
const $ = s => document.querySelector(s);
const money = n => `€${n.toFixed(1)}M`;
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2300)}
function save(){localStorage.setItem("uf-save",JSON.stringify({budget,squad,bought,playerCareerStarted,playerRating,playerGoals,playerApps,selectedClub}))}
function load(){try{const d=JSON.parse(localStorage.getItem("uf-save"));if(d){budget=d.budget;squad=d.squad||squad;selectedClub=d.selectedClub||null;bought=d.bought||[];playerCareerStarted=!!d.playerCareerStarted;playerRating=d.playerRating||62;playerGoals=d.playerGoals||0;playerApps=d.playerApps||0}}catch(e){}}
function updateStats(){$("#moneyStat").textContent=money(budget);$("#transferBudget").textContent=money(budget);$("#valueStat").textContent=money(squad.reduce((a,p)=>a+p.value,0));$("#playerRating").textContent=playerRating;$("#playerGoals").textContent=playerGoals;$("#playerApps").textContent=playerApps}
function renderRoster(){$("#rosterList").innerHTML=squad.map(p=>`<div class="roster-row"><div class="rating">${p.rating}</div><div><b>${p.name}</b><small>${p.position} • ${p.age} سنة</small></div><strong>${money(p.value)}</strong></div>`).join("")}
function renderMarket(){const q=$("#playerSearch").value.trim().toLowerCase(),pos=$("#positionFilter").value;const list=marketPlayers.filter(p=>(p.name.toLowerCase().includes(q)||p.position.includes(q)||p.club.toLowerCase().includes(q))&&(pos==="all"||p.position===pos));$("#marketGrid").innerHTML=list.map(p=>`<article class="market-card"><div class="market-top"><div class="player-avatar-small">♟</div><span class="player-rating">${p.rating}</span></div><h3>${p.name}</h3><p>${p.position} • ${p.age} سنة • ${p.club}</p><div class="market-details"><span>القيمة السوقية</span><b>${money(p.value)}</b></div><button class="buy-btn" data-buy="${p.name}" ${budget<p.value||squad.some(s=>s.name===p.name)?"disabled":""}>${squad.some(s=>s.name===p.name)?"تم ضمه":budget<p.value?"الميزانية غير كافية":"تقديم عرض شراء"}</button></article>`).join("")||'<div class="panel">لا توجد نتائج مطابقة لبحثك.</div>'}
function renderAcademy(){$("#academyList").innerHTML=talents.map((p,i)=>`<article class="talent-card"><b>${p.name}</b><small>${p.position} • ${p.age} سنة</small><div class="talent-meta"><span>التقييم ${p.rating}</span><span>الإمكانات ${p.potential}</span></div><button class="buy-btn promote-btn" data-talent="${i}" style="margin-top:13px">تصعيد للفريق الأول</button></article>`).join("")}
function renderFixtures(){$("#fixtureList").innerHTML=fixtures.map(f=>`<div class="fixture"><div><small>${f.round}</small><div class="versus"><span>${f.home}</span><b>×</b><span>${f.away}</span></div></div><div class="score">${f.score}</div><small>${f.status}</small></div>`).join("")}
function renderClubCatalog(){
 const leagueSelect=$("#leagueFilter"), search=$("#clubSearch");
 if(leagueSelect.options.length===1) clubCatalog.forEach(l=>{const o=document.createElement("option");o.value=l.league;o.textContent=l.league;leagueSelect.appendChild(o)});
 const q=search.value.trim().toLocaleLowerCase("ar"), league=leagueSelect.value;
 const rows=allClubs.filter(c=>(league==="all"||c.league===league)&&(!q||`${c.name} ${c.country} ${c.league}`.toLocaleLowerCase("ar").includes(q)));
 $("#clubGrid").innerHTML=rows.map(c=>`<article class="club-card"><div class="club-card-top"><div class="club-crest">${c.name.slice(0,1)}</div><span class="tier-tag">${c.tier===2?"درجة ثانية":"درجة أولى"}</span></div><h3>${c.name}</h3><p>${c.league}</p><div class="club-budget"><span>ميزانية بداية تقديرية</span><b>€${c.budget}M</b></div><button class="buy-btn" data-select-club="${c.id}">${selectedClub&&selectedClub.id===c.id?"النادي الحالي":"اختيار هذا النادي"}</button></article>`).join("")||'<div class="panel">لا توجد أندية مطابقة.</div>';
}
function chooseClub(id){const c=allClubs.find(x=>x.id===id);if(!c)return;selectedClub=c;budget=c.budget;$("#clubNameSide").textContent=c.name;save();updateStats();renderClubCatalog();toast(`تم اختيار ${c.name}. بيانات التشكيلة الحقيقية ستُحمّل عند إضافة ملف الموسم الموثق.`)}
function go(page){document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));$("#page-"+page).classList.add("active");document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));const titles={home:"الرئيسية",clubs:"اختيار النادي",squad:"الفريق والتشكيلة",transfers:"سوق الانتقالات",academy:"الأكاديمية",fixtures:"المباريات",career:"المسيرة"};$("#pageTitle").textContent=titles[page];window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
$("#leagueFilter").addEventListener("change",renderClubCatalog);$("#clubSearch").addEventListener("input",renderClubCatalog);$("#clubGrid").addEventListener("click",e=>{const b=e.target.closest("[data-select-club]");if(b)chooseClub(b.dataset.selectClub)});
$("#playerSearch").addEventListener("input",renderMarket);$("#positionFilter").addEventListener("change",renderMarket);
$("#marketGrid").addEventListener("click",e=>{const btn=e.target.closest("[data-buy]");if(!btn)return;const p=marketPlayers.find(x=>x.name===btn.dataset.buy);if(!p||budget<p.value||squad.some(x=>x.name===p.name))return;budget=+(budget-p.value).toFixed(1);squad.push({...p});bought.push(p.name);save();renderMarket();renderRoster();updateStats();toast(`تم التعاقد مع ${p.name} بنجاح`)});
$("#academyList").addEventListener("click",e=>{const b=e.target.closest("[data-talent]");if(!b)return;const i=+b.dataset.talent,p=talents[i];if(squad.some(x=>x.name===p.name)){toast("هذا اللاعب موجود بالفعل");return}squad.push({name:p.name,position:p.position,rating:p.rating,value:0.4,age:p.age});talents.splice(i,1);renderAcademy();renderRoster();updateStats();save();toast("تم تصعيد الموهبة إلى الفريق الأول")});
$("#scoutBtn").addEventListener("click",()=>{const names=["فارس نجيب","كريم جابر","رامي أشرف","سليم عادل"];const name=names[Math.floor(Math.random()*names.length)];const p={name,position:["وسط","مهاجم","دفاع"][Math.floor(Math.random()*3)],rating:60+Math.floor(Math.random()*7),potential:82+Math.floor(Math.random()*10),age:16+Math.floor(Math.random()*3)};talents.push(p);renderAcademy();toast(`عاد الكشاف بتقرير عن ${name}`)});
$("#resetSquad").addEventListener("click",()=>{if(!confirm("هل تريد إعادة التشكيلة إلى الفريق الأساسي؟"))return;squad=[...initialPlayers];budget=12.5;bought=[];save();renderRoster();renderMarket();updateStats();toast("تمت إعادة ضبط الفريق")});
document.querySelectorAll(".career-tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".career-tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");$("#coachCareer").classList.toggle("hidden",b.dataset.career!=="coach");$("#playerCareer").classList.toggle("hidden",b.dataset.career!=="player")}));
document.querySelectorAll(".answer").forEach((b,i)=>b.addEventListener("click",()=>{$("#pressFeedback").textContent=["الإعلام أشاد بثقتك وطموحك.","الصحافة اعتبرت تصريحك متزنًا.","المحللون ينتظرون رؤية أفكارك في الملعب."][i];toast("تم تسجيل إجابتك في المؤتمر الصحفي")}));
$("#startPlayer").addEventListener("click",()=>{if(!playerCareerStarted){playerCareerStarted=true;save()}playerApps++;playerGoals+=Math.random()<.6?1:0;playerRating=Math.min(99,playerRating+(Math.random()<.65?1:0));updateStats();save();toast("تم تسجيل مشاركة جديدة في مسيرتك")});
load();if(selectedClub)$("#clubNameSide").textContent=selectedClub.name;renderClubCatalog();renderRoster();renderMarket();renderAcademy();renderFixtures();updateStats();


// Request landscape orientation where the browser and installed display mode allow it.
const landscapeButton = document.getElementById("landscapeBtn");
if (landscapeButton) {
  landscapeButton.addEventListener("click", async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      if (screen.orientation && screen.orientation.lock) {
        await screen.orientation.lock("landscape");
        toast("تم تفعيل الوضع الأفقي");
      } else {
        toast("أدر هاتفك أفقيًا لإكمال اللعب");
      }
    } catch (err) {
      toast("أدر هاتفك أفقيًا؛ المتصفح لا يسمح بقفل الاتجاه هنا");
    }
  });
}
