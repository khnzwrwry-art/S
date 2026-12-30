function svg(p,s){s=s||20;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function yt(q){return 'https://www.youtube.com/results?search_query='+encodeURIComponent(q);}

/* ---------- flow diagrams ---------- */
function flowSvg(id){
 var f=FLOWS[id]; if(!f) return '';
 var cat=DATA.find(function(x){return x.id===id;})||{name:''};
 return '<div class="chapter-image" style="margin-top:4px"><img src="public/images/'+esc(id)+'/how-it-works.jpg" alt="'+esc('How '+cat.name+' works: '+f.nodes.map(function(n,i){return (i+1)+'. '+n;}).join(', '))+'" loading="lazy"></div>'+
  '<p class="cap">'+esc(f.note)+'</p>';
}

function phoneFrame(inner,label){
 return '<svg viewBox="0 0 160 300" width="100%" style="max-width:148px" role="img" aria-label="'+esc(label||'Phone screen illustration')+'" xmlns="http://www.w3.org/2000/svg">'+
 '<rect x="6" y="6" width="148" height="288" rx="20" fill="var(--surface-2)" stroke="var(--border)" stroke-width="2"/>'+
 '<rect x="14" y="16" width="132" height="268" rx="14" fill="var(--surface)" stroke="var(--border)"/>'+
 '<rect x="62" y="20" width="36" height="5" rx="2.5" fill="var(--border)"/>'+inner+'</svg>'+
 (label?'<div class="cap" style="text-align:center">'+esc(label)+'</div>':'');
}
const VISUALS=[
{t:'1. Hook text in the first second',d:'The most important words sit in the upper third, large and readable in two seconds. Not at the bottom — platform UI covers that area.',
 svg:phoneFrame('<rect x="22" y="60" width="116" height="40" rx="8" fill="#FF6B4A" opacity=".9"/><rect x="32" y="72" width="80" height="6" rx="3" fill="#14171C" opacity=".75"/><rect x="32" y="84" width="54" height="6" rx="3" fill="#14171C" opacity=".75"/><circle cx="80" cy="170" r="26" fill="var(--surface-2)"/><rect x="24" y="250" width="70" height="5" rx="2.5" fill="var(--border)"/><rect x="24" y="262" width="46" height="5" rx="2.5" fill="var(--border)"/><rect x="118" y="160" width="20" height="90" rx="6" fill="var(--surface-2)"/>','Upper third = hook zone')},
{t:'2. Cut every 2–3 seconds',d:'On the timeline, each block is one short clip. A good short video is many short clips, not one long take. The lower bar is your music, kept quiet.',
 svg:'<svg viewBox="0 0 320 110" width="100%" role="img" aria-label="Timeline showing six short clips and a quiet music track" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="20" width="320" height="34" rx="6" fill="var(--surface-2)"/>'+[0,1,2,3,4,5].map(function(i){return '<rect x="'+(4+i*52)+'" y="24" width="46" height="26" rx="4" fill="#2FB6A6" opacity="'+(0.55+i*0.06)+'"/>';}).join('')+'<rect x="0" y="62" width="320" height="18" rx="5" fill="var(--surface-2)"/><rect x="4" y="65" width="312" height="12" rx="4" fill="#9B8AFB" opacity=".45"/><text x="4" y="14" font-size="10" fill="var(--text-muted)" font-family="Inter">video</text><text x="4" y="95" font-size="10" fill="var(--text-muted)" font-family="Inter">music — 20% volume</text></svg>'},
{t:'3. Captions in the lower middle',d:'Two lines maximum, heavy font, dark plate behind the text. Without captions most viewers understand nothing, because they scroll muted.',
 svg:phoneFrame('<circle cx="80" cy="120" r="30" fill="var(--surface-2)"/><rect x="26" y="196" width="108" height="16" rx="5" fill="#14171C" opacity=".82"/><rect x="34" y="201" width="92" height="6" rx="3" fill="#F1F1EE"/><rect x="42" y="216" width="76" height="16" rx="5" fill="#14171C" opacity=".82"/><rect x="50" y="221" width="60" height="6" rx="3" fill="#F1F1EE"/>','Safe caption area')},
{t:'4. Full-screen 9:16',d:'Left is right, right is wrong. A square video with black bars reads instantly as reposted from another platform and gets less reach.',
 svg:'<svg viewBox="0 0 320 180" width="100%" role="img" aria-label="Correct vertical format versus a square video with black bars" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="10" width="92" height="160" rx="10" fill="#2FB6A6" opacity=".25" stroke="#2FB6A6" stroke-width="2"/><text x="60" y="95" font-size="12" fill="var(--text)" text-anchor="middle" font-family="Inter">9:16 correct</text><rect x="200" y="10" width="92" height="160" rx="10" fill="var(--surface-2)" stroke="var(--border)" stroke-width="2"/><rect x="200" y="56" width="92" height="68" fill="#EF6FA0" opacity=".3"/><text x="246" y="95" font-size="12" fill="var(--text)" text-anchor="middle" font-family="Inter">bars wrong</text></svg>'},
{t:'5. One call to action at the end',d:'A simple final frame with a single request: comment, save or click. Three requests produce zero actions.',
 svg:phoneFrame('<rect x="30" y="120" width="100" height="30" rx="8" fill="#6C7BD1" opacity=".9"/><rect x="44" y="131" width="72" height="8" rx="4" fill="#14171C" opacity=".7"/><rect x="46" y="164" width="68" height="6" rx="3" fill="var(--border)"/>','One request, centred')},
{t:'6. Export and upload',d:'Export at 1080p at the original frame rate, and upload from inside the platform app. Uploading through the share sheet compresses quality.',
 svg:'<svg viewBox="0 0 320 120" width="100%" role="img" aria-label="Export at 1080p, upload through the app rather than the share sheet" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="30" width="86" height="56" rx="10" fill="var(--surface-2)" stroke="var(--border)"/><text x="53" y="63" font-size="11" fill="var(--text)" text-anchor="middle" font-family="Inter">1080p</text><path d="M104 58h38" stroke="var(--text-muted)" stroke-width="2"/><path d="M136 52l8 6-8 6" fill="none" stroke="var(--text-muted)" stroke-width="2"/><rect x="150" y="30" width="72" height="56" rx="10" fill="#A8C94A" opacity=".3" stroke="#A8C94A"/><text x="186" y="63" font-size="11" fill="var(--text)" text-anchor="middle" font-family="Inter">app</text><rect x="232" y="30" width="78" height="56" rx="10" fill="var(--surface-2)" stroke="var(--border)"/><text x="271" y="63" font-size="11" fill="var(--text-muted)" text-anchor="middle" font-family="Inter">share sheet</text></svg>'}];

/* ---------- ad template previews ---------- */
function tplMock(kind){
 var cap='<rect x="18" y="188" width="124" height="15" rx="4" fill="#14171C" opacity=".82"/><rect x="26" y="192.5" width="90" height="6" rx="3" fill="#F1F1EE"/>';
 var cta='<rect x="34" y="228" width="92" height="26" rx="8" fill="#6C7BD1" opacity=".9"/><rect x="46" y="237" width="68" height="8" rx="4" fill="#14171C" opacity=".7"/>';
 var frame='<rect x="6" y="6" width="148" height="256" rx="18" fill="var(--surface-2)" stroke="var(--border)" stroke-width="2"/><rect x="14" y="14" width="132" height="240" rx="12" fill="var(--surface)" stroke="var(--border)"/>';
 var body='';
 if(kind==='before-after'){
  body='<rect x="14" y="14" width="66" height="240" fill="#EF6FA0" opacity=".18"/><rect x="80" y="14" width="66" height="240" fill="#2FB6A6" opacity=".22"/><line x1="80" y1="14" x2="80" y2="254" stroke="var(--border)" stroke-width="2"/><rect x="24" y="24" width="42" height="14" rx="4" fill="#14171C" opacity=".7"/><rect x="90" y="24" width="42" height="14" rx="4" fill="#14171C" opacity=".7"/>'+cap;
 } else if(kind==='pov'){
  body='<rect x="22" y="30" width="116" height="24" rx="6" fill="#FF6B4A" opacity=".9"/><rect x="30" y="38" width="70" height="8" rx="4" fill="#14171C" opacity=".75"/><circle cx="80" cy="140" r="34" fill="var(--surface-2)"/>'+cap;
 } else if(kind==='mistakes'){
  body='<rect x="24" y="34" width="112" height="10" rx="5" fill="#F4B740" opacity=".9"/>'+
  ['1','2','3'].map(function(n,i){return '<circle cx="34" cy="'+(66+i*30)+'" r="9" fill="#F4B740" opacity=".8"/><text x="34" y="'+(70+i*30)+'" font-size="10" font-weight="700" fill="#14171C" text-anchor="middle" font-family=\'Inter\'>'+n+'</text><rect x="50" y="'+(60+i*30)+'" width="80" height="10" rx="4" fill="var(--surface-2)"/>';}).join('');
 } else if(kind==='day-in-life'){
  body=['7:30','14:00','21:00'].map(function(t,i){return '<rect x="20" y="'+(30+i*40)+'" width="34" height="14" rx="4" fill="#A8C94A" opacity=".85"/><text x="37" y="'+(40+i*40)+'" font-size="8.5" fill="#14171C" text-anchor="middle" font-family=\'Inter\'>'+t+'</text><rect x="60" y="'+(30+i*40)+'" width="76" height="30" rx="6" fill="var(--surface-2)"/>';}).join('')+cap;
 } else if(kind==='demo'){
  body='<circle cx="80" cy="90" r="46" fill="#4F9DDE" opacity=".2"/><circle cx="80" cy="90" r="26" fill="#4F9DDE" opacity=".55"/>'+cap+cta;
 } else if(kind==='journey'){
  body='<rect x="24" y="28" width="112" height="20" rx="10" fill="#9B8AFB" opacity=".85"/><text x="80" y="42" font-size="10" font-weight="700" fill="#14171C" text-anchor="middle" font-family=\'Inter\'>DAY 7 / 30</text>'+
  '<rect x="24" y="64" width="112" height="8" rx="4" fill="var(--surface-2)"/><rect x="24" y="64" width="30" height="8" rx="4" fill="#9B8AFB"/>'+cap;
 } else if(kind==='reply'){
  body='<rect x="24" y="30" width="112" height="46" rx="10" fill="var(--surface-2)" stroke="var(--border)"/><rect x="34" y="40" width="70" height="7" rx="3.5" fill="var(--text-muted)" opacity=".5"/><rect x="34" y="54" width="90" height="7" rx="3.5" fill="var(--text-muted)" opacity=".5"/><path d="M40 76l8 10 8-10" fill="none" stroke="var(--border)" stroke-width="2"/>'+cap;
 } else if(kind==='compare'){
  body='<rect x="14" y="14" width="66" height="240" fill="#F4B740" opacity=".14"/><rect x="80" y="14" width="66" height="240" fill="#5B69C4" opacity=".18"/><text x="47" y="40" font-size="11" font-weight="700" fill="#14171C" text-anchor="middle" font-family=\'Inter\'>A</text><text x="113" y="40" font-size="11" font-weight="700" fill="#14171C" text-anchor="middle" font-family=\'Inter\'>B</text>'+
  [0,1,2].map(function(i){return '<rect x="24" y="'+(64+i*26)+'" width="46" height="8" rx="4" fill="var(--surface)" opacity=".9"/><rect x="90" y="'+(64+i*26)+'" width="46" height="8" rx="4" fill="var(--surface)" opacity=".9"/>';}).join('');
 }
 return '<svg viewBox="0 0 160 262" width="100%" style="max-width:132px" role="img" aria-label="Rough on-screen layout for this ad format" xmlns="http://www.w3.org/2000/svg">'+frame+body+'</svg>';
}

/* ---------- state ---------- */
let progress=(function(){try{return JSON.parse(localStorage.getItem('sg_progress')||'{}');}catch(e){return {};}})();
function saveProgress(){
 try{localStorage.setItem('sg_progress',JSON.stringify(progress));}catch(e){}
 if(firestoreModule){firestoreModule.saveProgress(progress).catch(function(){});}
}
function doneCount(id){return (progress[id]||[]).length;}
let activeCat=null,activeTab='intro',selectedType=CONTENT_TYPES[0].id,chatHistory=[],quizAnswers={},chatAttachedImage=null;
let lastActivity=null,streakCount=0,homeSearch='',homeCategoryFilter='all',openChapterIdx={},dailyReminderPref=false;
const CATEGORY_LABELS={online:'Online',services:'Services',creative:'Creative',food:'Food'};

const VIEWS=['home','category','content','assistant','templates','editing','glossary','quiz','feed','leaderboard','legal','terms','aup','access','privacy','cookies','refunds','ages','visual','help','profile','deleteAccount','paywall'];
// Views reachable without being signed in and agreed — the legal/policy pages only,
// so they can be read before signing up. Every other view requires appUnlocked.
const PUBLIC_VIEWS=['terms','aup','privacy','cookies','refunds','access'];
// Direct links to the public policy pages, e.g. https://startlet.app/#acceptable-use
const HASH_VIEWS={'terms':'terms','acceptable-use':'aup','privacy':'privacy','cookies':'cookies','refunds':'refunds','accessibility':'access'};
function hashView(){var h=(location.hash||'').replace(/^#\/?/,'').toLowerCase();return HASH_VIEWS.hasOwnProperty(h)?HASH_VIEWS[h]:null;}
let pendingHashView=hashView();
let appUnlocked=false;
// Hard paywall: signed-in users without an active plan (trial or paid) can only reach these views.
const PAYWALL_OK=PUBLIC_VIEWS.concat(['paywall','profile','deleteAccount']);
let hasPro=false, subKnown=false, currentSub=null, subWatchStop=null, paywallPlan='yearly';
let checkoutReturn=/[?&]checkout=success/.test(location.search);
if(checkoutReturn){try{history.replaceState(null,'',location.pathname+location.hash);}catch(e){}}
function showView(n){
 if(!appUnlocked&&PUBLIC_VIEWS.indexOf(n)===-1){exitToGate();return false;}
 if(appUnlocked&&!hasPro&&PAYWALL_OK.indexOf(n)===-1){
  if(n!=='paywall'){renderPaywall();n='paywall';}
 }
 VIEWS.forEach(function(v){document.getElementById('view-'+v).hidden=(v!==n);});
 document.getElementById('backBtn').hidden=(n==='home'||n==='paywall');
 updateBottomNavActive(n);
 window.scrollTo(0,0);
 return true;
}
function go(n){if(showView(n)&&n==='home')renderHome();}
function exitToGate(){
 appUnlocked=false;stopSubWatch();
 document.getElementById('bottomNav').hidden=true;
 document.getElementById('profileCircle').hidden=true;
 document.getElementById('app').hidden=true;
 renderGate();
 document.getElementById('gate').hidden=false;
}

/* ---------- bottom nav (redesign stage 1) ---------- */
const BOTTOM_NAV=[
 {id:'businesses',label:'Businesses',icon:I.box,views:['home','category','quiz','ages'],go:function(){go('home');}},
 {id:'help',label:'Help',icon:I.help,views:['help','assistant','templates','content','editing','glossary','legal','terms','aup','access','privacy','cookies','refunds','visual'],go:function(){renderHelp();showView('help');}},
 {id:'feed',label:'Feed',icon:I.chat,views:['feed'],go:function(){renderFeed();showView('feed');}},
 {id:'leaderboard',label:'Leaderboard',icon:I.mega,views:['leaderboard'],go:function(){renderLeaderboard();showView('leaderboard');}},
 {id:'profile',label:'Profile',icon:I.access,views:['profile'],go:function(){renderProfile();showView('profile');}}
];
function renderBottomNav(){
 var nav=document.getElementById('bottomNav');
 nav.innerHTML=BOTTOM_NAV.map(function(t){
  return '<button class="bottom-nav-item" data-nav="'+t.id+'"><span class="nav-icon">'+svg(t.icon,20)+'</span><span>'+t.label+'</span></button>';
 }).join('');
 nav.querySelectorAll('[data-nav]').forEach(function(el){
  el.onclick=function(){var tab=BOTTOM_NAV.find(function(t){return t.id===el.dataset.nav;});if(tab)tab.go();};
 });
}
function updateBottomNavActive(viewName){
 var nav=document.getElementById('bottomNav');if(!nav||!nav.children.length)return;
 var active=BOTTOM_NAV.find(function(t){return t.views.indexOf(viewName)>-1;});
 nav.querySelectorAll('.bottom-nav-item').forEach(function(el){
  var isActive=!!active&&el.dataset.nav===active.id;
  el.classList.toggle('active',isActive);
  if(isActive)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');
 });
}

/* ---------- auth gate (Firebase Authentication) ---------- */
let authModule=null, firestoreModule=null, workerModule=null, legalModule=null, currentUser=null, selectedCountry='';
let accountDeletedMessage=false;

async function loadFirestore(){
 if(!firestoreModule)firestoreModule=await import('./firestore-integration.js');
 return firestoreModule;
}
async function loadWorker(){
 if(!workerModule)workerModule=await import('./worker-client.js');
 return workerModule;
}
async function loadLegal(){
 if(!legalModule)legalModule=await import('./legal-pages.js');
 return legalModule;
}
function consentNotice(key,fallback){
 return (legalModule&&legalModule.CONSENT_TEXT&&legalModule.CONSENT_TEXT[key])||fallback;
}

// Chapter JSON stores image paths relative to public/ (e.g. "images/pod/idea.jpg").
function chapterImageUrl(p){p=String(p||'');return /^(https?:|\/|public\/)/.test(p)?p:'public/'+p;}
/* ---------- deep chapters (per-business, JSON-backed — pilot: dropship only) ---------- */
let chaptersCache={};
async function loadChapters(bizId){
 if(chaptersCache[bizId]!==undefined)return chaptersCache[bizId];
 try{
  var res=await fetch('public/data/'+bizId+'.json');
  if(!res.ok){chaptersCache[bizId]=null;return null;}
  chaptersCache[bizId]=await res.json();
 }catch(e){chaptersCache[bizId]=null;}
 return chaptersCache[bizId];
}
function chapterTotal(chData){return chData.chapters.reduce(function(s,c){return s+c.checklist.length;},0);}
function chapterFlatStart(chData,ci){var off=0;for(var i=0;i<ci;i++){off+=chData.chapters[i].checklist.length;}return off;}
function totalStepsFor(cat){
 var ch=chaptersCache[cat.id];
 return ch?chapterTotal(ch):cat.steps.length;
}
function chaptersDoneCount(bizId){
 var chData=chaptersCache[bizId];if(!chData)return 0;
 var doneArr=progress[bizId]||[],offset=0,count=0;
 chData.chapters.forEach(function(ch){
  var len=ch.checklist.length,allDone=len>0;
  for(var i=0;i<len;i++){if(doneArr.indexOf(offset+i)===-1){allDone=false;break;}}
  if(allDone)count++;
  offset+=len;
 });
 return count;
}
function findChapterForIndex(chData,i){
 if(!chData)return null;
 var offset=0;
 for(var ci=0;ci<chData.chapters.length;ci++){
  var len=chData.chapters[ci].checklist.length;
  if(i<offset+len)return chData.chapters[ci];
  offset+=len;
 }
 return null;
}
function continueChapterInfo(bizId,chData){
 if(!chData)return null;
 var doneArr=progress[bizId]||[],offset=0;
 for(var ci=0;ci<chData.chapters.length;ci++){
  var ch=chData.chapters[ci],doneInCh=0;
  for(var ii=0;ii<ch.checklist.length;ii++){if(doneArr.indexOf(offset+ii)>-1)doneInCh++;}
  if(doneInCh<ch.checklist.length)return {chapter:ch,index:ci};
  offset+=ch.checklist.length;
 }
 return null;
}
function todaysStep(){
 var bizId=(lastActivity&&lastActivity.businessId)||DATA[0].id;
 var cat=DATA.find(function(c){return c.id===bizId;});
 if(!cat)return null;
 var chData=chaptersCache[cat.id];if(!chData)return null;
 var doneArr=progress[cat.id]||[],offset=0;
 for(var ci=0;ci<chData.chapters.length;ci++){
  var ch=chData.chapters[ci];
  for(var ii=0;ii<ch.checklist.length;ii++){
   if(doneArr.indexOf(offset+ii)===-1){
    return {cat:cat,chapter:ch,chapterIndex:ci,itemText:ch.checklist[ii],minutes:ch.estimatedMinutes};
   }
  }
  offset+=ch.checklist.length;
 }
 return null;
}

async function syncRemoteProgress(){
 try{
  var remote=await firestoreModule.loadProgress();
  if(remote&&typeof remote==='object'&&Object.keys(remote).length){
   progress=remote;
   try{localStorage.setItem('sg_progress',JSON.stringify(progress));}catch(e){}
  }
 }catch(e){}
}
async function syncActivity(){
 try{
  var act=await firestoreModule.loadActivity();
  if(act){lastActivity=act.lastActivity||null;streakCount=act.streakCount||0;}
 }catch(e){}
}
async function syncReminderPref(){
 try{dailyReminderPref=await firestoreModule.loadReminderPref();}catch(e){}
}
async function trackActivity(businessId,chapterId,chapterTitle){
 if(!firestoreModule)return;
 try{
  var res=await firestoreModule.recordActivity({businessId:businessId,chapterId:chapterId,chapterTitle:chapterTitle});
  if(res){lastActivity=res.lastActivity;streakCount=res.streakCount;}
 }catch(e){}
}

async function initAuth(){
 document.getElementById('gate').innerHTML='<p class="hint" style="text-align:center;margin-top:40vh">Loading...</p>';
 try{
  authModule=await import('./auth.js');
 }catch(e){
  // Sign-in failed to load (offline, blocker): still show what Startlet is, pricing and policies.
  document.getElementById('gate').innerHTML='<div class="gate-card"><p class="hint">Could not load sign-in. Check your connection and reload the page.</p></div>'+publicLanding();
  bindPublicLanding();
  openPendingHashView();
  return;
 }
 authModule.watchAuthState(async function(user){
  currentUser=user;
  if(!user){appUnlocked=false;gateAgreeChecked=false;stopSubWatch();stopFeedWatch();stopLeaderboardWatch();document.getElementById('bottomNav').hidden=true;document.getElementById('profileCircle').hidden=true;document.getElementById('app').hidden=true;renderGate();document.getElementById('gate').hidden=false;openPendingHashView();return;}
  var rec=null;
  try{
   await loadFirestore();
   rec=await firestoreModule.loadAgreement();
  }catch(e){}
  if(rec){selectedCountry=rec.country||'';await syncRemoteProgress();await syncActivity();await syncReminderPref();enterApp();}
  else{appUnlocked=false;document.getElementById('app').hidden=true;renderGate();document.getElementById('gate').hidden=false;}
  openPendingHashView();
 });
}

let gateAgreeChecked=false;
function countryOptions(){
 return '<option value="">Select your country...</option>'+
  Object.keys(COUNTRY_LEGAL).filter(function(k){return k!=='other';}).map(function(k){
   return '<option value="'+k+'">'+COUNTRY_LEGAL[k].name+'</option>';
  }).join('')+'<option value="other">Other / not listed</option>';
}

// Public, signed-out landing content under the sign-in card: what Startlet is,
// what it costs, and the policy links. Visible without an account so visitors
// (and payment-provider reviewers) can see the product, pricing and policies.
function publicLanding(){
 return '<section class="landing" aria-labelledby="landingTitle">'+
  '<h2 id="landingTitle">What you get</h2>'+
  '<ul class="landing-list">'+
   '<li>10 business paths, including freelancing, content creation, print on demand, social media management and building websites for local businesses</li>'+
   '<li>11 step-by-step chapters per path, with templates and checklists</li>'+
   '<li>An AI business mentor for questions about starting and running your business, and an AI content tool that drafts marketing text such as captions and video scripts. Both are text-only: they can give feedback on a photo of your own product, but they do not generate images or video. Use is covered by our Acceptable Use Policy, and sexually explicit or NSFW content is not allowed.</li>'+
   '<li>A moderated community feed and a sales leaderboard</li>'+
  '</ul>'+
  '<h2>Pricing</h2>'+
  '<div class="plans">'+
   '<div class="plan plan-pro"><h3>Startlet Pro <span class="plan-tag">3-day free trial</span></h3>'+
    '<p class="plan-price">$4.99<span>/month</span></p><p class="muted-sm plan-alt">or $29.99/year (about $2.50 a month)</p>'+
    '<p class="muted-sm">Everything in Startlet: all business paths and chapters, the AI mentor and content tool, the community feed and the leaderboard. <strong>Starts with a 3-day free trial</strong> — cancel before it ends and you pay nothing. Cancel anytime.</p></div>'+
  '</div>'+
  '<p class="muted-xs landing-note">Startlet has no free plan: a subscription is needed to use the app. Prices in US dollars. Payments are processed securely by our payment partner and Merchant of Record, Creem; see the Refund Policy for details. If you are under 18, ask a parent or guardian to pay.</p>'+
  '<nav class="landing-links" aria-label="Policies">'+
   '<button type="button" class="link" data-public="terms">Terms of Use</button>'+
   '<button type="button" class="link" data-public="aup">Acceptable Use Policy</button>'+
   '<button type="button" class="link" data-public="privacy">Privacy Policy</button>'+
   '<button type="button" class="link" data-public="refunds">Refund Policy</button>'+
   '<button type="button" class="link" data-public="cookies">Cookie Policy</button>'+
   '<button type="button" class="link" data-public="access">Accessibility</button>'+
  '</nav>'+
  '<p class="muted-xs landing-contact">Support: <a href="mailto:'+SUPPORT_EMAIL+'">'+SUPPORT_EMAIL+'</a></p>'+
  copyrightNotice()+
 '</section>';
}
// Renders and shows one of the public policy pages (works signed in or out).
function openPublicView(k){
 var renderers={terms:renderTerms,aup:renderAup,privacy:renderPrivacy,refunds:renderRefunds,cookies:renderCookies,access:renderAccess};
 if(!renderers[k])return false;
 renderers[k]();
 document.getElementById('app').hidden=false;
 document.getElementById('gate').hidden=true;
 return showView(k);
}
// Opens the policy page named in the URL hash (once, on first load), if any.
function openPendingHashView(){
 var k=pendingHashView;pendingHashView=null;
 if(k)openPublicView(k);
}
function bindPublicLanding(){
 document.querySelectorAll('#gate [data-public]').forEach(function(el){
  el.onclick=function(e){
   e.preventDefault();
   openPublicView(el.dataset.public);
  };
 });
}
function renderGate(){
 var g=document.getElementById('gate');
 var deletedLine = accountDeletedMessage ?
  '<p class="hint" style="margin-bottom:14px;text-align:center;color:var(--danger)">Your account has been deleted.</p>' : '';
 accountDeletedMessage=false;
 var signedInLine = currentUser ?
  '<p class="hint" style="margin-bottom:14px">Signed in as <b>'+esc(currentUser.displayName||currentUser.email||'your Google account')+'</b> · <span class="link" id="gateSwitch">Not you?</span></p>' : '';
 g.innerHTML=
 '<div class="gate-card">'+
  '<div class="brand-mark" style="width:64px;height:64px;margin:0 auto 16px"><img src="icons/icon-192.png" alt=""></div>'+
  '<h1 style="font-size:24px;text-align:center;margin-bottom:8px">Startlet</h1>'+
  '<p style="text-align:center;color:var(--text-muted);font-size:14px;margin:0 0 22px">Start a real business, one step at a time.</p>'+
  deletedLine+
  signedInLine+
  '<label class="field-label" for="gateCountry">Your country <span style="color:#E0A020">*</span></label>'+
  '<select id="gateCountry">'+countryOptions()+'</select>'+
  (currentUser ? '' :
   '<label class="field-label">Sign in with</label>'+
   '<button class="auth-btn" id="googleBtn"><span class="ai">G</span> Continue with Google</button>'
  )+
  '<label class="agree"><input type="checkbox" id="agreeBox" '+(gateAgreeChecked?'checked':'')+'>'+
   '<span>I confirm I am 13 or older (and, if under 18, that my parent or guardian agrees to my use of this service). '+
   'I have read and accept the <span class="link" id="gateTerms">Terms of Use</span>, the <span class="link" id="gateAup">Acceptable Use Policy</span> and the <span class="link" id="gatePrivacy">Privacy Policy</span>, '+
   'including that the guides, templates and content in this app are copyright protected and <b>may not be copied, republished, resold or used to build a competing product</b>.</span></label>'+
  '<button class="btn-primary" id="gateGo" style="margin-top:14px">'+(currentUser?'Enter Startlet':'Sign in with Google to continue')+'</button>'+
  '<p class="hint" id="gateHint"></p>'+
 '</div>'+
 publicLanding();

 if(!currentUser){
  document.getElementById('googleBtn').onclick=async function(){
   var hint=document.getElementById('gateHint');
   hint.textContent='Opening Google sign-in...';
   try{await authModule.signInWithGoogle();}
   catch(e){hint.textContent='Google sign-in was cancelled or failed. Try again.';}
  };
 } else {
  document.getElementById('gateSwitch').onclick=async function(){
   try{await authModule.logout();}catch(e){}
  };
 }
 bindPublicLanding();
 document.getElementById('gateTerms').onclick=function(e){e.preventDefault();e.stopPropagation();renderTerms();document.getElementById('app').hidden=false;document.getElementById('gate').hidden=true;showView('terms');};
 document.getElementById('gatePrivacy').onclick=function(e){e.preventDefault();e.stopPropagation();renderPrivacy();document.getElementById('app').hidden=false;document.getElementById('gate').hidden=true;showView('privacy');};
 document.getElementById('gateAup').onclick=function(e){e.preventDefault();e.stopPropagation();openPublicView('aup');};
 document.getElementById('agreeBox').onchange=function(e){gateAgreeChecked=e.target.checked;};
 document.getElementById('gateCountry').value=selectedCountry;
 document.getElementById('gateCountry').onchange=function(e){selectedCountry=e.target.value;};
 document.getElementById('gateGo').onclick=async function(){
  var hint=document.getElementById('gateHint');
  var country=document.getElementById('gateCountry').value;
  if(!currentUser){hint.textContent='Sign in with Google first.';return;}
  if(!country){hint.textContent='Please select your country.';return;}
  if(!document.getElementById('agreeBox').checked){hint.textContent='You need to accept the Terms of Use to continue.';return;}
  var btn=document.getElementById('gateGo');btn.disabled=true;hint.textContent='Saving...';
  selectedCountry=country;
  try{
   await loadFirestore();
   await firestoreModule.saveAgreement({country:country,acceptedAt:Date.now(),email:currentUser.email||null});
   await syncRemoteProgress();
   await syncActivity();
   await syncReminderPref();
   enterApp();
  }catch(e){
   hint.textContent='Could not save — check your connection and try again.';
   btn.disabled=false;
  }
 };
}
function enterApp(){
 appUnlocked=true;
 document.getElementById('gate').hidden=true;
 document.getElementById('app').hidden=false;
 renderBottomNav();
 renderTopbarProfile();
 // Show the paywall (in a "checking" state) until we know the subscription status.
 hasPro=false;subKnown=false;
 document.getElementById('bottomNav').hidden=true;
 renderPaywall();showView('paywall');
 startSubWatch();
}

/* ---------- subscription + paywall (Creem) ---------- */
function subHasAccess(sub){
 if(!sub)return false;
 if(['active','trialing','scheduled_cancel','past_due'].indexOf(sub.status)>-1)return true;
 return sub.status==='canceled'&&!!sub.periodEnd&&Date.parse(sub.periodEnd)>Date.now();
}
function stopSubWatch(){
 if(subWatchStop){try{subWatchStop();}catch(e){}subWatchStop=null;}
 hasPro=false;subKnown=false;currentSub=null;
}
async function startSubWatch(){
 if(subWatchStop){try{subWatchStop();}catch(e){}subWatchStop=null;}
 try{
  await loadFirestore();
  subWatchStop=firestoreModule.watchSubscription(onSubChange);
 }catch(e){subKnown=true;renderPaywall();}
}
function onSubChange(sub){
 currentSub=sub;subKnown=true;
 var was=hasPro;
 hasPro=subHasAccess(sub);
 if(hasPro){
  checkoutReturn=false;
  document.getElementById('bottomNav').hidden=false;
  if(!was||!document.getElementById('view-paywall').hidden){renderHome();showView('home');}
  if(!document.getElementById('view-profile').hidden)renderProfile();
 }else{
  document.getElementById('bottomNav').hidden=true;
  var onAllowed=PAYWALL_OK.some(function(v){return v!=='paywall'&&!document.getElementById('view-'+v).hidden;});
  renderPaywall();
  if(!onAllowed)showView('paywall');
 }
}
function paywallPlanCard(id,title,price,per,note,tag){
 return '<button type="button" class="plan pw-plan'+(paywallPlan===id?' plan-pro pw-on':'')+'" data-plan="'+id+'" aria-pressed="'+(paywallPlan===id)+'">'+
  '<h3>'+title+(tag?' <span class="plan-tag">'+tag+'</span>':'')+'</h3>'+
  '<p class="plan-price">'+price+'<span>'+per+'</span></p><p class="muted-sm">'+note+'</p></button>';
}
function renderPaywall(){
 var el=document.getElementById('view-paywall');if(!el)return;
 var waiting=!subKnown||checkoutReturn;
 var lapsed=currentSub&&!subHasAccess(currentSub);
 el.innerHTML=
 '<div class="hero"><h1 class="sm">'+(waiting?(checkoutReturn?'Activating your trial…':'Checking your plan…'):(lapsed?'Your plan has ended':'Start your 3-day free trial'))+'</h1>'+
  '<p class="muted-sm">'+(waiting?(checkoutReturn?'Thanks! This usually takes a few seconds.':'One moment.'):
   'Startlet has no free plan. Try everything free for 3 days, then it continues at the price you pick. Cancel before the trial ends and you pay nothing.')+'</p></div>'+
 (waiting?'<div class="panel"><p class="muted-sm">If this takes more than a minute, reload the page. Still stuck? Email <a class="link" href="mailto:'+SUPPORT_EMAIL+'">'+SUPPORT_EMAIL+'</a>.</p></div>':
 '<div class="plans">'+
  paywallPlanCard('yearly','Yearly','$29.99','/year','About $2.50 a month. Save 50%.','Best value')+
  paywallPlanCard('monthly','Monthly','$4.99','/month','Billed every month.','')+
 '</div>'+
 '<div class="panel"><h4>What you get</h4><ul class="muted-sm" style="margin:6px 0 0 18px;padding:0">'+
  '<li>Every business path and all 11 chapters in each</li><li>The AI mentor and the AI content tool</li>'+
  '<li>The community feed and the leaderboard</li><li>Streaks, badges and progress saved to your account</li></ul></div>'+
 '<button class="btn-primary" id="pwStart">Start 3-day free trial</button>'+
 '<button class="btn-ghost full" id="pwParent" style="margin-top:10px">Under 18? Send the link to a parent</button>'+
 '<p class="hint" id="pwHint"></p>'+
 '<p class="muted-xs" style="margin-top:6px">A card is needed to start the trial (Apple Pay and Google Pay work too where available). '+
  'You will see the exact price before you confirm. Payments are handled by Creem, our Merchant of Record. '+
  'If you are under 18, a parent or guardian should pay. See the <span class="link" data-legal="refunds">Refund Policy</span>.</p>')+
 '<p class="hint" style="margin-top:18px;text-align:center"><span class="link" id="pwProfile">Profile &amp; account</span></p>'+
 footerLinksHTML()+copyrightNotice();
 el.querySelectorAll('[data-plan]').forEach(function(b){b.onclick=function(){paywallPlan=b.dataset.plan;renderPaywall();};});
 var start=document.getElementById('pwStart');
 if(start)start.onclick=function(){beginCheckout(false);};
 var par=document.getElementById('pwParent');
 if(par)par.onclick=function(){beginCheckout(true);};
 document.getElementById('pwProfile').onclick=function(){renderProfile();showView('profile');};
 bindFooterLinks(el);
}
async function beginCheckout(forParent){
 var hint=document.getElementById('pwHint');
 var btn=document.getElementById(forParent?'pwParent':'pwStart');
 btn.disabled=true;hint.textContent=forParent?'Creating a link for your parent…':'Opening secure checkout…';
 try{
  await loadWorker();
  var url=await workerModule.startCheckout(paywallPlan,forParent);
  if(!url||!/^https:\/\//.test(url))throw new Error('No checkout link');
  if(forParent){
   var shared=false;
   if(navigator.share){try{await navigator.share({title:'Startlet',text:'Can you help me start my Startlet trial? Here is the secure checkout link:',url:url});shared=true;}catch(e){}}
   if(!shared){try{await navigator.clipboard.writeText(url);hint.textContent='Link copied. Send it to your parent — once they finish, this page unlocks automatically.';}
    catch(e){hint.innerHTML='Send this link to your parent: <a class="link" href="'+esc(url)+'" target="_blank" rel="noopener">checkout link</a>';}}
   else hint.textContent='Sent! Once your parent finishes, this page unlocks automatically.';
   btn.disabled=false;
  }else{
   location.href=url;
  }
 }catch(e){
  hint.textContent=(e&&e.message&&e.message!=='Request failed'?e.message:'Could not open checkout')+' — try again in a moment.';
  btn.disabled=false;
 }
}
function subStatusLine(sub){
 if(!sub)return 'No plan yet.';
 var end=sub.periodEnd?new Date(sub.periodEnd).toLocaleDateString():'';
 if(sub.status==='trialing')return 'Free trial'+(end?' — ends '+end:'')+'.';
 if(sub.status==='active')return 'Active'+(end?' — renews '+end:'')+'.';
 if(sub.status==='scheduled_cancel')return 'Cancelled — you keep access until '+(end||'the end of the period')+'.';
 if(sub.status==='past_due')return 'Payment problem — please update your payment method.';
 if(sub.status==='canceled'&&subHasAccess(sub))return 'Cancelled — access until '+end+'.';
 return 'Not active.';
}
function renderTopbarProfile(){
 var el=document.getElementById('profileCircle');
 if(!currentUser){el.hidden=true;return;}
 el.hidden=false;
 if(currentUser.photoURL){el.innerHTML='<img src="'+esc(currentUser.photoURL)+'" alt="">';}
 else{el.textContent=(currentUser.displayName||currentUser.email||'?').trim().charAt(0).toUpperCase();}
 el.onclick=function(){renderProfile();showView('profile');};
}

/* ---------- home ---------- */
function toolTilesHTML(keys){
 var list=keys?TOOL_TILES.filter(function(t){return keys.indexOf(t.k)>-1;}):TOOL_TILES;
 return list.map(function(t){return '<button class="tile" data-go="'+t.k+'"><span class="g" style="background:'+t.c+'">'+svg(t.i,19)+'</span><span><b>'+t.b+'</b><span>'+t.s+'</span></span></button>';}).join('');
}
function bindToolTiles(){
 document.querySelectorAll('[data-go]').forEach(function(el){
  el.onclick=function(){var k=el.dataset.go;
   if(k==='quiz'){renderQuiz();showView('quiz');}
   else if(k==='assistant'){renderAssistant();showView('assistant');}
   else if(k==='templates'){renderTemplates();showView('templates');}
   else if(k==='content'){renderContentTool();showView('content');}
   else if(k==='editing'){renderEditing();showView('editing');}
   else if(k==='glossary'){renderGlossary();showView('glossary');}
   else if(k==='feed'){renderFeed();showView('feed');}
   else if(k==='leaderboard'){renderLeaderboard();showView('leaderboard');}
   else if(k==='ages'){renderAges();showView('ages');}};
 });
}
function footerLinksHTML(){
 return '<p class="hint" style="margin-top:24px;text-align:center">'+
 '<span class="link" data-legal="terms">Terms of Use</span> · '+
 '<span class="link" data-legal="aup">Acceptable Use Policy</span> · '+
 '<span class="link" data-legal="privacy">Privacy Policy</span> · '+
 'Support: <a class="link" href="mailto:support@startlet.app">support@startlet.app</a> · '+
 '<span class="link" data-legal="cookies">Cookie Policy</span> · '+
 '<span class="link" data-legal="refunds">Refund Policy</span> · '+
 '<span class="link" data-legal="access">Accessibility statement</span> · '+
 '<span class="link" data-legal="signout">Sign out</span></p>';
}
function bindFooterLinks(root){
 (root||document).querySelectorAll('[data-legal]').forEach(function(el){
  el.onclick=async function(){
   var k=el.dataset.legal;
   if(k==='terms'){renderTerms();showView('terms');}
   else if(k==='aup'){renderAup();showView('aup');}
   else if(k==='privacy'){renderPrivacy();showView('privacy');}
   else if(k==='cookies'){renderCookies();showView('cookies');}
   else if(k==='refunds'){renderRefunds();showView('refunds');}
   else if(k==='access'){renderAccess();showView('access');}
   else if(k==='signout'){
    if(authModule){try{await authModule.logout();}catch(e){}}
    document.getElementById('bottomNav').hidden=true;
    document.getElementById('profileCircle').hidden=true;
    document.getElementById('app').hidden=true;
    renderGate();
    document.getElementById('gate').hidden=false;
   }
  };
 });
}
const HOME_CATEGORIES=[['all','All'],['food','Food'],['services','Services'],['creative','Creative'],['online','Online']];
function filteredData(){
 var q=homeSearch.trim().toLowerCase();
 return DATA.filter(function(cat){
  if(homeCategoryFilter!=='all'&&cat.category!==homeCategoryFilter)return false;
  if(q&&(cat.name+' '+cat.desc).toLowerCase().indexOf(q)===-1)return false;
  return true;
 });
}
function businessCardHtml(cat){
 var chData=chaptersCache[cat.id];
 var dc=doneCount(cat.id),t=totalStepsFor(cat),p=t?Math.round(dc/t*100):0;
 var chaptersLabel=chData?(chaptersDoneCount(cat.id)+' of '+chData.chapters.length+' chapters done'):(dc+'/'+t+' steps');
 var catLabel=CATEGORY_LABELS[cat.category]||'';
 return '<button class="card" data-cat="'+cat.id+'"><span class="card-row"><span class="badge" style="background:'+cat.color+'">'+svg(cat.icon,19)+'</span><span class="age-tag">'+cat.age+'</span></span>'+
 '<span>'+(catLabel?'<span class="cat-tag">'+catLabel+'</span>':'')+'<h3>'+cat.name+'</h3><p>'+cat.desc+'</p></span>'+
 '<span class="w">'+(dc>0?'<span class="mini-progress"><i style="width:'+p+'%;background:'+cat.color+'"></i></span>':'')+
 '<span class="mini-label">'+chaptersLabel+'</span></span></button>';
}
function renderBusinessGrid(){
 var el=document.getElementById('bizGrid');if(!el)return;
 var list=filteredData();
 el.innerHTML=list.length?list.map(businessCardHtml).join(''):'<p class="hint">No business paths match your search.</p>';
 el.querySelectorAll('.card[data-cat]').forEach(function(c){c.onclick=function(){activeTab='intro';openCategory(c.dataset.cat);};});
}
function renderHomeCatChips(){
 var el=document.getElementById('homeCatChips');if(!el)return;
 el.innerHTML=HOME_CATEGORIES.map(function(c){return '<button class="chip '+(homeCategoryFilter===c[0]?'active':'')+'" data-hf="'+c[0]+'">'+c[1]+'</button>';}).join('');
 el.querySelectorAll('[data-hf]').forEach(function(b){b.onclick=function(){homeCategoryFilter=b.dataset.hf;renderHomeCatChips();renderBusinessGrid();};});
}
function startedBusinesses(){
 return DATA.filter(function(c){return doneCount(c.id)>0;});
}
function progressStripHtml(cat){
 var chData=chaptersCache[cat.id];
 var dc=doneCount(cat.id),t=totalStepsFor(cat),pct=t?Math.round(dc/t*100):0,C=2*Math.PI*19;
 var label=chData?(chaptersDoneCount(cat.id)+' of '+chData.chapters.length+' chapters done'):(dc+' of '+t+' steps done');
 return '<button class="progress-strip" data-cat="'+cat.id+'"><svg width="46" height="46" viewBox="0 0 46 46" role="img" aria-label="'+pct+' percent complete for '+esc(cat.name)+'"><circle cx="23" cy="23" r="19" fill="none" stroke="var(--progress-track)" stroke-width="5"/><circle cx="23" cy="23" r="19" fill="none" stroke="'+cat.color+'" stroke-width="5" stroke-dasharray="'+C+'" stroke-dashoffset="'+(C*(1-pct/100))+'" stroke-linecap="round" transform="rotate(-90 23 23)"/></svg>'+
 '<div class="info"><b>'+esc(cat.name)+' — '+pct+'%</b><span>'+label+'</span></div></button>';
}
function renderHome(){
 var started=startedBusinesses();
 var progressSectionHtml=started.length?
  ('<h2 class="section-label">Your progress</h2>'+started.map(progressStripHtml).join('')):'';

 var continueCat=null,continueInfo=null;
 if(lastActivity&&lastActivity.businessId){
  continueCat=DATA.find(function(c){return c.id===lastActivity.businessId;});
  if(continueCat){var chd=chaptersCache[continueCat.id];continueInfo=chd?continueChapterInfo(continueCat.id,chd):null;}
 }
 var continueCardHtml=(continueCat&&continueInfo)?
  '<button class="dark-card" id="continueCard"><h4>Continue where you left off</h4>'+
  '<p>'+esc(continueCat.name)+' — Chapter '+(continueInfo.index+1)+': '+esc(continueInfo.chapter.title)+'</p></button>':'';

 var streakCardHtml=streakCount>0?
  '<div class="panel highlight"><h4>'+streakCount+'-day streak</h4><p class="muted-sm">Keep it going today — check off one thing in any business.</p></div>':'';

 var step=todaysStep();
 var stepCardHtml=step?
  '<button class="panel accent" id="todayStepCard" style="text-align:left;width:100%;cursor:pointer">'+
  '<h4>Today\'s step'+(step.minutes?' · ~'+step.minutes+' min':'')+'</h4>'+
  '<p class="muted-sm">'+esc(step.cat.name)+' — '+esc(step.itemText)+'</p></button>':'';

 document.getElementById('view-home').innerHTML=
 '<div class="hero"><svg class="hero-motif" width="120" height="70" viewBox="0 0 120 70" aria-hidden="true"><circle cx="18" cy="14" r="5" fill="#FF6B4A" opacity=".55"/><circle cx="46" cy="6" r="3.5" fill="#F4B740" opacity=".55"/><circle cx="78" cy="16" r="4.5" fill="#2FB6A6" opacity=".5"/><circle cx="102" cy="30" r="3" fill="#9B8AFB" opacity=".5"/><path d="M4 40 Q60 10 116 44" fill="none" stroke="var(--border)" stroke-width="1.4" stroke-dasharray="3 5"/></svg><h1>From idea to your first business</h1><p>Ten real paths, each with a full explanation before you start, clear steps, the platforms to sign up to, and an AI tool for every stage.</p></div>'+
 progressSectionHtml+
 continueCardHtml+streakCardHtml+stepCardHtml+
 '<div class="panel warn" id="legalCard" style="cursor:pointer"><h4>Read this before you start</h4><p class="muted-sm">Age limits, parental consent, tax, copyright and how not to get scammed. The legal groundwork for anyone starting a business under 18.</p></div>'+
 '<button class="tile" data-go="quiz" style="width:100%;margin-bottom:6px"><span class="g" style="background:#FF6B4A">'+svg(I.compass,19)+'</span><span><b>Which business fits me?</b><span>Three quick questions, matched to you</span></span></button>'+
 '<h2 class="section-label">Tools</h2>'+
 '<div class="nav-tiles">'+toolTilesHTML()+'</div>'+
 '<h2 class="section-label">Business paths</h2>'+
 '<label class="field-label" for="homeSearchInput">Search business paths</label>'+
 '<input type="text" id="homeSearchInput" placeholder="Search by name or description..." value="'+esc(homeSearch)+'">'+
 '<div class="chip-row" id="homeCatChips"></div>'+
 '<div class="grid" id="bizGrid"></div>'+
 footerLinksHTML()+
 copyrightNotice();

 document.getElementById('legalCard').onclick=function(){renderLegal();showView('legal');};
 bindFooterLinks(document.getElementById('view-home'));
 bindToolTiles();
 renderHomeCatChips();
 renderBusinessGrid();
 document.getElementById('homeSearchInput').oninput=function(e){homeSearch=e.target.value;renderBusinessGrid();};
 var cc=document.getElementById('continueCard');
 if(cc)cc.onclick=function(){activeTab='steps';openCategory(continueCat.id);};
 var sc=document.getElementById('todayStepCard');
 if(sc)sc.onclick=function(){activeTab='steps';openCategory(step.cat.id);};
 document.querySelectorAll('.progress-strip[data-cat]').forEach(function(el){el.onclick=function(){activeTab='steps';openCategory(el.dataset.cat);};});
}
function renderHelp(){
 document.getElementById('view-help').innerHTML=
 '<div class="hero"><h1 class="sm">Help</h1><p>Tools and guides for wherever you\'re stuck.</p></div>'+
 '<h2 class="section-label">AI tools</h2>'+
 '<div class="nav-tiles">'+toolTilesHTML(['assistant','templates','content','editing'])+'</div>'+
 '<h2 class="section-label">Guides</h2>'+
 '<div class="nav-tiles">'+toolTilesHTML(['glossary','ages'])+'</div>'+
 '<h2 class="section-label">Community</h2>'+
 '<div class="nav-tiles">'+toolTilesHTML(['feed','leaderboard'])+'</div>'+
 '<h2 class="section-label">Legal & policies</h2>'+
 '<button class="tile" data-go="legal" style="width:100%"><span class="g" style="background:#6C7BD1">'+svg(I.shield,19)+'</span><span><b>The legal side</b><span>Age rules, contracts, tax, copyright and more</span></span></button>';
 bindToolTiles();
 var lg=document.querySelector('[data-go="legal"]');
 if(lg)lg.onclick=function(){renderLegal();showView('legal');};
}
function computeBadges(){
 var anyStep=DATA.some(function(c){return doneCount(c.id)>0;});
 var anyChapter=DATA.some(function(c){return chaptersDoneCount(c.id)>0;});
 var anyBusinessDone=DATA.some(function(c){var ch=chaptersCache[c.id];return ch&&ch.chapters.length>0&&chaptersDoneCount(c.id)===ch.chapters.length;});
 return [
  {label:'First step',unlocked:anyStep},
  {label:'First chapter',unlocked:anyChapter},
  {label:'3-day streak',unlocked:streakCount>=3},
  {label:'7-day streak',unlocked:streakCount>=7},
  {label:'Business complete',unlocked:anyBusinessDone}
 ];
}
function renderProfile(){
 document.getElementById('view-profile').innerHTML=
 '<div class="hero"><h1 class="sm">Profile</h1></div>'+
 '<div class="panel"><h4>Your name</h4>'+
  '<label class="field-label" for="profileName">Display name</label>'+
  '<input type="text" id="profileName" value="'+esc((currentUser&&currentUser.displayName)||'')+'">'+
  '<button class="btn-primary" id="profileNameSave">Save name</button>'+
  '<p class="hint" id="profileNameHint"></p></div>'+
 '<div class="panel"><h4>Your plan</h4>'+
  '<p class="muted-sm">Startlet Pro · '+esc(subStatusLine(currentSub))+'</p>'+
  (currentSub&&currentSub.customerId?'<button class="btn-ghost full" id="profileManageSub">Manage or cancel subscription</button>':
   '<button class="btn-primary" id="profileStartTrial">Start 3-day free trial</button>')+
  '<p class="hint" id="profileSubHint"></p></div>'+
 '<div class="panel"><h4>Your country</h4>'+
  '<label class="field-label" for="profileCountry">Country</label>'+
  '<select id="profileCountry">'+countryOptions()+'</select>'+
  '<p class="hint" id="profileCountryHint"></p></div>'+
 '<div class="panel"><h4>Your streak</h4>'+
  '<p class="muted-sm">'+(streakCount>0?streakCount+'-day streak. Keep checking things off to grow it.':'No streak yet — check off one step in any business to start one.')+'</p></div>'+
 '<div class="panel"><h4>Badges</h4>'+
  '<div class="chip-row">'+computeBadges().map(function(b){
   return '<span class="chip'+(b.unlocked?' active':'')+'" style="'+(b.unlocked?'':'opacity:.5')+'">'+esc(b.label)+(b.unlocked?'':' (locked)')+'</span>';
  }).join('')+'</div></div>'+
 '<div class="panel"><h4>Daily reminder</h4>'+
  '<label class="agree"><input type="checkbox" id="reminderToggle" '+(dailyReminderPref?'checked':'')+'>'+
  '<span>Remind me once a day to check in. This only saves your preference for now — Startlet does not send notifications yet.</span></label>'+
  '<p class="hint" id="reminderHint"></p></div>'+
 '<div class="panel"><h4>Your data</h4>'+
  '<p class="muted-sm">Download a copy of everything Startlet stores about you — your profile, progress, feed posts, replies and leaderboard entries — as a single file.</p>'+
  '<button class="btn-ghost full" id="profileDownloadData">Download my data</button>'+
  '<p class="hint" id="profileDownloadHint"></p></div>'+
 '<div class="panel danger"><h4>Delete your account</h4>'+
  '<p class="muted-sm">Permanently delete your account and everything in it. This cannot be undone.</p>'+
  '<button class="btn-danger" id="profileDeleteAccount">Delete my account</button></div>'+
 footerLinksHTML()+
 copyrightNotice();
 document.getElementById('profileCountry').value=selectedCountry;
 document.getElementById('profileCountry').onchange=async function(e){
  selectedCountry=e.target.value||'other';
  var hint=document.getElementById('profileCountryHint');
  if(!currentUser)return;
  hint.textContent='Saving...';
  try{
   await loadFirestore();
   var rec=(await firestoreModule.loadAgreement())||{};
   rec.country=selectedCountry;
   await firestoreModule.saveAgreement(rec);
   hint.textContent='Saved.';
  }catch(err){hint.textContent='Could not save — try again.';}
 };
 document.getElementById('profileNameSave').onclick=async function(){
  var hint=document.getElementById('profileNameHint');
  var name=document.getElementById('profileName').value.trim();
  if(!name){hint.textContent='Enter a name.';return;}
  if(name.length>50){hint.textContent='Keep your name under 50 characters.';return;}
  if(blockSwearing(name,hint))return;
  if(!authModule||!currentUser){hint.textContent='Not signed in.';return;}
  hint.textContent='Saving...';
  try{
   await authModule.updateDisplayName(name);
   currentUser.displayName=name;
   hint.textContent='Saved.';
   renderTopbarProfile();
  }catch(e){hint.textContent='Could not save — try again.';}
 };
 document.getElementById('reminderToggle').onchange=async function(e){
  var hint=document.getElementById('reminderHint');
  dailyReminderPref=e.target.checked;
  if(!currentUser)return;
  try{await loadFirestore();await firestoreModule.saveReminderPref(dailyReminderPref);hint.textContent='Saved.';}
  catch(err){hint.textContent='Could not save — try again.';}
 };
 document.getElementById('profileDownloadData').onclick=async function(){
  var hint=document.getElementById('profileDownloadHint');
  if(!currentUser){hint.textContent='Not signed in.';return;}
  hint.textContent='Preparing your download...';
  try{
   await loadFirestore();await loadLeaderboard();
   var data=await firestoreModule.exportMyData();
   data.leaderboardEntries=await leaderboardModule.getMyLeaderboardEntries();
   var blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
   var url=URL.createObjectURL(blob);
   var a=document.createElement('a');
   a.href=url;a.download='startlet-my-data.json';
   document.body.appendChild(a);a.click();document.body.removeChild(a);
   setTimeout(function(){URL.revokeObjectURL(url);},1000);
   hint.textContent='Download started.';
  }catch(e){hint.textContent='Could not prepare your download — try again.';}
 };
 document.getElementById('profileDeleteAccount').onclick=function(){renderDeleteAccount();showView('deleteAccount');};
 var ms=document.getElementById('profileManageSub');
 if(ms)ms.onclick=async function(){
  var hint=document.getElementById('profileSubHint');hint.textContent='Opening…';ms.disabled=true;
  try{await loadWorker();var url=await workerModule.openPortal();location.href=url;}
  catch(e){hint.textContent='Could not open the billing portal — try again.';ms.disabled=false;}
 };
 var st=document.getElementById('profileStartTrial');
 if(st)st.onclick=function(){renderPaywall();showView('paywall');};
 bindFooterLinks(document.getElementById('view-profile'));
}

/* ---------- account deletion ---------- */
function renderDeleteAccount(){
 document.getElementById('view-deleteAccount').innerHTML=
 '<div class="hero"><h1 class="sm">Delete your account</h1></div>'+
 '<div class="panel danger"><h4>This cannot be undone</h4>'+
  '<p class="muted-sm">Deleting your account permanently removes:</p>'+
  '<ul class="muted-sm" style="margin:8px 0 0 18px;padding:0">'+
   '<li>Your profile, saved progress, streak and badges</li>'+
   '<li>All your leaderboard entries</li>'+
   '<li>All your feed posts and replies</li>'+
   '<li>Your sign-in itself — you will need to create a new account to use Startlet again</li>'+
  '</ul>'+(currentSub&&subHasAccess(currentSub)?'<p class="muted-sm" style="margin-top:8px"><strong>Your Startlet Pro subscription will be cancelled right away</strong>, so you will not be charged again.</p>':'')+'</div>'+
 '<div class="panel"><h4>Confirm with Google</h4>'+
  '<p class="muted-sm">You will be asked to sign in with Google again first, to confirm this is really you.</p></div>'+
 '<label class="field-label" for="deleteConfirmInput">Type DELETE to confirm</label>'+
 '<input type="text" id="deleteConfirmInput" autocomplete="off" autocapitalize="off" spellcheck="false">'+
 '<button class="btn-danger" id="deleteConfirmBtn" disabled>Permanently delete my account</button>'+
 '<button class="btn-ghost full" id="deleteCancelBtn">Cancel</button>'+
 '<p class="hint" id="deleteHint"></p>';
 var input=document.getElementById('deleteConfirmInput');
 var confirmBtn=document.getElementById('deleteConfirmBtn');
 input.oninput=function(){confirmBtn.disabled=(input.value!=='DELETE');};
 document.getElementById('deleteCancelBtn').onclick=function(){renderProfile();showView('profile');};
 confirmBtn.onclick=function(){runAccountDeletion();};
}
async function runAccountDeletion(){
 var hint=document.getElementById('deleteHint');
 var confirmBtn=document.getElementById('deleteConfirmBtn');
 var cancelBtn=document.getElementById('deleteCancelBtn');
 var input=document.getElementById('deleteConfirmInput');
 confirmBtn.disabled=true;confirmBtn.textContent='Deleting...';
 if(cancelBtn)cancelBtn.hidden=true;
 if(input)input.disabled=true;
 var step='confirming with Google';
 try{
  hint.textContent='Confirming with Google...';
  await authModule.reauthenticateWithGoogle();
  if(currentSub&&subHasAccess(currentSub)){
   step='cancelling your subscription';
   hint.textContent='Cancelling your subscription...';
   await loadWorker();
   await workerModule.cancelNow();
  }
  step='deleting your leaderboard entries';
  hint.textContent='Deleting your leaderboard entries...';
  await loadLeaderboard();
  await leaderboardModule.deleteAllMyLeaderboardEntries();
  step='deleting your posts';
  hint.textContent='Deleting your posts...';
  await loadFirestore();
  await firestoreModule.deleteMyPosts();
  step='deleting your replies';
  hint.textContent='Deleting your replies...';
  await firestoreModule.deleteMyReplies();
  step='deleting your profile';
  hint.textContent='Deleting your profile...';
  await firestoreModule.deleteMyUserDoc();
  step='deleting your account';
  hint.textContent='Deleting your account...';
  accountDeletedMessage=true;
  await authModule.deleteAccount();
  // authModule's watchAuthState listener fires with user=null from here and
  // shows the gate with the "account deleted" message — nothing else to do.
 }catch(e){
  var msg=(e&&e.message?e.message:'unknown error');
  var urlMatch=msg.match(/https:\/\/\S+/);
  var urlText=urlMatch?urlMatch[0].replace(/[.,)]+$/,''):null;
  var safeLink=urlText?safeUrl(urlText):null;
  var prefix='Failed while '+step+': '+(urlMatch?msg.slice(0,urlMatch.index):msg);
  var suffix=urlMatch?msg.slice(urlMatch.index+urlText.length):'';
  hint.innerHTML=esc(prefix)+
   (safeLink?' <a class="link" href="'+esc(safeLink)+'" target="_blank" rel="noopener noreferrer">Open this link</a>':(urlMatch?esc(urlText):''))+
   esc(suffix)+esc('. Nothing left is guaranteed to still be intact — try again.');
  confirmBtn.disabled=false;confirmBtn.textContent='Try again';
  if(cancelBtn)cancelBtn.hidden=false;
  if(input)input.disabled=false;
 }
}

/* ---------- category ---------- */
function openCategory(id){if(!activeCat||activeCat.id!==id)openChapterIdx={};activeCat=DATA.find(function(c){return c.id===id;});if(!activeCat)return;renderCategory();showView('category');}
function renderCategory(){
 var cat=activeCat,dc=doneCount(cat.id),t=totalStepsFor(cat);
 var body;
 if(activeTab==='intro'){body=introHtml(cat);}
 else if(activeTab==='platforms'){body=platformsHtml(cat);}
 else{
  var chData=chaptersCache[cat.id];
  if(chData===undefined){
   body='<p class="hint">Loading...</p>';
   loadChapters(cat.id).then(function(){if(activeCat===cat&&activeTab==='steps')renderCategory();});
  }else if(chData){
   body=progressCardHtml(cat,chData)+chaptersHtml(cat,chData);
  }else{
   body=stepsHtml(cat);
  }
 }
 document.getElementById('view-category').innerHTML=
 '<div class="cat-hero"><div class="badge badge-lg" style="background:'+cat.color+'">'+svg(cat.icon,25)+'</div>'+
 '<h1>'+cat.name+'</h1><p>'+cat.desc+'</p><p class="age-line">Typically suitable from: <b>'+cat.age+'</b></p></div>'+
 '<div class="tabs" role="tablist">'+
  '<button class="tab '+(activeTab==='intro'?'active':'')+'" data-tab="intro">What it is</button>'+
  '<button class="tab '+(activeTab==='steps'?'active':'')+'" data-tab="steps">Steps ('+dc+'/'+t+')</button>'+
  '<button class="tab '+(activeTab==='platforms'?'active':'')+'" data-tab="platforms">Platforms</button>'+
 '</div>'+body;
 document.querySelectorAll('.tab').forEach(function(el){el.onclick=function(){activeTab=el.dataset.tab;renderCategory();};});
 bindCategory();
}
function introHtml(cat){var x=cat.intro;
 return '<a class="lesson" target="_blank" rel="noopener" href="'+cat.videoUrl+'"><span class="play">'+svg('<path d="M9 7l8 5-8 5V7z"/>',17)+'</span><span><b>Watch: '+cat.name+' explained</b><span>A specific video, opens in a new tab</span></span></a>'+
 '<div class="panel"><h4>How this business actually works</h4><div class="flow">'+flowSvg(cat.id)+'</div></div>'+
 '<div class="panel"><h4>What it is</h4><p>'+x.what+'</p></div>'+
 '<div class="panel"><h4>How you make money</h4><p>'+x.money+'</p></div>'+
 '<div class="facts"><div class="fact"><span>Startup cost</span><b>'+x.cost+'</b></div><div class="fact"><span>Hours per week</span><b>'+x.time+'</b></div></div>'+
 '<div class="panel"><h4>What you can realistically earn</h4><p>'+x.income+'</p></div>'+
 '<div class="panel warn"><h4>The risk to know about</h4><p>'+x.risk+'</p></div>'+
 '<div class="panel"><h4>Legal and age notes</h4><p>'+x.legal+'</p></div>'+
 '<div class="panel"><h4>Who it suits</h4><p>'+x.fit+'</p></div>'+
 '<button class="btn-primary" id="startSteps">Start the steps</button>'+
 '<button class="btn-ghost full" id="askCat">Ask the mentor about '+cat.name+'</button>';
}
function platformsHtml(cat){
 return '<p class="muted-sm" style="margin-bottom:14px">Every link opens the official site in a new tab. Check age requirements before signing up — most payment and ad platforms require an account holder aged 18+.</p>'+
 cat.platforms.map(function(p){
  return '<div class="panel"><div class="plat-top"><h4>'+p.n+'</h4><span class="price-tag">'+p.p+'</span></div>'+
  '<p class="muted-sm">'+p.w+'</p>'+
  '<a class="pill" target="_blank" rel="noopener" href="'+p.u+'">Open '+p.n+' '+svg('<path d="M7 17L17 7M9 7h8v8"/>',13)+'</a></div>';
 }).join('');
}
function stepsHtml(cat){
 return cat.steps.map(function(s,i){
  var isDone=(progress[cat.id]||[]).indexOf(i)>-1;
  return '<div class="step" data-idx="'+i+'"><div class="step-head">'+
  '<span class="step-check '+(isDone?'done':'')+'" data-check="'+i+'" role="checkbox" aria-checked="'+isDone+'" tabindex="0" style="'+(isDone?'background:'+cat.color:'')+'"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg></span>'+
  '<span class="step-num">0'+(i+1)+'</span><span class="step-title '+(isDone?'done':'')+'">'+s.title+'</span><span class="chev">'+svg('<path d="M6 9l6 6 6-6"/>',16)+'</span></div>'+
  '<div class="step-body"><p>'+s.text+'</p><div class="row-links">'+
  '<span class="pill" data-ask="'+i+'" role="button" tabindex="0">'+svg(I.spark,14)+' Ask the mentor about this step</span></div>'+
  '<div class="ai-tool"><span class="dot" style="background:'+cat.color+'"></span><span><b>AI tool for this step: '+s.tool+'</b><span>'+s.toolUse+'</span></span></div></div></div>';
 }).join('');
}
function progressCardHtml(cat,chData){
 var info=continueChapterInfo(cat.id,chData);
 if(!info){
  return '<div class="panel highlight"><h4>All chapters complete</h4><p class="muted-sm">You have finished every chapter for '+esc(cat.name)+'. Nice work — check the leaderboard or start another path.</p></div>';
 }
 return '<div class="panel accent" id="continueChapterCard" style="cursor:pointer"><h4>Continue: Chapter '+(info.index+1)+' — '+esc(info.chapter.title)+'</h4>'+
 '<p class="muted-sm">'+esc(info.chapter.goal)+'</p>'+
 '<div class="row-links" style="margin-top:10px"><span class="pill" id="continueAskMentor" role="button" tabindex="0">'+svg(I.spark,14)+' Ask mentor about this chapter</span></div></div>';
}
function chaptersHtml(cat,chData){
 var doneArr=progress[cat.id]||[];
 var offset=0;
 return chData.chapters.map(function(ch,ci){
  var start=offset;offset+=ch.checklist.length;
  var doneInCh=ch.checklist.filter(function(_,ii){return doneArr.indexOf(start+ii)>-1;}).length;
  var allDone=doneInCh===ch.checklist.length&&ch.checklist.length>0;
  var pct=ch.checklist.length?Math.round(doneInCh/ch.checklist.length*100):0;
  var explanationHtml=ch.explanation.map(function(s,i){return '<div class="beat"><i>Step '+(i+1)+'</i><div>'+esc(s)+'</div></div>';}).join('');
  var mistakesHtml=ch.mistakes.map(function(m){return '<div class="beat"><i>✕</i><div>'+esc(m)+'</div></div>';}).join('');
  var checklistHtml=ch.checklist.map(function(item,ii){
   var flat=start+ii,checked=doneArr.indexOf(flat)>-1;
   return '<div class="check-row"><button type="button" class="check-btn '+(checked?'done':'')+'" data-check="'+flat+'" role="checkbox" aria-checked="'+checked+'" style="'+(checked?'background:'+cat.color+';border-color:'+cat.color:'')+'">'+svg('<path d="M20 6L9 17l-5-5"/>',16)+'</button><span class="'+(checked?'done':'')+'">'+esc(item)+'</span></div>';
  }).join('');
  var parentBanner=ch.parentNeeded?'<div class="panel info"><h4>You need a parent here</h4><p class="muted-sm">'+esc(ch.parentNote)+'</p></div>':'';
  var badgeState=allDone?'done':(doneInCh>0?'progress':'');
  var statusText=allDone?'Done':(doneInCh>0?'In progress':'Not started');
  return '<div class="step '+(openChapterIdx[ci]?'open':'')+'" data-idx="'+ci+'"><div class="step-head">'+
  '<span class="ch-badge '+badgeState+'" data-check-chapter="'+ci+'" role="checkbox" aria-checked="'+allDone+'" tabindex="0"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg><span class="ch-num">'+(ci+1)+'</span></span>'+
  '<span class="step-title '+(allDone?'done':'')+'">'+esc(ch.title)+'</span>'+
  '<span class="muted-xs" style="margin:0 8px">'+statusText+'</span>'+
  '<span class="chev">'+svg('<path d="M6 9l6 6 6-6"/>',16)+'</span></div>'+
  '<div class="step-body">'+
   '<p class="muted-xs">Chapter '+(ci+1)+' of '+chData.chapters.length+' · ~'+(ch.estimatedMinutes||15)+' min · '+ch.checklist.length+' steps</p>'+
   '<div class="mini-progress" style="margin:8px 0 14px"><i style="width:'+pct+'%;background:'+cat.color+'"></i></div>'+
   '<div class="dark-card" style="cursor:default"><h4>Your goal</h4><p>'+esc(ch.goal)+'</p></div>'+
   '<p class="muted-sm" style="margin:12px 0"><b>Why this matters:</b> each chapter builds on the one before it — skipping ahead usually means redoing the work later.</p>'+
   '<div class="chapter-image"><img class="chapter-image-img" src="'+esc(chapterImageUrl(ch.imagePath))+'" alt="'+esc('Steps: '+ch.checklist.map(function(t,i){return (i+1)+'. '+t;}).join(' '))+'" loading="lazy">'+
   '<div class="chapter-image-fallback" style="display:none;background:'+cat.color+'">'+svg(cat.icon,26)+'</div></div>'+
   '<h4 style="margin:14px 0 4px">Step by step</h4>'+explanationHtml+
   '<div class="panel" style="margin-top:12px"><h4>Example</h4><p>'+esc(ch.example)+'</p></div>'+
   '<h4 style="margin:14px 0 4px">Common mistakes</h4>'+mistakesHtml+
   '<h4 style="margin:14px 0 4px">Template</h4><div class="script">'+esc(ch.template)+'</div>'+
   '<button type="button" class="btn-ghost" data-copy-template="'+ci+'">Copy template</button>'+
   parentBanner+
   '<h4 style="margin:14px 0 4px">Checklist</h4>'+checklistHtml+
   '<button type="button" class="btn-primary" data-mark-done="'+ci+'" style="margin-top:10px" '+(allDone?'':'disabled')+'>Mark chapter as done</button>'+
   '<div id="doneMsg-'+ci+'"></div>'+
   '<div class="row-links" style="margin-top:8px"><span class="pill" data-ask-chapter="'+ci+'" role="button" tabindex="0">'+svg(I.spark,14)+' Ask the mentor about this chapter</span></div>'+
  '</div></div>';
 }).join('');
}
function bindCategory(){
 var cat=activeCat;
 var chData=chaptersCache[cat.id];
 document.querySelectorAll('.chapter-image-img').forEach(function(img){
  img.onerror=function(){this.style.display='none';this.nextElementSibling.style.display='flex';};
 });
 var b=document.getElementById('startSteps');if(b)b.onclick=function(){activeTab='steps';renderCategory();};
 var a=document.getElementById('askCat');if(a)a.onclick=function(){renderAssistant('I want to start '+cat.name+'. Where do I begin, and what is the most common mistake?');showView('assistant');};
 var cc=document.getElementById('continueChapterCard');
 if(cc)cc.onclick=function(e){
  if(e.target.closest('#continueAskMentor'))return;
  if(!chData)return;
  var info=continueChapterInfo(cat.id,chData);if(!info)return;
  var stepEl=document.querySelector('.step[data-idx="'+info.index+'"]');
  if(stepEl){stepEl.classList.add('open');openChapterIdx[info.index]=true;stepEl.scrollIntoView({behavior:'smooth',block:'start'});}
 };
 var am=document.getElementById('continueAskMentor');
 if(am)am.onclick=function(e){
  e.stopPropagation();
  if(!chData)return;
  var info=continueChapterInfo(cat.id,chData);if(!info)return;
  renderAssistant('I am doing '+cat.name+', on the chapter "'+info.chapter.title+'". Walk me through exactly how to do it, and what a good example looks like.');
  showView('assistant');
 };
 document.querySelectorAll('.step-head').forEach(function(el){el.onclick=function(e){
  if(e.target.closest('[data-check],[data-check-chapter]'))return;
  var stepEl=el.closest('.step'),idx=parseInt(stepEl.dataset.idx,10);
  stepEl.classList.toggle('open');
  openChapterIdx[idx]=stepEl.classList.contains('open');
 };});
 document.querySelectorAll('[data-check]').forEach(function(el){
  var fn=function(e){
   e.stopPropagation();var i=parseInt(el.dataset.check,10);progress[cat.id]=progress[cat.id]||[];var k=progress[cat.id].indexOf(i);var checking=k===-1;
   if(k>-1)progress[cat.id].splice(k,1);else progress[cat.id].push(i);
   saveProgress();
   if(checking){var ch=findChapterForIndex(chData,i);trackActivity(cat.id,ch?ch.id:null,ch?ch.title:null);}
   renderCategory();
  };
  el.onclick=fn;el.onkeydown=function(e){if(e.key==='Enter'||e.key===' ')fn(e);};
 });
 document.querySelectorAll('[data-check-chapter]').forEach(function(el){
  var fn=function(e){
   e.stopPropagation();
   if(!chData)return;
   var ci=parseInt(el.dataset.checkChapter,10),start=chapterFlatStart(chData,ci),len=chData.chapters[ci].checklist.length;
   progress[cat.id]=progress[cat.id]||[];
   var allDone=true;
   for(var k=0;k<len;k++){if(progress[cat.id].indexOf(start+k)===-1){allDone=false;break;}}
   for(var k2=0;k2<len;k2++){
    var idx=progress[cat.id].indexOf(start+k2);
    if(allDone){if(idx>-1)progress[cat.id].splice(idx,1);}
    else if(idx===-1){progress[cat.id].push(start+k2);}
   }
   saveProgress();
   if(!allDone){var ch=chData.chapters[ci];trackActivity(cat.id,ch.id,ch.title);}
   renderCategory();
  };
  el.onclick=fn;el.onkeydown=function(e){if(e.key==='Enter'||e.key===' ')fn(e);};
 });
 document.querySelectorAll('[data-copy-template]').forEach(function(el){
  el.onclick=function(){
   if(!chData)return;
   var ci=parseInt(el.dataset.copyTemplate,10),text=chData.chapters[ci].template;
   if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){
     var old=el.textContent;el.textContent='Copied!';
     setTimeout(function(){el.textContent=old;},1500);
    }).catch(function(){});
   }
  };
 });
 document.querySelectorAll('[data-mark-done]').forEach(function(el){
  el.onclick=function(){
   if(!chData||el.disabled)return;
   var ci=parseInt(el.dataset.markDone,10),ch=chData.chapters[ci];
   trackActivity(cat.id,ch.id,ch.title);
   var nextCi=ci+1,msgBox=document.getElementById('doneMsg-'+ci);
   if(msgBox){
    msgBox.innerHTML='<div class="panel highlight" style="margin-top:10px"><h4>Chapter complete — badge unlocked</h4><p class="muted-sm">'+
     (nextCi<chData.chapters.length?'Next up: '+esc(chData.chapters[nextCi].title):'You have finished every chapter in '+esc(cat.name)+'.')+
     '</p></div>';
   }
   if(nextCi<chData.chapters.length){
    openChapterIdx={};openChapterIdx[nextCi]=true;
    document.querySelectorAll('.step').forEach(function(s){s.classList.remove('open');});
    var nextEl=document.querySelector('.step[data-idx="'+nextCi+'"]');
    if(nextEl){
     nextEl.classList.add('open');
     setTimeout(function(){nextEl.scrollIntoView({behavior:'smooth',block:'start'});},50);
    }
   }
  };
 });
 document.querySelectorAll('[data-ask-chapter]').forEach(function(el){
  el.onclick=function(){
   if(!chData)return;
   var ch=chData.chapters[parseInt(el.dataset.askChapter,10)];
   renderAssistant('I am doing '+cat.name+', on the chapter "'+ch.title+'". Walk me through exactly how to do it, and what a good example looks like.');
   showView('assistant');
  };
 });
 document.querySelectorAll('[data-ask]').forEach(function(el){el.onclick=function(){var s=cat.steps[parseInt(el.dataset.ask,10)];renderAssistant('I am doing '+cat.name+', on the step "'+s.title+'". Walk me through exactly how to do it.');showView('assistant');};});
}

