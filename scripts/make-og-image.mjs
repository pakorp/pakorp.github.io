// Renders the link-preview image (static/og-image.png, 1200x630) that LinkedIn, Slack, Discord and
// iMessage show when the site is shared. It uses the site's own header colours and fonts and the
// text in src/lib/data/data.ts, so rerun it when the name, title or homelab tags change:
//   node scripts/make-og-image.mjs
// The PNG is committed; the build does not run this. Needs Chromium (`npx playwright install chromium`).
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import { personalInfo } from '#lib/data/data.ts';
import { SITE_URL } from '#lib/site.ts';

const { name, title, subtitle } = personalInfo.basic;
const tags = personalInfo.homelabProject.tags.slice(0, 4);
const font = (pkg, file) =>
	readFileSync(
		join(process.cwd(), 'node_modules/@fontsource-variable', pkg, 'files', file)
	).toString('base64');
const escape = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Inter; font-weight: 100 900;
  src: url(data:font/woff2;base64,${font('inter', 'inter-latin-wght-normal.woff2')}) format('woff2'); }
@font-face { font-family: JetBrains; font-weight: 100 800;
  src: url(data:font/woff2;base64,${font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2')}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; font-family: Inter, sans-serif; color: white; overflow: hidden;
  background: linear-gradient(135deg, #0f172a, #18181b 55%, #0f172a); position: relative; }
.dots { position: absolute; inset: 0; opacity: .1;
  background-image: radial-gradient(circle at 2px 2px, rgba(255,255,255,.15) 1px, transparent 0); background-size: 40px 40px; }
header { position: relative; height: 104px; display: flex; align-items: center; gap: 20px; padding: 0 72px;
  background: linear-gradient(90deg, #06b6d4, #3b82f6); border-bottom: 8px solid #818cf8; }
.pk { width: 52px; height: 52px; border-radius: 12px; display: grid; place-items: center; background: rgba(255,255,255,.2);
  box-shadow: 0 0 0 2px rgba(255,255,255,.4); font: 700 22px JetBrains, monospace; }
header b { font-size: 34px; }
main { position: relative; padding: 78px 72px 0; }
.bar { position: absolute; left: 72px; top: 84px; width: 12px; height: 150px; border-radius: 6px;
  background: linear-gradient(#3b82f6, #6366f1); }
h1 { font-size: 132px; line-height: 1; font-weight: 800; letter-spacing: -3px; padding-left: 44px; }
.title { margin: 22px 0 0 44px; font-size: 52px; font-weight: 700; color: #67e8f9; }
.sub { margin: 14px 0 0 44px; font-size: 32px; color: #9ca3af; }
footer { position: absolute; left: 72px; right: 72px; bottom: 48px; display: flex; justify-content: space-between; align-items: center; }
.host { font: 700 32px JetBrains, monospace; color: #67e8f9; }
.tags { display: flex; gap: 12px; }
.tags span { padding: 8px 18px; border-radius: 999px; font-size: 24px; font-weight: 600; color: #cffafe;
  background: rgba(34,211,238,.15); border: 2px solid rgba(103,232,249,.4); }
</style>
<div class="dots"></div>
<header><div class="pk">PK</div><b>${escape(name)}</b></header>
<main><div class="bar"></div><h1>${escape(name)}</h1>
<p class="title">${escape(title)}</p><p class="sub">${escape(subtitle)}</p></main>
<footer><span class="host">${escape(new URL(SITE_URL).host)}</span>
<div class="tags">${tags.map((t) => `<span>${escape(t)}</span>`).join('')}</div></footer>`;

const browser = await chromium.launch();
try {
	const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
	await page.setContent(html, { waitUntil: 'load' });
	await page.evaluate(() => document.fonts.ready);
	const png = await page.screenshot({ type: 'png' });
	writeFileSync(join(process.cwd(), 'static', 'og-image.png'), png);
	console.log(`static/og-image.png (${Math.round(png.length / 1024)} KB)`);
} finally {
	await browser.close();
}
