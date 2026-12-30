// profanity.js
// Swear-word filter for everything users write: feed posts, replies, display names and AI prompts.
// Loaded as a plain script before logic.js, so these are globals:
//   findProfanity(text) -> the first offending word as typed, or null
//   maskProfanity(text) -> the text with offending words replaced by ***
//   safeDisplayName(name) -> a name that is OK to publish
//
// firestore.rules has a shorter version of the same list, so the filter can't be skipped by
// calling Firestore directly. Every word blocked there must also be blocked here, otherwise
// people get a generic "Posting failed" instead of an explanation.
// Tests: node scripts/profanity.test.js

// Blocked wherever they appear inside a word (fuck -> motherfucker, bullshit...).
const BAD_ROOTS=['fuck','shit','bitch','cunt','whore','nigger','nigga','faggot','asshole','arsehole','slut','porn',
 'dickhead','bastard','retard','пизд','ебать','шлюх','שרמוט','כוסאמק','כוסעמק','כוסאומו','شرموط','كسمك','arschloch','hurensohn','hijueputa'];

// Blocked only as whole words.
const BAD_WORDS=[
 // English
 'ass','asses','dumbass','jackass','arse','dick','dicks','cock','cocks','cocksucker','pussy','pussies','twat','twats','wank','wanker','wankers',
 'prick','pricks','fag','fags','kike','spic','chink','tranny','cum','cumming','fuk','fck','fcking','fuking','fuq','phuck','sht','btch','biatch',
 'wtf','stfu','gtfo','kys','milf','bollocks',
 // Hebrew (הזין, מזונות, תזונה, בזיון, כוס and תחת are normal words, so they are not here)
 'זונה','זונות','הזונה','הזונות','לזונה','לזונות','שזונה','וזונה','זין','לזיין','מזיין','מזיינת','מזיינים','זיינתי','תזדיין','תזדייני','תזדיינו',
 'להזדיין','מזדיין','זיון','זיונים','חרא','החרא','לחרא','בחרא','כחרא','חארה','מניאק','המניאק','מניאקים','מניאקית','שמוק','השמוק','פוסטמה','קוקסינל',
 'תתאבד','תתאבדי',
 // Arabic
 'كس','زبي','منيوك','عرص',
 // Russian
 'блять','блядь','бля','сука','суки','хуй','нахуй','хуйня','ебаный','мудак','пидор','пидорас',
 // Spanish, Portuguese
 'puta','putas','puto','putos','mierda','pendejo','cabron','joder','gilipollas','caralho','porra','merda','buceta','foder',
 // French, German
 'putain','pute','merde','connard','connasse','salope','encule','scheisse','scheiße','fotze','wichser','schlampe'];

// Phrases made of words that are fine on their own.
const BAD_PHRASES=[/על הזין/g,/כוס\s+(?:אמק|אמכ|אמא|אימא|אחותך|אומו)/g,/לך (?:תמות|למות)/g,/תמצו?ץ לי/g,/kill (?:yo)?ur ?self/g,/nique ta/g,/hijo de put[ao]/g];

// Normal words that happen to contain a root.
const OK_PARTS=/scunthorpe|shitake|shita(?![a-z])|retardan/g;

function normToken(s){
 return s.normalize('NFKC').toLowerCase().normalize('NFD').replace(/[\u200b-\u200f\u00ad\ufeff\u2060]|\p{M}/gu,'');
}
const BAD_ROOTS_N=BAD_ROOTS.map(normToken),BAD_WORDS_N=new Set(BAD_WORDS.map(normToken));
const LEET={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','@':'a','$':'s','!':'i'};
const TOKEN_RE=/[\p{L}\p{M}\p{N}@$!*#\u200b-\u200f\u00ad\ufeff\u2060]+/gu;
const SPACED_RE=/(?<![\p{L}\p{N}])\p{L}(?:[^\p{L}\p{N}]{1,2}\p{L}){2,}(?![\p{L}\p{N}])/gu;

function hasRoot(s){
 s=s.replace(OK_PARTS,' ');
 return BAD_ROOTS_N.some(function(r){return s.indexOf(r)>-1;});
}
function isBadWord(s){
 if(!s)return false;
 // fuuuuck, asssss: try the stretched letters as one and as two.
 return [s,s.replace(/(.)\1{2,}/gu,'$1'),s.replace(/(.)\1{2,}/gu,'$1$1')].some(function(v){return BAD_WORDS_N.has(v)||hasRoot(v);})||
  hasRoot(s.replace(/(.)\1+/gu,'$1'));
}
function isBadToken(raw){
 var t=normToken(raw),trimmed=t.replace(/^[!*#@$]+|[!*#@$]+$/g,'');
 if(isBadWord(trimmed))return true;
 // sh1t, @ss, a$$. Short words written with digits are skipped: "A55" is a phone, not a swear word.
 var plain=[t.replace(/^[!*#]+|[!*#]+$/g,''),trimmed].map(function(x){return x.replace(/[013457@$!]/g,function(c){return LEET[c];});});
 if(/\p{L}/u.test(t)&&/[013457@$!]/.test(t)&&!(/\d/.test(t)&&trimmed.length<4)&&plain.some(isBadWord))return true;
 // f*ck, sh#t, f***: hidden letters can be anything, so compare against the list by length.
 var m=t.replace(/^[*#]+/,''),letters=m.replace(/[*#]/g,'').length,hidden=m.length-letters;
 if(hidden&&/^\p{L}[\p{L}*#]*$/u.test(m)&&(letters>=2||hidden>=3)){
  var re=new RegExp('^'+m.replace(/[*#]/g,'.')+'$','u');
  if(BAD_ROOTS_N.some(function(r){return re.test(r);})||Array.from(BAD_WORDS_N).some(function(w){return re.test(w);}))return true;
 }
 return false;
}
// [start, end] positions of every offending word in the original text.
function profanityRanges(text){
 var s=String(text==null?'':text),out=[],m;
 TOKEN_RE.lastIndex=0;
 while((m=TOKEN_RE.exec(s)))if(isBadToken(m[0]))out.push([m.index,m.index+m[0].length]);
 SPACED_RE.lastIndex=0;
 while((m=SPACED_RE.exec(s)))if(isBadWord(normToken(m[0]).replace(/[^\p{L}]/gu,'')))out.push([m.index,m.index+m[0].length]);
 var low=s.toLowerCase();
 if(low.length===s.length)BAD_PHRASES.forEach(function(re){re.lastIndex=0;while((m=re.exec(low)))out.push([m.index,m.index+m[0].length]);});
 return out.sort(function(a,b){return a[0]-b[0];});
}
function findProfanity(text){var r=profanityRanges(text)[0];return r?String(text).slice(r[0],r[1]):null;}
function maskProfanity(text){
 var s=String(text==null?'':text),out='',pos=0;
 profanityRanges(s).forEach(function(r){if(r[1]<=pos)return;out+=s.slice(pos,Math.max(pos,r[0]))+'***';pos=r[1];});
 return out+s.slice(pos);
}
function safeDisplayName(name){
 var n=String(name||'').trim().slice(0,50);
 return n&&!findProfanity(n)?n:'Someone in the community';
}
if(typeof module!=='undefined')module.exports={findProfanity:findProfanity,maskProfanity:maskProfanity,safeDisplayName:safeDisplayName};