/* ---------- ages ---------- */
function renderAges(){
 document.getElementById('view-ages').innerHTML=
 '<div class="hero"><h1 class="sm">What fits your age</h1><p>Age limits are not arbitrary — they come from contract law, tax rules and platform terms. Here is what is realistic at each stage, and what has to run through a parent.</p></div>'+
 AGE_GUIDE.map(function(a){
  return '<div class="panel"><div class="plat-top"><h4>'+a.age+' — '+a.title+'</h4></div>'+
  '<p>'+a.what+'</p>'+
  '<div class="chip-row" style="margin:12px 0 6px">'+a.fits.map(function(id){var c=DATA.find(function(x){return x.id===id;});return c?'<span class="chip" data-open="'+id+'" role="button" tabindex="0" style="border-color:'+c.color+'">'+c.name+'</span>':'';}).join('')+'</div>'+
  '<div class="ai-tool"><span class="dot" style="background:#F4B740"></span><span><b>The rules</b><span>'+a.rules+'</span></span></div></div>';
 }).join('')+
 '<button class="btn-ghost full" id="agesLegal">Read the full legal section</button>';
 document.getElementById('agesLegal').onclick=function(){renderLegal();showView('legal');};
 document.querySelectorAll('[data-open]').forEach(function(el){el.onclick=function(){activeTab='intro';openCategory(el.dataset.open);};});
}

