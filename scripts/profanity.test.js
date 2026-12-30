#!/usr/bin/env node
// Tests for js/profanity.js. Run: node scripts/profanity.test.js
const fs = require('fs');
const path = require('path');
const { findProfanity, maskProfanity, safeDisplayName } = require('../js/profanity.js');

const BLOCK = ['fuck this', 'FUCK', 'motherfucker', 'bullshit', 'fuuuuck', 'fuuck', 'f*ck', 'f**k', 'f***', 'sh1t', 'sh!t', '$hit', '5hit', '@ss', 'a$$',
  'f.u.c.k', 'f u c k', 'f_u_c_k', 'f\u200buck', 'ｆｕｃｋ', 'you ass', 'asssss', 'bitches!', '(shit)', 'what a dick', 'c0ck', 'kill yourself', 'wtf',
  'בן זונה', 'הזונה', 'שרמוטה', 'יא שרמוטות', 'כוס אמק', 'כוסאמק', 'לך תזדיין', 'חרא של מוצר', 'על הזין', 'מניאק', 'זוֹנָה', 'זונההההה', 'ז.ו.נ.ה', 'ז ו נ ה', 'תתאבד',
  'сука', 'пиздец', 'хуй', 'شرموطة', 'hijo de puta', 'cabrón', 'Scheiße', 'putain', 'caralho'];
const ALLOW = ['', null, 'I passed my first class', 'assistant', 'glasses and grass', 'cocktail bar', 'Scunthorpe', 'shiitake mushrooms', 'shitake', 'Yamashita',
  'peacock', 'Galaxy A55 case', 'I sold 455 cases for $5!', 'Essex', 'analysis', 'therapist', 'Nigeria and Niger', 'cumulative', 'document', 'Dickson', 'hello!!!',
  'A, B, C', 'swanky', 'title', 'basss', '**bold** and *italic*', 'b*c', 'fire retardant spray', 'Moby', 'Hancock', 'if u can', 'raccoon', 'accumulate',
  'חנות מזונות', 'תזונה בריאה', 'הזין את הנתונים', 'כוס קפה', 'מתחת לשולחן', 'ביזיון', 'בזיון', 'חזיון', 'מזין', 'ארוחה מזינה', 'חראם', 'זיכיון', 'מוצר ראשון!!!',
  'страхуй', 'el cono', 'class A$AP', '10% off @startlet', 'C#', 'my email is a@b.com'];

let failed = 0;
function check(ok, label) { if (!ok) { failed++; console.log('FAIL  ' + label); } }
BLOCK.forEach((t) => check(findProfanity(t), 'should be blocked: ' + t));
ALLOW.forEach((t) => check(!findProfanity(t), 'should be allowed: ' + t + ' (matched ' + findProfanity(t) + ')'));
check(maskProfanity('what the fuck, nice shop') === 'what the ***, nice shop', 'mask one word: ' + maskProfanity('what the fuck, nice shop'));
check(maskProfanity('clean text') === 'clean text', 'mask leaves clean text alone');
check(maskProfanity('יא בן זונה אחד') === 'יא בן *** אחד', 'mask Hebrew');
check(safeDisplayName('Noa Levi') === 'Noa Levi' && safeDisplayName('Mr Shit') === 'Someone in the community', 'display names');

// None of the app's own texts may trip the filter (templates and chapters get sent to the AI tools).
const root = path.join(__dirname, '..');
const own = fs.readdirSync(path.join(root, 'public/data')).map((f) => 'public/data/' + f).concat(['js/data.js']);
own.forEach((f) => { const w = findProfanity(fs.readFileSync(path.join(root, f), 'utf8')); check(!w, f + ' contains ' + w); });

console.log((BLOCK.length + ALLOW.length + 4 + own.length - failed) + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
