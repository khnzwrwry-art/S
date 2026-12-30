#!/usr/bin/env node
// scripts/firestore-rules.test.js
// Tests for firestore.rules against the Firebase Local Emulator Suite.
// This never touches production data — it runs entirely against a local emulator.
//
// ---- ONE-TIME SETUP (in Cloud Shell) ----
//   cd ~/S
//   npm install --no-save @firebase/rules-unit-testing firebase
// (both packages are required — the test helpers come from the first, the
// doc/setDoc/... query functions this file calls come from the second)
//
// ---- RUN ----
//   firebase emulators:exec --only firestore "node scripts/firestore-rules.test.js"
// (emulators:exec starts the emulator, runs the command, then shuts the emulator down)

const fs = require('fs');
const path = require('path');
const assert = require('assert');
const {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails,
} = require('@firebase/rules-unit-testing');
const { doc, setDoc, getDoc, updateDoc, deleteDoc, collection, collectionGroup, addDoc, getDocs, query, where } = require('firebase/firestore');

const RULES_PATH = path.join(__dirname, '..', 'firestore.rules');

let passed = 0;
let failed = 0;

async function test(name, fn) {
  try {
    await fn();
    passed++;
    console.log('  ok  ' + name);
  } catch (e) {
    failed++;
    console.log('FAIL  ' + name);
    console.log('      ' + (e && e.message ? e.message : e));
  }
}