/* ---------- static views ---------- */
function panelList(items){return items.map(function(x){return '<div class="panel"><h4>'+x.t+'</h4><p>'+x.d+'</p></div>';}).join('');}
function copyrightNotice(){return '<p class="hint" style="text-align:center;margin-top:18px">© 2026 Startlet. All rights reserved.</p>';}
function accItem(key,title,desc){
 return '<div class="acc" data-acc="'+key+'"><button type="button" class="acc-head" aria-expanded="false" aria-controls="'+key+'-body"><h4>'+title+'</h4><span class="chev">'+svg('<path d="M6 9l6 6 6-6"/>',16)+'</span></button>'+
 '<div class="acc-body" id="'+key+'-body"><p>'+desc+'</p></div></div>';
}
function bindAccordions(root){
 (root||document).querySelectorAll('.acc-head').forEach(function(el){
  el.onclick=function(){
   var acc=el.closest('.acc'),open=acc.classList.toggle('open');
   el.setAttribute('aria-expanded',open?'true':'false');
  };
 });
}
function renderLegal(){
 if(!selectedCountry) selectedCountry='other';
 var c=COUNTRY_LEGAL[selectedCountry]||COUNTRY_LEGAL.other;
 document.getElementById('view-legal').innerHTML=
 '<div class="hero"><h1 class="sm">The legal side</h1><p>What is allowed, what is required and what is risky when you start a business under 18. General explanation, not legal advice — rules change, so double-check anything important with a parent or professional.</p></div>'+
 '<label class="field-label" for="legalCountry">Showing rules for</label>'+
 '<select id="legalCountry">'+countryOptions()+'</select>'+
 '<h2 class="section-label">'+c.name+' — key rules</h2>'+
 c.rules.map(function(r,i){return accItem('cr'+i,r[0],r[1]);}).join('')+
 '<h2 class="section-label">General principles — everywhere</h2>'+
 LEGAL.map(function(x,i){return accItem('gp'+i,x.t,x.d);}).join('')+
 '<h2 class="section-label">Read the full policies</h2>'+
 '<button class="btn-ghost full" id="toTerms">Terms of Use</button>'+
 '<button class="btn-ghost full" id="toAup">Acceptable Use Policy (AI tools)</button>'+
 '<button class="btn-ghost full" id="toPrivacy">Privacy Policy</button>'+
 '<button class="btn-ghost full" id="toCookies">Cookie Policy</button>'+
 '<button class="btn-ghost full" id="toRefunds">Refund Policy</button>'+
 '<button class="btn-ghost full" id="toAccess">Accessibility statement</button>'+
 copyrightNotice();
 document.getElementById('legalCountry').value=selectedCountry;
 document.getElementById('legalCountry').onchange=async function(e){
  selectedCountry=e.target.value||'other';
  if(currentUser){
   try{
    await loadFirestore();
    var rec=(await firestoreModule.loadAgreement())||{};
    rec.country=selectedCountry;
    await firestoreModule.saveAgreement(rec);
   }catch(err){}
  }
  renderLegal();
 };
 document.getElementById('toTerms').onclick=function(){renderTerms();showView('terms');};
 document.getElementById('toAup').onclick=function(){renderAup();showView('aup');};
 document.getElementById('toPrivacy').onclick=function(){renderPrivacy();showView('privacy');};
 document.getElementById('toCookies').onclick=function(){renderCookies();showView('cookies');};
 document.getElementById('toRefunds').onclick=function(){renderRefunds();showView('refunds');};
 document.getElementById('toAccess').onclick=function(){renderAccess();showView('access');};
 bindAccordions(document.getElementById('view-legal'));
}
function renderTerms(){
 document.getElementById('view-terms').innerHTML=
 '<div class="hero"><h1 class="sm">Terms of Use</h1><p>Last updated: October 2026</p></div>'+
 panelList(TERMS)+
 copyrightNotice();
}
async function renderAup(){
 document.getElementById('view-aup').innerHTML=
 '<div class="hero"><h1 class="sm">Acceptable Use Policy</h1><p>AI mentor and AI content tool</p></div><p class="hint">Loading...</p>';
 try{
  await loadLegal();
  document.getElementById('view-aup').innerHTML=
  '<div class="hero"><h1 class="sm">Acceptable Use Policy</h1><p>AI mentor and AI content tool · Last updated: '+esc(legalModule.LAST_UPDATED)+'</p></div>'+
  panelList(legalModule.ACCEPTABLE_USE_POLICY)+
  copyrightNotice();
 }catch(e){
  document.getElementById('view-aup').innerHTML=
  '<div class="hero"><h1 class="sm">Acceptable Use Policy</h1></div><p class="hint">Could not load this page. Try again later.</p>'+
  copyrightNotice();
 }
}
async function renderAccess(){
 document.getElementById('view-access').innerHTML=
 '<div class="hero"><h1 class="sm">Accessibility statement</h1><p>How this app is built to be usable by as many people as possible, and how to tell us when it is not.</p></div>'+
 '<p class="hint">Loading...</p>';
 try{
  await loadLegal();
  document.getElementById('view-access').innerHTML=
  '<div class="hero"><h1 class="sm">Accessibility statement</h1><p>Last updated: '+esc(legalModule.LAST_UPDATED)+'</p></div>'+
  panelList(legalModule.ACCESSIBILITY_STATEMENT)+
  copyrightNotice();
 }catch(e){
  document.getElementById('view-access').innerHTML=
  '<div class="hero"><h1 class="sm">Accessibility statement</h1></div><p class="hint">Could not load this page. Try again later.</p>'+
  copyrightNotice();
 }
}
async function renderPrivacy(){
 document.getElementById('view-privacy').innerHTML=
 '<div class="hero"><h1 class="sm">Privacy Policy</h1></div><p class="hint">Loading...</p>';
 try{
  await loadLegal();
  document.getElementById('view-privacy').innerHTML=
  '<div class="hero"><h1 class="sm">Privacy Policy</h1><p>Last updated: '+esc(legalModule.LAST_UPDATED)+'</p></div>'+
  panelList(legalModule.PRIVACY_POLICY)+
  copyrightNotice();
 }catch(e){
  document.getElementById('view-privacy').innerHTML=
  '<div class="hero"><h1 class="sm">Privacy Policy</h1></div><p class="hint">Could not load this page. Try again later.</p>'+
  copyrightNotice();
 }
}
async function renderCookies(){
 document.getElementById('view-cookies').innerHTML=
 '<div class="hero"><h1 class="sm">Cookie Policy</h1></div><p class="hint">Loading...</p>';
 try{
  await loadLegal();
  document.getElementById('view-cookies').innerHTML=
  '<div class="hero"><h1 class="sm">Cookie Policy</h1><p>Last updated: '+esc(legalModule.LAST_UPDATED)+'</p></div>'+
  panelList(legalModule.COOKIE_POLICY)+
  copyrightNotice();
 }catch(e){
  document.getElementById('view-cookies').innerHTML=
  '<div class="hero"><h1 class="sm">Cookie Policy</h1></div><p class="hint">Could not load this page. Try again later.</p>'+
  copyrightNotice();
 }
}
async function renderRefunds(){
 document.getElementById('view-refunds').innerHTML=
 '<div class="hero"><h1 class="sm">Refund Policy</h1></div><p class="hint">Loading...</p>';
 try{
  await loadLegal();
  document.getElementById('view-refunds').innerHTML=
  '<div class="hero"><h1 class="sm">Refund Policy</h1><p>Last updated: '+esc(legalModule.LAST_UPDATED)+'</p></div>'+
  panelList(legalModule.REFUND_POLICY)+
  copyrightNotice();
 }catch(e){
  document.getElementById('view-refunds').innerHTML=
  '<div class="hero"><h1 class="sm">Refund Policy</h1></div><p class="hint">Could not load this page. Try again later.</p>'+
  copyrightNotice();
 }
}
function renderGlossary(){
 document.getElementById('view-glossary').innerHTML=
 '<div class="hero"><h1 class="sm">Glossary</h1><p>Every term you will hear in business videos, in plain English.</p></div>'+
 GLOSSARY.map(function(g){return '<div class="glossary-item"><b>'+g[0]+'</b><span>'+g[1]+'</span></div>';}).join('');
}
function renderEditing(){
 document.getElementById('view-editing').innerHTML=
 '<div class="hero"><h1 class="sm">Filming and editing</h1><p>All on a phone, all free. These are the tools, rules and the order of operations that produce something people do not scroll past.</p></div>'+
 '<h2 class="section-label">Tools</h2>'+EDITING.tools.map(function(t){return '<div class="panel"><h4>'+t.n+'</h4><p class="muted-sm">'+t.d+'</p></div>';}).join('')+
 '<h2 class="section-label">Six rules that change everything</h2>'+EDITING.rules.map(function(r){return '<div class="panel"><h4>'+r[0]+'</h4><p class="muted-sm">'+r[1]+'</p></div>';}).join('')+
 '<h2 class="section-label">Editing workflow</h2><div class="panel">'+EDITING.flow.map(function(f,i){return '<div class="beat"><i>Step '+(i+1)+'</i><div>'+f+'</div></div>';}).join('')+'</div>'+
 '<h2 class="section-label">Common mistakes</h2><div class="panel">'+EDITING.mistakes.map(function(m){return '<div class="beat"><i>✕</i><div>'+m+'</div></div>';}).join('')+'</div>'+
 '<button class="btn-primary" id="toVisual">See what this looks like on screen</button>';
 document.getElementById('toVisual').onclick=function(){renderVisual();showView('visual');};
}
function renderVisual(){
 document.getElementById('view-visual').innerHTML=
 '<div class="hero"><h1 class="sm">What an ad looks like on screen</h1><p>Six illustrated steps showing exactly where each element goes.</p></div>'+
 VISUALS.map(function(v){return '<div class="panel"><h4>'+v.t+'</h4><div class="viz">'+v.svg+'</div><p class="muted-sm">'+v.d+'</p></div>';}).join('');
}
function renderTemplates(){
 var kinds=['before-after','pov','mistakes','day-in-life','demo','journey','reply','compare'];
 document.getElementById('view-templates').innerHTML=
 '<div class="hero"><h1 class="sm">Ad templates</h1><p>Eight formats that work on social right now. Each has a rough on-screen preview, a structure, a sample script and an editing tip — and can be rewritten for your business.</p></div>'+
 TEMPLATES.map(function(t,i){
  return '<div class="tpl" data-t="'+i+'"><div class="tpl-head"><span class="n">0'+(i+1)+'</span><div><b>'+t.name+'</b><span>'+t.platform+' · '+t.why+'</span></div></div>'+
  '<div class="tpl-body"><div class="tpl-preview">'+tplMock(kinds[i])+'</div>'+
  t.beats.map(function(b){return '<div class="beat"><i>'+b[0]+'</i><div>'+b[1]+'</div></div>';}).join('')+
  '<div class="script">'+esc(t.script)+'</div>'+
  '<div class="ai-tool"><span class="dot" style="background:var(--accent)"></span><span><b>Editing tip</b><span>'+t.tip+'</span></span></div>'+
  '<button class="btn-ghost full" data-fill="'+i+'">Rewrite this for my business</button></div></div>';
 }).join('');
 document.querySelectorAll('.tpl-head').forEach(function(el){el.onclick=function(){el.closest('.tpl').classList.toggle('open');};});
 document.querySelectorAll('[data-fill]').forEach(function(el){el.onclick=function(){
  var t=TEMPLATES[parseInt(el.dataset.fill,10)];
  renderContentTool('Write a full version of the "'+t.name+'" format for my business, following this structure: '+t.beats.map(function(b){return b[0]+' — '+b[1];}).join(' | '));
  showView('content');};});
}
const QUIZ_MATCH_LABELS=['Best match','Good match','Also fits'];
function smoothScrollTo(el){
 if(!el)return;
 var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
}
function quizComplete(){return QUIZ.every(function(q,qi){return quizAnswers[qi]!==undefined;});}
function renderQuiz(){
 var html='<div class="hero"><h1 class="sm">Which business fits you?</h1><p>Three questions. No right answers — just a match to where you actually are.</p></div>';
 QUIZ.forEach(function(q,qi){
  html+='<fieldset class="quiz-q"><legend><b>'+(qi+1)+'. '+q.q+'</b></legend>'+q.opts.map(function(o,oi){
   var sel=quizAnswers[qi]===oi;
   return '<div class="quiz-opt '+(sel?'sel':'')+'" data-q="'+qi+'" data-o="'+oi+'" role="button" aria-pressed="'+sel+'" tabindex="0">'+o.t+'</div>';}).join('')+'</fieldset>';
 });
 html+='<button class="btn-primary" id="quizGo">Find my match</button><div id="quizResult"></div>';
 document.getElementById('view-quiz').innerHTML=html;
 document.querySelectorAll('.quiz-opt').forEach(function(el){
  var fn=function(){quizAnswers[parseInt(el.dataset.q,10)]=parseInt(el.dataset.o,10);renderQuiz();if(quizComplete())smoothScrollTo(document.getElementById('quizResult'));};
  el.onclick=fn;el.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}};
 });
 // The matches show up by themselves after the last answer; the button is a way back down to them.
 if(quizComplete())renderQuizResult();
 document.getElementById('quizGo').onclick=function(){
  if(quizComplete()){smoothScrollTo(document.getElementById('quizResult'));return;}
  document.getElementById('quizResult').innerHTML='<p class="hint">Answer all three questions to get a match.</p>';
  smoothScrollTo(document.querySelectorAll('.quiz-q')[QUIZ.findIndex(function(q,qi){return quizAnswers[qi]===undefined;})]);
 };
}
function renderQuizResult(){
 var scores={},why={};
 QUIZ.forEach(function(q,qi){
  var opt=q.opts[quizAnswers[qi]],s=opt.s;
  Object.keys(s).forEach(function(k){
   scores[k]=(scores[k]||0)+s[k];
   if(!why[k]||s[k]>why[k].value)why[k]={value:s[k],text:opt.t};
  });
 });
 var ranked=Object.keys(scores).sort(function(a,b){return scores[b]-scores[a];}).slice(0,3);
 document.getElementById('quizResult').innerHTML='<h2 class="section-label">Your matches</h2>'+ranked.map(function(id,i){
  var c=DATA.find(function(x){return x.id===id;});
  var reason=why[id]?why[id].text:'';
  return '<button class="card" data-cat="'+id+'" style="margin-bottom:9px"><span class="card-row"><span class="badge" style="background:'+c.color+'">'+svg(c.icon,19)+'</span><span class="age-tag">'+QUIZ_MATCH_LABELS[i]+'</span></span>'+
  '<span><h3>'+c.name+'</h3><p>'+c.desc+'</p>'+(reason?'<p class="muted-xs" style="margin-top:4px">Because you said: "'+esc(reason)+'"</p>':'')+'</span></button>';}).join('');
 document.querySelectorAll('#quizResult .card').forEach(function(el){el.onclick=function(){activeTab='intro';openCategory(el.dataset.cat);};});
}

