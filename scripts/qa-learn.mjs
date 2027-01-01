// Walks "It’s Not What You Think" on phone and desktop. npm run build, npx next start -p 4199, then:
//   node scripts/qa-learn.mjs [url] [path to axe.min.js]     (needs Playwright)
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2] ?? "http://localhost:4199", axe = process.argv[3] && readFileSync(process.argv[3], "utf8");
const out = process.env.OUT ?? "/tmp/qa-learn-rj"; mkdirSync(out, { recursive: true });
const bad = []; let n = 0;
const must = (ok, t) => { n++; if (!ok) bad.push(t); };
const b = await chromium.launch();
try {
  for (const [size, width, height] of [["phone", 390, 844], ["desk", 1440, 900]]) {
    const x = await b.newContext({ viewport: { width, height }, deviceScaleFactor: 2, permissions: ["clipboard-write"] });
    const p = await x.newPage(); p.setDefaultTimeout(8000);
    p.on("pageerror", (e) => bad.push(`${size} page error: ${e.message}`));
    p.on("console", (m) => m.type() === "error" && !/Failed to load|_vercel|ERR_/.test(m.text()) && bad.push(`${size} console: ${m.text()}`));
    const check = async (name) => {
      await p.waitForTimeout(1300);
      must(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 1, `${name} ${size}: too wide`);
      if (axe) { await p.evaluate(axe); for (const v of await p.evaluate(async () => (await axe.run(".ln", { runOnly: ["wcag2a", "wcag2aa", "wcag21aa"] })).violations.map((v) => `${v.id} ${v.nodes.slice(0, 2).map((n) => n.target).join(" | ")}`))) bad.push(`${name} ${size}: ${v}`); n++; }
      const small = await p.evaluate(() => [...document.querySelectorAll(".ln button,.ln a")].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 24 || r.width < 24); }).map((e) => e.textContent.slice(0, 30)));
      must(!small.length, `${name} ${size}: small targets ${small}`);
      await p.screenshot({ path: `${out}/${name}-${size}.png`, fullPage: true });
    };
    await p.goto(base + "/work"); await p.locator("footer").getByRole("link", { name: "It’s Not What You Think" }).click();
    await p.getByRole("heading", { level: 1, name: "It’s Not What You Think" }).waitFor(); await check("page");
    must(await p.locator(".ln-tile:visible").count() === 12, `${size}: twelve tiles first`); await p.getByRole("button", { name: /^Show all/ }).click(); must(await p.locator(".ln-tile:visible").count() === 23, `${size}: show all`);
    await p.locator(".ln-tile", { hasText: "checked business spreadsheets" }).click(); await p.waitForURL("**/spreadsheets"); await check("guess");
    await p.getByRole("button", { name: "94%" }).focus(); await p.keyboard.press("Enter"); await p.waitForTimeout(300);
    must(await p.locator(".ln-party").count() === 1, `${size}: no confetti`);
    must(await p.evaluate(() => document.activeElement.classList.contains("ln-result")), `${size}: the focus goes to the result`);
    await p.waitForTimeout(2600); must(await p.locator(".ln-party").count() === 0, `${size}: the confetti stays`); await check("answer");
    await p.getByRole("button", { name: "Save", exact: true }).click(); await p.getByRole("button", { name: "Send to a friend" }).click(); await p.getByText("Link copied").waitFor();
    await p.getByRole("link", { name: "Next one" }).click(); await p.waitForFunction(() => !location.pathname.endsWith("/spreadsheets")); n++;
    await p.getByRole("link", { name: "All cards" }).click(); await p.getByRole("button", { name: "Saved", exact: true }).click(); must(await p.locator(".ln-tile").count() === 1, `${size}: saved card is missing`);
    await p.reload(); must(await p.getByText("1 of 24").waitFor().then(() => true, () => false), `${size}: progress is lost after a reload`);
    await p.locator(".ln-top .ln-picks button, .ln-top .btn-primary").first().click(); must(await p.getByText("2 of 24").waitFor().then(() => true, () => false), `${size}: today's card doesn't count`);
    await p.emulateMedia({ reducedMotion: "reduce" }); await p.goto(base + "/learn-something/small-businesses"); await p.getByRole("button", { name: "About 8 in 10" }).click(); await p.waitForTimeout(150);
    must(await p.locator(".ln-party").count() === 0, `${size}: confetti with less motion`); must(await p.locator(".ln-big [aria-hidden]").innerText() === "36.2 million", `${size}: the number still counts with less motion`);
    await x.close();
  }
  const x = await b.newContext({ javaScriptEnabled: false }); const p = await x.newPage();
  await p.goto(base + "/learn-something/spreadsheets"); must(await p.locator(".ln-four li").nth(1).isVisible(), "no answer without JavaScript");
  must((await p.goto(base + "/learn-something/nope")).status() === 404, "an unknown card isn't a 404");
} catch (e) { bad.push(e.message); }
await b.close();
console.log(bad.length ? [...new Set(bad)].join("\n") : `Learn passes, ${n} checks`); process.exit(bad.length ? 1 : 0);