(async () => {
  const testEnv = await initializeTestEnvironment({
    projectId: 'startlet-rules-test',
    firestore: { rules: fs.readFileSync(RULES_PATH, 'utf8') },
  });

  const alice = testEnv.authenticatedContext('alice');
  const bob = testEnv.authenticatedContext('bob');
  const anon = testEnv.unauthenticatedContext();

  console.log('\n--- users/{uid} ---');

  await test('signed-out cannot read a user doc', async () => {
    await assertFails(getDoc(doc(anon.firestore(), 'users/alice')));
  });

  await test('alice can write her own valid user doc', async () => {
    await assertSucceeds(setDoc(doc(alice.firestore(), 'users/alice'), { streakCount: 3 }, { merge: true }));
  });

  await test('alice cannot write to bob\'s user doc', async () => {
    await assertFails(setDoc(doc(alice.firestore(), 'users/bob'), { streakCount: 3 }, { merge: true }));
  });

  await test('alice cannot write an unknown field to her own user doc', async () => {
    await assertFails(setDoc(doc(alice.firestore(), 'users/alice'), { isAdmin: true }, { merge: true }));
  });

  await test('alice cannot write a streakCount above the sanity cap', async () => {
    await assertFails(setDoc(doc(alice.firestore(), 'users/alice'), { streakCount: 999999 }, { merge: true }));
  });

  await test('bob cannot delete alice\'s user doc', async () => {
    await assertFails(deleteDoc(doc(bob.firestore(), 'users/alice')));
  });

  await test('alice CAN delete her own user doc (account deletion)', async () => {
    await assertSucceeds(deleteDoc(doc(alice.firestore(), 'users/alice')));
  });

  console.log('\n--- posts/{postId} ---');

  await test('signed-out cannot create a post', async () => {
    await assertFails(addDoc(collection(anon.firestore(), 'posts'), {
      authorId: 'anon', authorName: 'Anon', businessId: 'dropship', milestone: 'Just started',
      text: 'hi', cheers: {},
    }));
  });

  await test('alice can create her own post with createdAt as request.time', async () => {
    const { serverTimestamp } = require('firebase/firestore');
    await assertSucceeds(addDoc(collection(alice.firestore(), 'posts'), {
      authorId: 'alice', authorName: 'Alice', businessId: 'dropship', milestone: 'Just started',
      text: 'hello world', cheers: {}, createdAt: serverTimestamp(),
    }));
  });

  await test('alice cannot create a post impersonating bob', async () => {
    const { serverTimestamp } = require('firebase/firestore');
    await assertFails(addDoc(collection(alice.firestore(), 'posts'), {
      authorId: 'bob', authorName: 'Bob', businessId: 'dropship', milestone: 'Just started',
      text: 'hello world', cheers: {}, createdAt: serverTimestamp(),
    }));
  });

  await test('a post over 1000 characters is rejected', async () => {
    const { serverTimestamp } = require('firebase/firestore');
    await assertFails(addDoc(collection(alice.firestore(), 'posts'), {
      authorId: 'alice', authorName: 'Alice', businessId: 'dropship', milestone: 'Just started',
      text: 'x'.repeat(1001), cheers: {}, createdAt: serverTimestamp(),
    }));
  });

  await test('a post with a client-supplied createdAt (not request.time) is rejected', async () => {
    await assertFails(addDoc(collection(alice.firestore(), 'posts'), {
      authorId: 'alice', authorName: 'Alice', businessId: 'dropship', milestone: 'Just started',
      text: 'hello', cheers: {}, createdAt: Date.now(),
    }));
  });

  // Seed one real post as alice (bypassing rules) to test edit/delete/cheer permissions on it.
  let alicePostId;
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const { serverTimestamp } = require('firebase/firestore');
    const ref = await addDoc(collection(ctx.firestore(), 'posts'), {
      authorId: 'alice', authorName: 'Alice', businessId: 'dropship', milestone: 'Just started',
      text: 'seed post', cheers: {}, createdAt: serverTimestamp(),
    });
    alicePostId = ref.id;
  });

  await test('bob cannot edit alice\'s post text', async () => {
    await assertFails(updateDoc(doc(bob.firestore(), 'posts/' + alicePostId), { text: 'hacked' }));
  });

  await test('bob CAN toggle a cheer on alice\'s post', async () => {
    await assertSucceeds(updateDoc(doc(bob.firestore(), 'posts/' + alicePostId), { 'cheers.bob': true }));
  });

  await test('alice CAN edit her own post text', async () => {
    await assertSucceeds(updateDoc(doc(alice.firestore(), 'posts/' + alicePostId), { text: 'edited by alice' }));
  });

  await test('bob cannot delete alice\'s post', async () => {
    await assertFails(deleteDoc(doc(bob.firestore(), 'posts/' + alicePostId)));
  });

  await test('alice CAN delete her own post', async () => {
    await assertSucceeds(deleteDoc(doc(alice.firestore(), 'posts/' + alicePostId)));
  });

  console.log('\n--- swear-word filter ---');

  const { serverTimestamp: now } = require('firebase/firestore');
  const { findProfanity } = require('../js/profanity.js');
  const postAs = (over) => addDoc(collection(alice.firestore(), 'posts'), Object.assign({
    authorId: 'alice', authorName: 'Alice', businessId: 'dropship', milestone: 'Just started', text: 'hello', cheers: {}, createdAt: now(),
  }, over));
  for (const text of ['what the FUCK', 'line one\nthis is shit\nline three', 'you dick', 'בן זונה', 'יא שרמוטה', 'חרא', 'пиздец']) {
    await test('post rejected: ' + JSON.stringify(text), async () => {
      assert.ok(findProfanity(text), 'the app itself must block this too');
      await assertFails(postAs({ text }));
    });
  }
  for (const text of ['first class glasses', 'cocktail recipes in Scunthorpe... no, in Leeds', 'shiitake kits', 'חנות מזונות ותזונה', 'הזין את הנתונים בלי ביזיון', 'line one\nline two 🎉', 'x'.repeat(1000), 'א'.repeat(1000)]) {
    await test('post allowed: ' + JSON.stringify(text.slice(0, 50)), async () => { await assertSucceeds(postAs({ text })); });
  }
  await test('a swear word in the author name is rejected', async () => { await assertFails(postAs({ authorName: 'Mr Shit' })); });
  await test('a swear word in the milestone is rejected', async () => { await assertFails(postAs({ milestone: 'fuck' })); });

  let dirtyId;
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    dirtyId = (await addDoc(collection(ctx.firestore(), 'posts'), {
      authorId: 'alice', authorName: 'Shit Shop', businessId: 'dropship', milestone: 'Just started', text: 'old shit post', cheers: {}, createdAt: now(),
    })).id;
  });
  const dirty = (who) => doc(who.firestore(), 'posts/' + dirtyId);
  await test('an old post with swearing can still get cheers', async () => { await assertSucceeds(updateDoc(dirty(bob), { 'cheers.bob': true })); });
  await test('editing a post to add swearing is rejected', async () => { await assertFails(updateDoc(dirty(alice), { text: 'more shit' })); });
  await test('an old post with swearing can be cleaned up by its author', async () => { await assertSucceeds(updateDoc(dirty(alice), { text: 'all clean' })); });
  await test('an old post with swearing can be deleted by its author', async () => { await assertSucceeds(deleteDoc(dirty(alice))); });
  await test('a leaderboard name with swearing is rejected', async () => {
    await assertFails(setDoc(doc(alice.firestore(), 'leaderboard/alice_social'), {
      ownerId: 'alice', displayName: 'Fuck Inc', businessId: 'social', businessName: 'Social', salesCount: 1, proofUrl: null, selfReported: true,
    }));
  });

  console.log('\n--- posts/{postId}/replies/{replyId} ---');

  let replyHostPostId;
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const { serverTimestamp } = require('firebase/firestore');
    const ref = await addDoc(collection(ctx.firestore(), 'posts'), {
      authorId: 'alice', authorName: 'Alice', businessId: 'dropship', milestone: 'Just started',
      text: 'host post for replies', cheers: {}, createdAt: serverTimestamp(),
    });
    replyHostPostId = ref.id;
  });

  await test('bob can reply to alice\'s post', async () => {
    const { serverTimestamp } = require('firebase/firestore');
    await assertSucceeds(addDoc(collection(bob.firestore(), 'posts/' + replyHostPostId + '/replies'), {
      authorId: 'bob', authorName: 'Bob', text: 'nice!', createdAt: serverTimestamp(),
    }));
  });

  await test('a reply with swearing is rejected', async () => {
    await assertFails(addDoc(collection(bob.firestore(), 'posts/' + replyHostPostId + '/replies'), {
      authorId: 'bob', authorName: 'Bob', text: 'this is bullshit', createdAt: now(),
    }));
  });

  await test('a reply over 500 characters is rejected', async () => {
    const { serverTimestamp } = require('firebase/firestore');
    await assertFails(addDoc(collection(bob.firestore(), 'posts/' + replyHostPostId + '/replies'), {
      authorId: 'bob', authorName: 'Bob', text: 'x'.repeat(501), createdAt: serverTimestamp(),
    }));
  });

  let bobReplyId;
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const { serverTimestamp } = require('firebase/firestore');
    const ref = await addDoc(collection(ctx.firestore(), 'posts/' + replyHostPostId + '/replies'), {
      authorId: 'bob', authorName: 'Bob', text: 'seed reply', createdAt: serverTimestamp(),
    });
    bobReplyId = ref.id;
  });

  await test('replies cannot be edited, even by their own author', async () => {
    await assertFails(updateDoc(doc(bob.firestore(), 'posts/' + replyHostPostId + '/replies/' + bobReplyId), { text: 'edited' }));
  });

  await test('alice cannot delete bob\'s reply', async () => {
    await assertFails(deleteDoc(doc(alice.firestore(), 'posts/' + replyHostPostId + '/replies/' + bobReplyId)));
  });

  await test('bob CAN delete his own reply', async () => {
    await assertSucceeds(deleteDoc(doc(bob.firestore(), 'posts/' + replyHostPostId + '/replies/' + bobReplyId)));
  });

  // This is exactly what account deletion needs: finding every reply a user has
  // ever left, across any post, in one query — not just the replies under one
  // known post. A plain nested `match /posts/{postId} { match /replies/{r} {...} } }`
  // does NOT cover this query shape (only direct subcollection access does), so
  // this is the regression test for that exact bug.
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const { serverTimestamp } = require('firebase/firestore');
    await addDoc(collection(ctx.firestore(), 'posts/' + replyHostPostId + '/replies'), {
      authorId: 'bob', authorName: 'Bob', text: 'another reply', createdAt: serverTimestamp(),
    });
  });

  await test('bob can find and delete his own reply via a collection-group query', async () => {
    const snap = await assertSucceeds(
      getDocs(query(collectionGroup(bob.firestore(), 'replies'), where('authorId', '==', 'bob')))
    );
    assert.ok(snap.docs.length > 0, 'expected the collection-group query to find at least one reply');
    for (const d of snap.docs) {
      await assertSucceeds(deleteDoc(d.ref));
    }
  });

  console.log('\n--- checklist, blocked people, hidden posts ---');

  const mine = (data) => setDoc(doc(alice.firestore(), 'users/alice'), data, { merge: true });
  await test('alice can save her checklist, blocked people and hidden posts', async () => {
    await assertSucceeds(mine({ todos: [{ text: 'Call the shop', done: false }], blockedUsers: { bob: 'Bob' }, hiddenPosts: ['p1'] }));
  });
  await test('a checklist over 50 items is rejected', async () => { await assertFails(mine({ todos: Array(51).fill({ text: 'x', done: false }) })); });
  await test('blockedUsers must be a map', async () => { await assertFails(mine({ blockedUsers: 'bob' })); });
  await test('bob cannot see who alice blocked', async () => { await assertFails(getDoc(doc(bob.firestore(), 'users/alice'))); });

  console.log('\n--- reports ---');

  let rReply;
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    await setDoc(doc(ctx.firestore(), 'posts/rp'), { authorId: 'bob', authorName: 'Bob', businessId: 'pod', milestone: 'x', text: 'bad post', cheers: {}, createdAt: now() });
    await setDoc(doc(ctx.firestore(), 'posts/own'), { authorId: 'alice', authorName: 'Alice', businessId: 'pod', milestone: 'x', text: 'my post', cheers: {}, createdAt: now() });
    rReply = 'rr';
    await setDoc(doc(ctx.firestore(), 'posts/own/replies/rr'), { authorId: 'bob', authorName: 'Bob', text: 'bad reply', createdAt: now() });
  });
  const report = (id, over) => setDoc(doc(alice.firestore(), 'reports/' + id), Object.assign({
    reporterId: 'alice', postId: 'rp', replyId: null, authorId: 'bob', text: 'bad post', reason: 'bullying', createdAt: now(),
  }, over));
  await test('a report with words that are not in the post is rejected', async () => { await assertFails(report('alice_rp', { text: 'something he never wrote' })); });
  await test('a report naming the wrong author is rejected', async () => { await assertFails(report('alice_rp', { authorId: 'carol' })); });
  await test('a report with an unknown reason is rejected', async () => { await assertFails(report('alice_rp', { reason: 'boring' })); });
  await test('a report in someone else\'s name is rejected', async () => { await assertFails(report('carol_rp', { reporterId: 'carol' })); });
  await test('a report about a post that does not exist is rejected', async () => { await assertFails(report('alice_nope', { postId: 'nope' })); });
  await test('alice cannot report herself', async () => { await assertFails(report('alice_own', { postId: 'own', authorId: 'alice', text: 'my post' })); });
  await test('alice can report bob\'s post', async () => { await assertSucceeds(report('alice_rp')); });
  await test('alice cannot change a report or send it twice', async () => { await assertFails(report('alice_rp', { reason: 'scam' })); });
  await test('alice can report bob\'s reply', async () => { await assertSucceeds(report('alice_' + rReply, { postId: 'own', replyId: rReply, text: 'bad reply' })); });
  await test('signed-out visitors cannot report', async () => { await assertFails(setDoc(doc(anon.firestore(), 'reports/x_rp'), { reporterId: 'x' })); });
  await test('bob cannot read or delete a report about him, or list reports', async () => {
    await assertFails(getDoc(doc(bob.firestore(), 'reports/alice_rp')));
    await assertFails(deleteDoc(doc(bob.firestore(), 'reports/alice_rp')));
    await assertFails(getDocs(collection(bob.firestore(), 'reports')));
  });
  await test('alice can find and delete her own reports (export and account deletion)', async () => {
    const snap = await assertSucceeds(getDocs(query(collection(alice.firestore(), 'reports'), where('reporterId', '==', 'alice'))));
    assert.equal(snap.docs.length, 2);
    for (const d of snap.docs) await assertSucceeds(deleteDoc(d.ref));
  });

  console.log('\n--- leaderboard/{uid}_{businessId} ---');

  await test('alice can create her own leaderboard entry with the correct doc id', async () => {
    await assertSucceeds(setDoc(doc(alice.firestore(), 'leaderboard/alice_dropship'), {
      ownerId: 'alice', displayName: 'Alice', businessId: 'dropship', businessName: 'Dropshipping',
      salesCount: 10, proofUrl: 'https://example.com/store', selfReported: true,
    }));
  });

  await test('alice cannot create an entry under a doc id pretending to be bob', async () => {
    await assertFails(setDoc(doc(alice.firestore(), 'leaderboard/bob_dropship'), {
      ownerId: 'alice', displayName: 'Alice', businessId: 'dropship', businessName: 'Dropshipping',
      salesCount: 10, proofUrl: null, selfReported: true,
    }));
  });

  await test('a sales count above 1,000,000 is rejected', async () => {
    await assertFails(setDoc(doc(alice.firestore(), 'leaderboard/alice_affiliate'), {
      ownerId: 'alice', displayName: 'Alice', businessId: 'affiliate', businessName: 'Affiliate Marketing',
      salesCount: 2000000, proofUrl: null, selfReported: true,
    }));
  });

  await test('a non-https proof link is rejected', async () => {
    await assertFails(setDoc(doc(alice.firestore(), 'leaderboard/alice_pod'), {
      ownerId: 'alice', displayName: 'Alice', businessId: 'pod', businessName: 'Print on Demand',
      salesCount: 5, proofUrl: 'javascript:alert(1)', selfReported: true,
    }));
  });

  await test('bob cannot update alice\'s leaderboard entry', async () => {
    await assertFails(setDoc(doc(bob.firestore(), 'leaderboard/alice_dropship'), {
      ownerId: 'alice', displayName: 'Alice', businessId: 'dropship', businessName: 'Dropshipping',
      salesCount: 999999999, proofUrl: null, selfReported: true,
    }));
  });

  await testEnv.cleanup();

  console.log('\n' + passed + ' passed, ' + failed + ' failed\n');
  if (failed > 0) process.exit(1);
})().catch((e) => {
  console.error('Test run crashed:', e);
  process.exit(1);
});