/* ---------- AI content tool ---------- */
// Signs in to the AI server as soon as an AI screen opens, so the first answer doesn't wait for it.
function warmUpAI(){loadWorker().then(function(w){return w.warmUp();}).catch(function(){});}
function aupLinkHTML(){return '<span class="link" data-legal="aup">Read the Acceptable Use Policy</span>.';}
function renderContentTool(preset){
 var biz='';try{biz=localStorage.getItem('sg_biz')||'';}catch(e){}
 document.getElementById('view-content').innerHTML=
 '<div class="hero"><h1 class="sm">AI content tool</h1><p>Describe your business, pick what you need, and get a draft written for you.</p></div>'+
 '<p class="hint">'+esc(consentNotice('aiTools','What you type here is sent to an AI provider to generate a reply. Do not enter personal, financial, or confidential information. Sexually explicit or NSFW content is not allowed, in what you send or in what you ask for. AI responses can be wrong — check anything important before acting on it.'))+' '+aupLinkHTML()+'</p>'+
 '<label class="field-label" for="bizInput">What is your business?</label>'+
 '<textarea id="bizInput" placeholder="e.g. an online store selling phone accessories with original designs, aimed at 14-18 year olds">'+esc(biz)+'</textarea>'+
 (preset?'<label class="field-label" for="customTask">What to write</label><textarea id="customTask">'+esc(preset)+'</textarea>':'<span class="field-label">Content type</span><div class="chip-row" id="typeChips"></div>')+
 '<button class="btn-primary" id="genBtn">Write my draft</button>'+
 '<p class="hint">Edit the draft into your own voice before posting — content that sounds like you performs better.</p>'+
 '<div class="result-box" id="resultBox" hidden></div>';
 if(!preset)renderTypeChips();
 warmUpAI();
 bindFooterLinks(document.getElementById('view-content'));
 document.getElementById('genBtn').onclick=function(){
  var b=document.getElementById('bizInput').value.trim(),box=document.getElementById('resultBox');
  if(!b){box.hidden=false;box.textContent='Tell me about your business first.';return;}
  var task=preset?document.getElementById('customTask').value:CONTENT_TYPES.find(function(c){return c.id===selectedType;}).prompt;
  if(findProfanity(b+' '+task)){box.hidden=false;blockSwearing(b+' '+task,box);return;}
  try{localStorage.setItem('sg_biz',b);}catch(e){}
  generate(b,task,box,document.getElementById('genBtn'));
 };
}
function renderTypeChips(){
 var el=document.getElementById('typeChips');if(!el)return;
 el.innerHTML=CONTENT_TYPES.map(function(c){return '<button class="chip '+(c.id===selectedType?'active':'')+'" data-id="'+c.id+'">'+c.label+'</button>';}).join('');
 el.querySelectorAll('.chip').forEach(function(c){c.onclick=function(){selectedType=c.dataset.id;renderTypeChips();};});
}
async function generate(biz,task,box,btn){
 box.hidden=false;box.textContent='Writing...';btn.disabled=true;
 try{
  await loadWorker();
  box.textContent=await workerModule.generateContent(biz,task,function(t){box.textContent=t;});
 }catch(e){box.textContent='Could not generate right now. Try again in a moment.';}
 btn.disabled=false;
}

