// Tests for the AI part of worker.js with a fake Gemini. Run: node scripts/worker.test.mjs
import assert from "node:assert";

const env = { GEMINI_API_KEY: "k", REQUIRE_SUBSCRIPTION: "false" };
const ORIGIN = "https://startlet.app";
let calls = [];
let gemini; // (model, body) => Response
globalThis.fetch = async (url, init) => {
  const model = String(url).match(/models\/([^:]+):/)[1];
  const body = JSON.parse(init.body);
  calls.push({ model, level: body.generationConfig.thinkingConfig?.thinkingLevel || null, body });
  return gemini(model, body, init.signal);
};
console.log = () => {}; console.error = () => {};
const say = (s) => process.stdout.write(s + "\n");
const sse = (...texts) => new Response(texts.map((t) => "data: " + JSON.stringify({ candidates: [{ content: { parts: [{ text: t }] } }] }) + "\n\n").join(""));

let n = 0, passed = 0, failed = 0;
async function test(name, fn) {
  calls = [];
  const worker = (await import("../worker.js?" + ++n)).default; // fresh module = fresh in-memory state
  const post = (path, body, method = "POST") => worker.fetch(new Request("https://w" + path, { method, headers: { Origin: ORIGIN }, body: method === "POST" ? JSON.stringify(body) : undefined }), env, {});
  try { await fn(post); passed++; say("  ok  " + name); } catch (e) { failed++; say("FAIL  " + name + "\n      " + e.message); }
}
const hi = { messages: [{ role: "user", content: "hi" }] };

await test("asks Gemini 3.5 Flash for minimal thinking and streams the answer", async (post) => {
  gemini = () => sse("Hello ", "there");
  assert.equal(await (await post("/mentor-stream", hi)).text(), "Hello there");
  assert.deepEqual(calls.map((c) => [c.model, c.level]), [["gemini-3.5-flash", "MINIMAL"]]);
});
await test("if a thinking level is rejected it steps down, and remembers", async (post) => {
  gemini = (m, b) => (b.generationConfig.thinkingConfig?.thinkingLevel === "MINIMAL" ? new Response("bad level", { status: 400 }) : sse("ok"));
  assert.equal(await (await post("/mentor-stream", hi)).text(), "ok");
  assert.equal(await (await post("/mentor-stream", hi)).text(), "ok");
  assert.deepEqual(calls.map((c) => c.level), ["MINIMAL", "LOW", "LOW"]);
});
await test("if no thinking level is accepted it still answers with the model's default", async (post) => {
  gemini = (m, b) => (b.generationConfig.thinkingConfig ? new Response("no", { status: 400 }) : sse("ok"));
  assert.equal(await (await post("/mentor-stream", hi)).text(), "ok");
  assert.deepEqual(calls.map((c) => [c.model, c.level]), [["gemini-3.5-flash", "MINIMAL"], ["gemini-3.5-flash", "LOW"], ["gemini-3.5-flash", null]]);
});
await test("a server error moves on to the next model without retrying levels", async (post) => {
  gemini = (m) => (m === "gemini-3.5-flash" ? new Response("overloaded", { status: 503 }) : sse("lite"));
  assert.equal(await (await post("/mentor-stream", hi)).text(), "lite");
  assert.deepEqual(calls.map((c) => c.model), ["gemini-3.5-flash", "gemini-3.1-flash-lite"]);
});
await test("a silent model is dropped after 4 seconds", async (post) => {
  gemini = (m, b, signal) => (m === "gemini-3.5-flash" ? new Promise((_, rej) => signal.addEventListener("abort", () => rej(Object.assign(new Error("x"), { name: "AbortError" })))) : sse("lite"));
  const t = Date.now();
  assert.equal(await (await post("/mentor-stream", hi)).text(), "lite");
  assert.ok(Date.now() - t < 4600, "took " + (Date.now() - t));
});
await test("/content-stream streams, /content and /mentor still answer in one piece", async (post) => {
  gemini = () => sse("draft");
  assert.equal(await (await post("/content-stream", { biz: "mugs", task: "bio" })).text(), "draft");
  gemini = () => Response.json({ candidates: [{ content: { parts: [{ text: "whole" }] } }] });
  assert.deepEqual(await (await post("/content", { biz: "mugs", task: "bio" })).json(), { text: "whole" });
  assert.deepEqual(await (await post("/mentor", hi)).json(), { text: "whole" });
});
await test("a long earlier answer no longer breaks the chat; a long question is still rejected", async (post) => {
  gemini = () => sse("ok");
  const long = "x".repeat(3000);
  assert.equal((await post("/mentor-stream", { messages: [{ role: "user", content: "a" }, { role: "assistant", content: long }, { role: "user", content: "b" }] })).status, 200);
  assert.equal((await post("/mentor-stream", { messages: [{ role: "user", content: long }] })).status, 400);
});
await test("a safety block gives the refusal text", async (post) => {
  gemini = () => new Response("data: " + JSON.stringify({ promptFeedback: { blockReason: "SAFETY" } }) + "\n\n");
  assert.match(await (await post("/mentor-stream", hi)).text(), /Acceptable Use Policy/);
});
await test("/warm answers, and the preflight can be cached", async (post) => {
  assert.deepEqual(await (await post("/warm", {})).json(), { ok: true });
  assert.equal((await post("/mentor-stream", null, "OPTIONS")).headers.get("Access-Control-Max-Age"), "86400");
});
await test("AI endpoints still need a signed-in user when a plan is required", async (post) => {
  delete env.REQUIRE_SUBSCRIPTION;
  try { for (const p of ["/warm", "/mentor-stream", "/content-stream"]) assert.equal((await post(p, hi)).status, 401, p); assert.equal(calls.length, 0); }
  finally { env.REQUIRE_SUBSCRIPTION = "false"; }
});
say(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
