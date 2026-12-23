const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const script = fs.readFileSync(path.join(root, "tracking.js"), "utf8");
const loaded = [];
const calls = [];
const listeners = [];
const window = { location: { href: "https://pre-jbl-boombox-4.vercel.app/" }, fbq: (...args) => calls.push(args) };
const document = {
  querySelector: () => null,
  createElement: () => ({ attributes: {}, setAttribute(key, value) { this.attributes[key] = value; } }),
  head: { appendChild: (element) => loaded.push(element) },
  addEventListener: (_, callback) => listeners.push(callback),
};
const context = vm.createContext({ window, document, URL });
vm.runInContext(script, context);
vm.runInContext(script, context);
assert.equal(window.pixelId, "6b2214dc2507c8a8676955f1");
assert.equal(loaded.length, 2, "Um único carregamento do pixel e do script de UTMs");
assert.equal(loaded[1].attributes["data-utmify-prevent-subids"], "");
assert.equal(calls.length, 0, "PageView pertence ao script oficial");
assert.equal(listeners.length, 1);
listeners[0]({ target: { closest: () => ({ href: "https://final-do-anodo-consumidor.vercel.app/produto/9909000023" }) } });
assert.equal(calls.length, 1);
assert.equal(calls[0][0], "trackCustom");
assert.equal(calls[0][1], "ProductClick");
assert.equal(calls[0][2].content_ids[0], "9909000023");
const files = [path.join(root, "index.html"), ...fs.readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
  .map((entry) => path.join(root, entry.name, "index.html")).filter((file) => fs.existsSync(file))];
for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  assert.equal((html.match(/src="\/tracking.js"/g) || []).length, 1, file);
  assert.ok(!html.includes('style="display:none"> comprar'), file);
  assert.ok(html.includes("destination.searchParams.append(key, value)"), "UTMs preservadas: " + file);
}
console.log(`${files.length} páginas: pixel único, UTMs preservadas e clique da pressel sem IC falso.`);