/* ---------- AI mentor: photo attach helpers ---------- */
function photoNoticeSeen(){try{return localStorage.getItem('sg_photo_notice_seen')==='1';}catch(e){return true;}}
function markPhotoNoticeSeen(){try{localStorage.setItem('sg_photo_notice_seen','1');}catch(e){}}
function encodeAtQuality(canvas,qualities,resolve,reject){
 var q=qualities.shift();
 canvas.toBlob(function(blob){
  if(!blob){reject(new Error('Could not process that image. Try a different file.'));return;}
  var maxBytes=1.5*1024*1024;
  if(blob.size<=maxBytes){resolve(blob);return;}
  if(qualities.length===0){reject(new Error('This photo is too large even after compressing. Try a smaller or simpler photo.'));return;}
  encodeAtQuality(canvas,qualities,resolve,reject);
 },'image/jpeg',q);
}
function resizeImageFile(file){
 return new Promise(function(resolve,reject){
  if(!file||!file.type||file.type.indexOf('image/')!==0){reject(new Error('Please choose an image file.'));return;}
  var objectUrl=URL.createObjectURL(file);
  var img=new Image();
  img.onload=function(){
   URL.revokeObjectURL(objectUrl);
   var maxSide=768;
   var w=img.naturalWidth,h=img.naturalHeight;
   if(!w||!h){reject(new Error('Could not read that image. Try a different file.'));return;}
   var scale=Math.min(1,maxSide/Math.max(w,h));
   var tw=Math.max(1,Math.round(w*scale)),th=Math.max(1,Math.round(h*scale));
   var canvas=document.createElement('canvas');
   canvas.width=tw;canvas.height=th;
   canvas.getContext('2d').drawImage(img,0,0,tw,th);
   encodeAtQuality(canvas,[0.8,0.6,0.4],resolve,reject);
  };
  img.onerror=function(){URL.revokeObjectURL(objectUrl);reject(new Error('Could not read that image. Try a different file.'));};
  img.src=objectUrl;
 });
}
function blobToBase64(blob){
 return new Promise(function(resolve,reject){
  var reader=new FileReader();
  reader.onload=function(){resolve(String(reader.result).split(',')[1]||'');};
  reader.onerror=function(){reject(new Error('Could not process that image. Try a different file.'));};
  reader.readAsDataURL(blob);
 });
}
function clearAttachedPhoto(){
 if(chatAttachedImage&&chatAttachedImage.previewUrl){try{URL.revokeObjectURL(chatAttachedImage.previewUrl);}catch(e){}}
 chatAttachedImage=null;
}
function renderPhotoPreview(){
 var el=document.getElementById('photoPreviewRow');if(!el)return;
 if(!chatAttachedImage){el.innerHTML='';return;}
 el.innerHTML='<div class="photo-preview"><img src="'+esc(chatAttachedImage.previewUrl)+'" alt="Attached photo">'+
 '<button type="button" id="removePhotoBtn" aria-label="Remove photo">'+svg('<path d="M6 6l12 12M18 6L6 18"/>',14)+'</button></div>';
 document.getElementById('removePhotoBtn').onclick=function(){clearAttachedPhoto();renderPhotoPreview();};
}

/* ---------- AI mentor ---------- */
const MENTOR_STARTERS=['How do I find my first client?','How much money do I need to start?','How do I market with no budget?','Nobody is buying — what now?'];
const MENTOR_FOLLOWUPS=['Give me an example','Make it simpler','Write the message for me'];
// The business and chapter this user is working on now, or null if they haven't started one.
function mentorContext(){
 var id=lastActivity&&lastActivity.businessId;
 var cat=DATA.find(function(c){return c.id===id;})||startedBusinesses()[0];
 if(!cat)return null;
 var info=continueChapterInfo(cat.id,chaptersCache[cat.id]);
 return {name:cat.name,number:info?info.index+1:null,title:info?info.chapter.title:''};
}
function mentorStarters(){
 var c=mentorContext(),own=[];
 if(c&&c.number)own.push('Help me with chapter '+c.number+': '+c.title);
 if(c)own.push('What do beginners get wrong in '+c.name+'?');
 return own.concat(MENTOR_STARTERS);
}
function renderAssistant(prefill){
 clearAttachedPhoto();
 var ctx=mentorContext();
 var noticeHtml='';
 if(!photoNoticeSeen()){
  noticeHtml='<p class="hint" id="photoNotice">Photos you attach are sent to an AI provider to get feedback. Don\'t send photos of faces, your school, your home, documents, or anything private, and never send nude, sexual or other NSFW photos.</p>';
  markPhotoNoticeSeen();
 }
 document.getElementById('view-assistant').innerHTML=
 '<div class="mentor-head"><span class="badge" style="background:#6C7BD1">'+svg(I.spark,19)+'</span>'+
  '<div class="mentor-title"><h1>AI mentor</h1><span class="muted-xs">'+(ctx?'On: '+esc(ctx.name)+(ctx.number?', chapter '+ctx.number:''):'Direct answers, no promises')+'</span></div>'+
  '<button type="button" class="pill" id="newChatBtn">New chat</button></div>'+
 '<div id="mentorIntro"><p class="muted-sm" style="margin-bottom:12px">Ask anything about your business, or start with one of these:</p>'+
  '<div class="chip-row" id="sugChips">'+mentorStarters().map(function(s){return '<button type="button" class="chip">'+esc(s)+'</button>';}).join('')+'</div>'+
  '<p class="hint">'+esc(consentNotice('aiTools','What you type here is sent to an AI provider to generate a reply. This includes any photos you attach. Do not enter personal, financial, or confidential information. Sexually explicit or NSFW content is not allowed, in what you send or in what you ask for. AI responses can be wrong — check anything important before acting on it.'))+' '+aupLinkHTML()+'</p></div>'+
 '<div class="chat-log" id="chatLog" aria-live="polite"></div>'+
 '<div class="chip-row" id="followChips"></div>'+
 noticeHtml+
 '<div class="mentor-composer" id="mentorComposer">'+
  '<p class="hint" id="photoErrorHint"></p>'+
  '<div id="photoPreviewRow"></div>'+
  '<div class="chat-input-row">'+
   '<button type="button" class="attach-btn" id="attachBtn" aria-label="Attach a photo">'+svg(I.cam,19)+'</button>'+
   '<input type="file" accept="image/*" id="photoInput" hidden>'+
   '<textarea id="chatInput" rows="1" aria-label="Message the mentor" placeholder="Ask anything...">'+esc(prefill||'')+'</textarea>'+
   '<button class="send-btn" id="sendBtn" aria-label="Send">'+svg('<path d="M4 20l16-8-16-8 3 8-3 8z"/>',18)+'</button>'+
  '</div>'+
  '<p class="mentor-note">Your messages'+(ctx?' and current chapter':'')+' go to Google\'s Gemini. AI can be wrong. Don\'t share personal details. <span class="link" data-legal="aup">Rules</span></p>'+
 '</div>';
 renderChatLog();
 renderPhotoPreview();
 warmUpAI();
 bindFooterLinks(document.getElementById('view-assistant'));
 bindAskChips('sugChips');
 document.getElementById('sendBtn').onclick=function(){sendChat();};
 document.getElementById('sendBtn').disabled=chatBusy;
 document.getElementById('newChatBtn').onclick=newChat;
 var view=document.getElementById('view-assistant');
 view.ontouchmove=view.onwheel=function(){chatFollow=false;};
 document.getElementById('chatInput').oninput=growChatInput;
 // The view may still be hidden here, and a hidden box has no height to measure.
 requestAnimationFrame(growChatInput);
 document.getElementById('chatInput').onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendChat();}};
 document.getElementById('attachBtn').onclick=function(){document.getElementById('photoInput').click();};
 document.getElementById('photoInput').onchange=async function(e){
  var file=e.target.files&&e.target.files[0];
  e.target.value='';
  if(!file)return;
  var errEl=document.getElementById('photoErrorHint');errEl.textContent='';
  try{
   var blob=await resizeImageFile(file);
   var base64=await blobToBase64(blob);
   clearAttachedPhoto();
   chatAttachedImage={mimeType:'image/jpeg',data:base64,previewUrl:URL.createObjectURL(blob)};
   renderPhotoPreview();
  }catch(err){errEl.textContent=(err&&err.message)||'Could not use that photo. Try a different one.';}
 };
}
// Small, safe Markdown for mentor replies: the text is HTML-escaped first, then only
// **bold**, *italic*, headings and "- " / "* " / "1. " list lines are turned into markup.
function mentorMd(t){
 var lines=esc(t).split('\n'),out=[],list=null;
 function inline(x){return x.replace(/\*\*([^*\n]+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g,'$1<em>$2</em>').replace(/\*\*/g,'');}
 function close(){if(list){out.push('</'+list+'>');list=null;}}
 lines.forEach(function(l){
  var m;
  if((m=l.match(/^\s*[-*•]\s+(.*)$/))){if(list!=='ul'){close();out.push('<ul class="md-list">');list='ul';}out.push('<li>'+inline(m[1])+'</li>');}
  else if((m=l.match(/^\s*(\d+)[.)]\s+(.*)$/))){if(list!=='ol'){close();out.push('<ol class="md-list">');list='ol';}out.push('<li>'+inline(m[2])+'</li>');}
  else if((m=l.match(/^\s*#{1,6}\s+(.*)$/))){close();out.push('<p class="md-p"><strong>'+inline(m[1])+'</strong></p>');}
  else if(!l.trim()){close();}
  else{close();out.push('<p class="md-p">'+inline(l)+'</p>');}
 });
 close();return out.join('');
}
// A chip sends its own text. A draft or photo already waiting in the box is left alone.
function bindAskChips(id){
 document.querySelectorAll('#'+id+' .chip').forEach(function(c){c.onclick=function(){sendChat(c.textContent);};});
}
function growChatInput(){
 var el=document.getElementById('chatInput');if(!el)return;
 el.style.height='auto';if(el.scrollHeight)el.style.height=Math.min(el.scrollHeight+2,140)+'px';
}
function newChat(){
 chatHistory.forEach(function(m){if(m.photoPreview){try{URL.revokeObjectURL(m.photoPreview);}catch(e){}}});
 chatHistory=[];chatRun++;chatBusy=false;
 renderAssistant();window.scrollTo(0,0);
}
// Keeps the end of the answer above the writing box while it streams in, but never scrolls the
// start of the answer off the screen, and stops as soon as the user scrolls by hand.
function followAnswer(){
 var log=document.getElementById('chatLog'),box=document.getElementById('mentorComposer');
 if(!chatFollow||!log||!box||!log.lastElementChild||document.getElementById('view-assistant').hidden)return;
 var last=log.lastElementChild.getBoundingClientRect(),end=document.getElementById('followChips').getBoundingClientRect();
 var by=Math.min(Math.max(last.bottom,end.bottom)+12-box.getBoundingClientRect().top,last.top-14);
 if(by>0)window.scrollBy(0,by);
}
function renderChatLog(){
 var log=document.getElementById('chatLog');if(!log)return;
 log.innerHTML=chatHistory.map(function(m){
  var photoHtml=m.photoPreview?('<img src="'+esc(m.photoPreview)+'" alt="Attached photo" class="msg-photo">'):'';
  var body=m.content?(m.role==='user'?esc(m.content):mentorMd(m.content)):'';
  return '<div class="msg '+(m.role==='user'?'user':'bot')+'">'+photoHtml+body+'</div>';
 }).join('');
 var intro=document.getElementById('mentorIntro');if(intro)intro.hidden=chatHistory.length>0;
 var nc=document.getElementById('newChatBtn');if(nc)nc.hidden=!chatHistory.length;
 var last=chatHistory[chatHistory.length-1],fc=document.getElementById('followChips');
 if(fc){
  fc.innerHTML=(last&&last.answered)?MENTOR_FOLLOWUPS.map(function(t){return '<button type="button" class="chip follow">'+t+'</button>';}).join(''):'';
  bindAskChips('followChips');
 }
}
const MENTOR_MAX_CHARS=2000,MENTOR_MAX_TURNS=11;
let chatBusy=false,chatRun=0,chatFollow=true;
// What the mentor gets to read: the last few messages, not the whole chat. Shorter input is answered
// faster, and the Worker rejects more than 20 messages or anything over 2000 characters.
// The count is odd so that it starts and ends with a user message.
// The first one also says which business and chapter the user is on, so answers fit it.
function mentorTurns(){
 var turns=chatHistory.slice(0,-1).slice(-MENTOR_MAX_TURNS).map(function(m){return {role:m.role,content:String(m.content||'').slice(0,MENTOR_MAX_CHARS)};});
 var c=mentorContext();
 if(c&&turns.length){
  var line='(I am working on '+c.name+(c.number?', chapter '+c.number+': '+c.title:'')+'.)\n';
  if(line.length+turns[0].content.length<=MENTOR_MAX_CHARS)turns[0].content=line+turns[0].content;
 }
 return turns;
}
// Sends chipText if a suggestion was tapped, otherwise what is in the box (with its photo).
async function sendChat(chipText){
 if(chatBusy)return;
 var fromChip=typeof chipText==='string';
 var input=document.getElementById('chatInput'),text=fromChip?chipText:input.value.trim();
 var sentImage=fromChip?null:chatAttachedImage;
 if(!text&&!sentImage)return;
 var hint=document.getElementById('photoErrorHint');hint.textContent='';
 if(text.length>MENTOR_MAX_CHARS){hint.textContent='Keep it under '+MENTOR_MAX_CHARS+' characters.';return;}
 if(blockSwearing(text,hint))return;
 if(!fromChip){
  input.value='';growChatInput();
  chatAttachedImage=null; // ownership of previewUrl transfers to the chat-history entry below; don't revoke it
  renderPhotoPreview();
 }
 var run=++chatRun,last={role:'assistant',content:sentImage?'Looking at your photo...':'Thinking...'};
 chatHistory.push({role:'user',content:text,photoPreview:sentImage?sentImage.previewUrl:null},last);
 chatBusy=true;chatFollow=true;
 renderChatLog();followAnswer();
 document.getElementById('sendBtn').disabled=true;
 var answer='',ok=false;
 try{
  await loadWorker();
  var turns=mentorTurns();
  if(sentImage&&turns.length){turns[turns.length-1].image={mimeType:sentImage.mimeType,data:sentImage.data};}
  var pending=false;
  var paint=function(){
   pending=false;
   if(run!==chatRun||!chatBusy)return;
   var bubbles=document.querySelectorAll('#chatLog .msg.bot'),el=bubbles[bubbles.length-1];
   if(el){el.innerHTML=mentorMd(last.content);followAnswer();}
  };
  try{
   answer=await workerModule.mentorChatStream(turns,function(t){last.content=t;if(!pending){pending=true;requestAnimationFrame(paint);}});
  }catch(streamErr){
   // 401/400 are real answers (no plan, bad input); anything else: try the non-streaming route once.
   if(streamErr&&(streamErr.status===401||streamErr.status===400))throw streamErr;
   answer=await workerModule.mentorChat(turns);
  }
  ok=!!answer;
 }catch(e){answer=e&&e.message;}
 if(run!==chatRun)return; // "New chat" was tapped while waiting
 last.content=answer||'Could not answer right now. Try again in a moment.';
 last.answered=ok;
 chatBusy=false;
 renderChatLog();followAnswer();
 var btn=document.getElementById('sendBtn');if(btn)btn.disabled=false;
}

/* ---------- swear-word filter (js/profanity.js) ---------- */
// Returns true, and explains why under the field, when the text has a swear word in it.
function blockSwearing(text,hint){
 var w=findProfanity(text);
 if(w&&hint)hint.textContent='Please take out "'+w+'". Swearing is not allowed on Startlet.';
 return !!w;
}

/* ---------- feed ---------- */
let feedPosts=[],feedFilter='all',feedSearch='',feedSort='new',feedLoaded=false,feedUnsub=null,editingPostId=null;
let openReplies={},repliesCache={},replyUnsubs={};
function stopFeedWatch(){
 if(feedUnsub){try{feedUnsub();}catch(e){}feedUnsub=null;}
 feedLoaded=false;feedPosts=[];
 Object.keys(replyUnsubs).forEach(function(pid){try{replyUnsubs[pid]();}catch(e){}});
 replyUnsubs={};repliesCache={};openReplies={};editingPostId=null;
}
async function startFeedWatch(){
 if(feedUnsub)return;
 try{
  await loadFirestore();
  feedUnsub=firestoreModule.watchFeed(function(posts){
   feedPosts=posts;feedLoaded=true;renderFeedList();
  });
 }catch(e){
  var el=document.getElementById('feedList');
  if(el)el.innerHTML='<p class="hint">The feed is not available right now. Try again later.</p>';
 }
}
function renderFeed(){
 document.getElementById('view-feed').innerHTML=
 '<div class="hero"><h1 class="sm">Community feed</h1><p>What other people are building right now. Share progress, ask when you are stuck, and see that getting stuck is normal.</p></div>'+
 '<div class="panel warn"><p class="muted-sm">'+esc(consentNotice('feedPost','Posts are visible to everyone using the app. Never post your full name, phone number, address or payment details.'))+'</p></div>'+
 '<div id="composer"></div>'+
 '<h2 class="section-label">Filter</h2>'+
 '<label class="field-label" for="feedSearch">Search posts</label>'+
 '<input type="text" id="feedSearch" placeholder="Search the feed..." value="'+esc(feedSearch)+'">'+
 '<div class="chip-row" id="feedChips"></div>'+
 '<div class="chip-row"><button class="chip '+(feedSort==='new'?'active':'')+'" data-sort="new">Newest</button><button class="chip '+(feedSort==='top'?'active':'')+'" data-sort="top">Most cheered</button></div>'+
 '<div id="feedList"><p class="hint">Loading the feed...</p></div>';
 renderComposer();renderFeedChips();renderFeedList();
 document.getElementById('feedSearch').oninput=function(e){feedSearch=e.target.value;renderFeedList();};
 document.querySelectorAll('[data-sort]').forEach(function(c){c.onclick=function(){feedSort=c.dataset.sort;renderFeed();};});
 startFeedWatch();
}
function renderFeedChips(){
 var el=document.getElementById('feedChips');
 el.innerHTML='<button class="chip '+(feedFilter==='all'?'active':'')+'" data-f="all">All</button>'+
 DATA.map(function(c){return '<button class="chip '+(feedFilter===c.id?'active':'')+'" data-f="'+c.id+'">'+c.name+'</button>';}).join('');
 el.querySelectorAll('[data-f]').forEach(function(c){c.onclick=function(){feedFilter=c.dataset.f;renderFeedChips();renderFeedList();};});
}
function renderComposer(){
 document.getElementById('composer').innerHTML=
 '<div class="panel"><h4>Share your progress</h4>'+
 '<label class="field-label" for="postBiz">Business type</label><select id="postBiz">'+DATA.map(function(c){return '<option value="'+c.id+'">'+c.name+'</option>';}).join('')+'</select>'+
 '<label class="field-label" for="postMilestone">Milestone</label><select id="postMilestone">'+MILESTONES.map(function(m){return '<option>'+m+'</option>';}).join('')+'</select>'+
 '<label class="field-label" for="postText">What happened</label><textarea id="postText" placeholder="What worked this week, what did not, and where you are stuck"></textarea>'+
 '<button class="btn-primary" id="postBtn">Post to the feed</button><p class="hint" id="postHint"></p></div>';
 document.getElementById('postBtn').onclick=submitPost;
}
async function submitPost(){
 var hint=document.getElementById('postHint'),text=document.getElementById('postText').value.trim();
 if(text.length<5){hint.textContent='Write at least a sentence.';return;}
 if(text.length>1000){hint.textContent='Keep it under 1000 characters.';return;}
 if(blockSwearing(text,hint))return;
 var btn=document.getElementById('postBtn');btn.disabled=true;hint.textContent='Posting...';
 try{
  await loadFirestore();
  await firestoreModule.postToFeed({
   businessId:document.getElementById('postBiz').value,
   milestone:document.getElementById('postMilestone').value,
   text:text
  });
  document.getElementById('postText').value='';hint.textContent='Posted.';
 }catch(e){hint.textContent='Posting failed, try again.';}
 btn.disabled=false;
}
function cheerCount(p){return p.cheers?Object.keys(p.cheers).length:0;}
function renderFeedList(){
 var el=document.getElementById('feedList');if(!el)return;
 if(!feedLoaded){el.innerHTML='<p class="hint">Loading the feed...</p>';return;}
 var q=feedSearch.trim().toLowerCase();
 var list=feedPosts.filter(function(p){
  if(feedFilter!=='all'&&p.businessId!==feedFilter)return false;
  if(q&&(String(p.text)+' '+String(p.milestone)).toLowerCase().indexOf(q)===-1)return false;
  return true;});
 if(feedSort==='top')list=list.slice().sort(function(a,b){return cheerCount(b)-cheerCount(a);});
 if(!list.length){el.innerHTML='<p class="hint">No posts here yet. Be the first.</p>';return;}
 el.innerHTML=list.map(function(p){
  var cat=DATA.find(function(c){return c.id===p.businessId;})||{name:'General',color:'#6C7BD1'};
  var nm=safeDisplayName(p.authorName);
  var cheered=p.cheers&&currentUser&&p.cheers[currentUser.uid];
  var isAuthor=currentUser&&p.authorId===currentUser.uid;
  var isEditing=editingPostId===p._id;
  var rc=repliesCache[p._id];
  var replyLabel=rc?('Replies ('+rc.length+')'):'Replies';
  var bodyHtml=isEditing?
   ('<textarea id="editPostInput-'+p._id+'">'+esc(p.text)+'</textarea>'+
    '<p class="hint" id="editPostHint-'+p._id+'"></p>'+
    '<div class="row-links"><button type="button" class="btn-ghost" data-save-post="'+p._id+'">Save</button>'+
    '<button type="button" class="btn-ghost" data-cancel-edit-post="'+p._id+'">Cancel</button></div>')
   :('<p style="font-size:14px;margin:0 0 10px">'+esc(maskProfanity(p.text))+'</p>');
  var authorLineHtml=esc(nm)+(isAuthor&&!isEditing?
   ' · <span class="link" data-edit-post="'+p._id+'" role="button" tabindex="0">Edit</span>'+
   ' · <span class="link" data-delete-post="'+p._id+'" role="button" tabindex="0">Delete</span>':'');
  return '<div class="panel"><div class="post-top">'+
  '<span class="post-tag" style="background:'+cat.color+'">'+cat.name+'</span>'+
  '<span class="muted-xs">'+esc(p.milestone||'')+'</span>'+
  '<span class="muted-xs ml">'+timeAgo(p.createdAt)+'</span></div>'+
  bodyHtml+
  '<div class="post-foot"><span class="muted-xs">'+authorLineHtml+'</span>'+
  '<button class="pill cheer '+(cheered?'on':'')+'" data-cheer="'+p._id+'">🔥 '+cheerCount(p)+'</button></div>'+
  '<button type="button" class="pill" style="margin-top:8px" data-toggle-replies="'+p._id+'">'+replyLabel+'</button>'+
  '<div class="reply-thread" id="replyThread-'+p._id+'" '+(openReplies[p._id]?'':'hidden')+'>'+
   '<div id="replyList-'+p._id+'"></div>'+
   (currentUser?('<div class="reply-compose"><textarea id="replyInput-'+p._id+'" placeholder="Write a reply..."></textarea>'+
   '<button type="button" class="btn-ghost" data-send-reply="'+p._id+'">Reply</button></div>'+
   '<p class="hint" id="replyHint-'+p._id+'"></p>'):'')+
  '</div></div>';
 }).join('');
 el.querySelectorAll('[data-cheer]').forEach(function(b){b.onclick=function(){cheer(b.dataset.cheer);};});
 el.querySelectorAll('[data-toggle-replies]').forEach(function(b){b.onclick=function(){toggleReplies(b.dataset.toggleReplies);};});
 el.querySelectorAll('[data-send-reply]').forEach(function(b){b.onclick=function(){submitReply(b.dataset.sendReply);};});
 el.querySelectorAll('[data-edit-post]').forEach(function(b){b.onclick=function(){editingPostId=b.dataset.editPost;renderFeedList();};});
 el.querySelectorAll('[data-cancel-edit-post]').forEach(function(b){b.onclick=function(){editingPostId=null;renderFeedList();};});
 el.querySelectorAll('[data-save-post]').forEach(function(b){b.onclick=function(){savePostEdit(b.dataset.savePost);};});
 el.querySelectorAll('[data-delete-post]').forEach(function(b){b.onclick=function(){deletePostRow(b.dataset.deletePost);};});
 Object.keys(openReplies).forEach(function(pid){if(openReplies[pid])renderReplyList(pid);});
}
async function savePostEdit(postId){
 var input=document.getElementById('editPostInput-'+postId);if(!input)return;
 var hint=document.getElementById('editPostHint-'+postId);
 var text=input.value.trim();
 if(!text){if(hint)hint.textContent='Write something first.';return;}
 if(text.length>1000){if(hint)hint.textContent='Keep it under 1000 characters.';return;}
 if(blockSwearing(text,hint))return;
 var p=feedPosts.find(function(x){return x._id===postId;});
 try{await loadFirestore();await firestoreModule.editPost(postId,{text:text,milestone:p?p.milestone:''});}catch(e){if(hint)hint.textContent='Could not save — try again.';return;}
 editingPostId=null;renderFeedList();
}
async function deletePostRow(postId){
 try{await loadFirestore();await firestoreModule.deletePost(postId);}catch(e){}
}
async function cheer(id){
 if(!currentUser)return;
 var p=feedPosts.find(function(x){return x._id===id;});if(!p)return;
 try{
  await loadFirestore();
  await firestoreModule.toggleCheer(id,p.cheers);
 }catch(e){}
}
function toggleReplies(postId){
 openReplies[postId]=!openReplies[postId];
 if(openReplies[postId]&&!replyUnsubs[postId]){
  loadFirestore().then(function(){
   replyUnsubs[postId]=firestoreModule.watchReplies(postId,function(replies){
    repliesCache[postId]=replies;
    renderReplyList(postId);
    var pill=document.querySelector('[data-toggle-replies="'+postId+'"]');
    if(pill)pill.textContent='Replies ('+replies.length+')';
   });
  }).catch(function(){
   repliesCache[postId]=null;
   renderReplyList(postId);
  });
 }
 renderFeedList();
}
function renderReplyList(postId){
 var el=document.getElementById('replyList-'+postId);if(!el)return;
 var list=repliesCache[postId];
 if(list===undefined){el.innerHTML='<p class="hint">Loading replies...</p>';return;}
 if(list===null){el.innerHTML='<p class="hint">Replies are not available right now.</p>';return;}
 if(!list.length){el.innerHTML='<p class="hint">No replies yet.</p>';return;}
 el.innerHTML=list.map(function(r){
  var mine=currentUser&&r.authorId===currentUser.uid;
  return '<div class="reply-row"><b>'+esc(safeDisplayName(r.authorName))+'</b><span>'+esc(maskProfanity(r.text))+'</span>'+
  '<span class="muted-xs">'+timeAgo(r.createdAt)+'</span>'+
  (mine?'<span class="link" data-delete-reply="'+postId+'|'+r._id+'" role="button" tabindex="0">Delete</span>':'')+
  '</div>';
 }).join('');
 el.querySelectorAll('[data-delete-reply]').forEach(function(b){
  b.onclick=async function(){
   var parts=b.dataset.deleteReply.split('|');
   try{await loadFirestore();await firestoreModule.deleteReply(parts[0],parts[1]);}catch(e){}
  };
 });
}
async function submitReply(postId){
 var input=document.getElementById('replyInput-'+postId);if(!input)return;
 var hint=document.getElementById('replyHint-'+postId);
 var text=input.value.trim();
 if(!text)return;
 if(text.length>500){if(hint)hint.textContent='Keep it under 500 characters.';return;}
 if(blockSwearing(text,hint))return;
 input.value='';if(hint)hint.textContent='';
 try{await loadFirestore();await firestoreModule.postReply(postId,text);}catch(e){if(hint)hint.textContent='Could not post — try again.';}
}
function timeAgo(ts){
 if(!ts)return '';var m=Math.floor((Date.now()-ts)/60000);
 if(m<1)return 'just now';if(m<60)return m+'m ago';
 var h=Math.floor(m/60);if(h<24)return h+'h ago';
 return Math.floor(h/24)+'d ago';
}

/* ---------- leaderboard ---------- */
let leaderboardModule=null,leaderboardEntries=[],leaderboardLoaded=false,leaderboardUnsub=null,leaderboardSearch='';
let myLeaderboardEntries=[],myEntriesLoaded=false,myEntriesUnsub=null;
async function loadLeaderboard(){
 if(!leaderboardModule)leaderboardModule=await import('./leaderboard-integration.js');
 return leaderboardModule;
}
function stopLeaderboardWatch(){
 if(leaderboardUnsub){try{leaderboardUnsub();}catch(e){}leaderboardUnsub=null;}
 if(myEntriesUnsub){try{myEntriesUnsub();}catch(e){}myEntriesUnsub=null;}
 leaderboardLoaded=false;leaderboardEntries=[];
 myEntriesLoaded=false;myLeaderboardEntries=[];
}
function safeUrl(u){
 try{var p=new URL(u,window.location.href);if(p.protocol==='https:')return p.href;}catch(e){}
 return null;
}
async function startLeaderboardWatch(){
 if(leaderboardUnsub)return;
 try{
  await loadLeaderboard();
  leaderboardUnsub=leaderboardModule.watchLeaderboard(function(entries){
   leaderboardEntries=entries;leaderboardLoaded=true;renderLeaderboardList();
  });
 }catch(e){
  var el=document.getElementById('lbList');
  if(el)el.innerHTML='<p class="hint">The leaderboard is not available right now. Try again later.</p>';
 }
}
async function startMyEntriesWatch(){
 if(myEntriesUnsub||!currentUser)return;
 try{
  await loadLeaderboard();
  myEntriesUnsub=leaderboardModule.watchMyEntries(function(entries){
   myLeaderboardEntries=entries;myEntriesLoaded=true;renderMyEntries();
  });
 }catch(e){
  myEntriesLoaded=true;myLeaderboardEntries=[];renderMyEntries();
 }
}
function renderMyEntries(){
 var el=document.getElementById('lbMyEntries');if(!el)return;
 if(!currentUser||!myEntriesLoaded||!myLeaderboardEntries.length){el.innerHTML='';return;}
 el.innerHTML='<h2 class="section-label">Your entries</h2>'+myLeaderboardEntries.map(function(e){
  return '<div class="panel"><div class="post-top"><span class="muted-xs"><b>'+esc(e.businessName||'')+'</b></span>'+
  '<span class="muted-xs ml">'+esc(String(e.salesCount))+' sales</span></div>'+
  '<div class="row-links"><span class="pill" data-edit-entry="'+esc(e.businessId)+'" role="button" tabindex="0">Edit</span>'+
  '<span class="pill" data-delete-entry="'+esc(e.businessId)+'" role="button" tabindex="0">Delete</span></div></div>';
 }).join('');
 el.querySelectorAll('[data-edit-entry]').forEach(function(b){
  b.onclick=function(){
   var bizId=b.dataset.editEntry;
   var entry=myLeaderboardEntries.find(function(x){return x.businessId===bizId;});
   if(!entry)return;
   document.getElementById('lbBiz').value=bizId;
   document.getElementById('lbSales').value=entry.salesCount;
   document.getElementById('lbProof').value=entry.proofUrl||'';
   document.getElementById('lbBiz').scrollIntoView({behavior:'smooth',block:'center'});
  };
 });
 el.querySelectorAll('[data-delete-entry]').forEach(function(b){
  b.onclick=async function(){
   try{await loadLeaderboard();await leaderboardModule.deleteLeaderboardEntry(b.dataset.deleteEntry);}catch(e){}
  };
 });
}
function renderLeaderboardList(){
 var el=document.getElementById('lbList');if(!el)return;
 if(!leaderboardLoaded){el.innerHTML='<p class="hint">Loading...</p>';return;}
 if(!leaderboardEntries.length){el.innerHTML='<p class="hint">No entries yet. Be the first.</p>';return;}
 var q=leaderboardSearch.trim().toLowerCase();
 var list=leaderboardEntries.filter(function(e){
  return !q||(String(e.businessName||'')+' '+String(e.displayName||'')).toLowerCase().indexOf(q)>-1;
 });
 if(!list.length){el.innerHTML='<p class="hint">No entries match your search.</p>';return;}
 el.innerHTML=list.map(function(e){
  var i=leaderboardEntries.indexOf(e);
  var proof=safeUrl(e.proofUrl);
  var mine=currentUser&&e.ownerId===currentUser.uid;
  var cls='panel'+(i<3?' highlight':'')+(mine?' accent':'');
  return '<div class="'+cls+'"><div class="post-top">'+
  '<span class="post-tag" style="background:var(--accent)">#'+(i+1)+'</span>'+
  '<span class="muted-xs">'+esc(e.businessName||'')+'</span>'+
  (mine?'<span class="chip" style="padding:2px 8px;font-size:10.5px">Your entry</span>':'')+
  (proof?'<span class="chip" style="padding:2px 8px;font-size:10.5px">Proof linked</span>':'')+
  '<span class="muted-xs ml">self-reported</span></div>'+
  '<p style="font-size:14px;margin:0 0 6px"><b>'+esc(String(e.salesCount))+'</b> sales — '+esc(safeDisplayName(e.displayName))+'</p>'+
  (proof?'<a class="pill" target="_blank" rel="noopener noreferrer" href="'+esc(proof)+'">View store</a>':'')+
  '</div>';
 }).join('');
}
function renderLeaderboard(){
 document.getElementById('view-leaderboard').innerHTML=
 '<div class="hero"><h1 class="sm">Leaderboard</h1><p>Active businesses and reported sales. Every number here is <b>self-reported</b> by the person who entered it, not independently verified — treat it as a rough signal, not a certified fact.</p></div>'+
 '<div class="panel"><h4>Add or update an entry</h4>'+
  '<p class="hint">'+esc(consentNotice('leaderboard','Your entry — including your name, business type, reported sales figure and any link you provide — will be visible to all signed-in users. Sales figures are self-reported and are not verified by us.'))+'</p>'+
  '<label class="field-label" for="lbBiz">Business type</label>'+
  '<select id="lbBiz">'+DATA.map(function(c){return '<option value="'+c.id+'">'+c.name+'</option>';}).join('')+'</select>'+
  '<label class="field-label" for="lbSales">Sales so far (self-reported)</label>'+
  '<input type="number" id="lbSales" placeholder="Sales so far" min="0">'+
  '<label class="field-label" for="lbProof">Link to your store (optional, adds credibility)</label>'+
  '<input type="text" id="lbProof" placeholder="https://...">'+
  '<button class="btn-primary" id="lbSubmit">Save entry</button>'+
  '<p class="hint" id="lbHint"></p></div>'+
 '<div id="lbMyEntries"></div>'+
 '<label class="field-label" for="lbSearch">Search by business</label>'+
 '<input type="text" id="lbSearch" placeholder="Search the leaderboard..." value="'+esc(leaderboardSearch)+'">'+
 '<div id="lbList"><p class="hint">Loading...</p></div>';
 document.getElementById('lbSearch').oninput=function(e){leaderboardSearch=e.target.value;renderLeaderboardList();};
 document.getElementById('lbSubmit').onclick=async function(){
  var hint=document.getElementById('lbHint');
  var sales=parseInt(document.getElementById('lbSales').value,10);
  if(!Number.isFinite(sales)||sales<0||sales>1000000){hint.textContent='Enter a sales count between 0 and 1,000,000.';return;}
  var proofUrl=document.getElementById('lbProof').value.trim();
  if(proofUrl){
   if(proofUrl.length>300){hint.textContent='That link is too long (max 300 characters).';return;}
   if(!safeUrl(proofUrl)){hint.textContent='The store link must start with https://';return;}
  }
  var bizId=document.getElementById('lbBiz').value;
  var biz=DATA.find(function(c){return c.id===bizId;});
  hint.textContent='Saving...';
  try{
   await loadLeaderboard();
   await leaderboardModule.submitLeaderboardEntry({
    businessId:bizId,
    businessName:biz?biz.name:bizId,
    salesCount:sales,
    proofUrl:proofUrl
   });
   hint.textContent='Saved.';
  }catch(e){hint.textContent='Could not save — try again.';}
 };
 startLeaderboardWatch();
 startMyEntriesWatch();
}

/* ---------- init ---------- */
document.getElementById('backBtn').onclick=function(){go('home');};
document.getElementById('brandHome').onclick=function(){go('home');};
// If this page is restored from the browser's back/forward cache (e.g. the
// back button after signing out), force a full reload so the auth check
// re-runs instead of showing a stale DOM snapshot from before sign-out.
window.addEventListener('pageshow',function(e){if(e.persisted)location.reload();});
// A direct policy link (e.g. #acceptable-use) opens that page straight away, before
// sign-in finishes loading; openPendingHashView() re-opens it once the gate renders.
if(pendingHashView)openPublicView(pendingHashView);
window.addEventListener('hashchange',function(){var k=hashView();if(k)openPublicView(k);});
initAuth();
loadLegal().catch(function(){});
// Businesses with a real chapters JSON at public/data/<id>.json.
DATA.map(function(c){return c.id;}).forEach(function(id){
 loadChapters(id).then(function(ch){
  if(ch&&!document.getElementById('view-home').hidden)renderHome();
 });
});
