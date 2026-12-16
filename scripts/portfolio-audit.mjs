import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const data = JSON.parse(await readFile(new URL('../bot/projects.json', import.meta.url), 'utf8'));
const out = process.env.AUDIT_OUTPUT || 'portfolio-audit';
const allowedSites = new Set(['ssrjkk.github.io','dikmansdeli.ru','www.dikmansdeli.ru','wake-7k6.pages.dev','tippy-egi.pages.dev']);
const allowedLinks = new Set([...allowedSites,'github.com','raw.githubusercontent.com','t.me']);
await mkdir(out + '/desktop', { recursive: true });
await mkdir(out + '/mobile', { recursive: true });
const report = { capturedAt: new Date().toISOString(), catalogueCommit: process.env.GITHUB_SHA || null, projects: [], links: [] };
const seen = new Set();
const browser = await chromium.launch({ headless: true });
function allowedUrl(value, hosts) {
  const u = new URL(value);
  assert.equal(u.protocol, 'https:');
  assert.ok(hosts.has(u.hostname) && !u.username && !u.password && !u.port, 'Unexpected host or credentials');
  return u;
}
async function checkLink(url, kind) {
  if (seen.has(url)) return;
  seen.add(url);
  const row = { url, kind, status: null, result: 'unverified' };
  report.links.push(row);
  try {
    let current = allowedUrl(url, allowedLinks);
    for (let i = 0; i < 5; i++) {
      const res = await fetch(current, { redirect: 'manual', signal: AbortSignal.timeout(18000), headers: {'User-Agent':'SSRJKK portfolio link audit/1.0'} });
      row.status = res.status;
      const next = res.headers.get('location');
      await res.body?.cancel();
      if (res.status >= 300 && res.status < 400 && next) {
        current = allowedUrl(new URL(next,current).href,allowedLinks);
        continue;
      }
      row.result = res.ok ? 'http-ok' : [401,403,429].includes(res.status) ? 'access-limited' : 'http-error';
      row.finalUrl = current.href;
      return;
    }
    row.result = 'redirect-limit';
  } catch (e) { row.result = 'unverified'; row.detail = String(e).slice(0,200); }
}
try {
  for (const project of data.projects) {
    assert.match(project.name, /^[a-zA-Z0-9_.-]+$/);
    const row = { name: project.name, site: project.site, captures: [] };
    report.projects.push(row);
    if (project.site) {
      for (const [device, viewport] of [['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}]]) {
        const entry = { device, result: 'failed' };
        row.captures.push(entry);
        const context = await browser.newContext({ viewport, deviceScaleFactor:1, reducedMotion:'reduce', serviceWorkers:'block', locale:'ru-RU' });
        try {
          const page = await context.newPage();
          await context.route('**/*', route => {
            const req = route.request();
            const u = new URL(req.url());
            if (!['http:','https:','data:','blob:'].includes(u.protocol) || !['GET','HEAD'].includes(req.method())) return route.abort();
            if (req.isNavigationRequest() && !allowedSites.has(u.hostname)) return route.abort();
            if (/^(localhost|127\.|0\.|169\.254\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[)/.test(u.hostname)) return route.abort();
            return route.continue();
          });
          const res = await page.goto(allowedUrl(project.site,allowedSites).href,{waitUntil:'domcontentloaded',timeout:35000});
          entry.status = res?.status();
          entry.finalUrl = page.url();
          allowedUrl(page.url(),allowedSites);
          assert.ok(res && res.ok(), 'Navigation HTTP failure');
          await page.locator('body').waitFor({state:'visible',timeout:15000});
          await page.evaluate(async () => { await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,3000))]); });
          await page.waitForTimeout(900);
          const body = (await page.locator('body').innerText()).trim();
          entry.title = await page.title();
          assert.ok(body.length >= 80, 'Page has too little visible content');
          assert.doesNotMatch(entry.title, /^(404|403|500|502|503|site not found|page not found|access denied)/i);
          assert.doesNotMatch(body.slice(0,300), /^(404\s|there isn't a github pages site here|bad gateway|access denied)/i);
          entry.file = device+'/'+project.name+'.jpg';
          await page.screenshot({ path: out+'/'+entry.file, type:'jpeg',quality:86,animations:'disabled',timeout:15000 });
          entry.result = 'captured';
        } catch (e) { entry.detail = String(e).slice(0,250); }
        finally { await context.close(); }
      }
    }
    for (const [url,kind] of [[project.repo,'repository'],[project.shot,'previous-preview'],[project.bot,'telegram-link'],...(project.links || []).map(x=>[x.url,'documentation'])]) {
      if (url && !project.private || (url && project.private && kind !== 'repository' && kind !== 'documentation')) await checkLink(url,kind);
    }
  }
} finally {
  await browser.close();
  await writeFile(out+'/report.json',JSON.stringify(report,null,2)+'\n');
}
const bad = report.projects.flatMap(x=>x.captures.filter(c=>c.result!=='captured').map(c=>x.name+'/'+c.device));
const broken = report.links.filter(x=>x.result==='http-error');
console.log(JSON.stringify({projects:report.projects.length,captures:report.projects.flatMap(x=>x.captures).filter(x=>x.result==='captured').length,failedCaptures:bad,brokenLinks:broken,unverifiedLinks:report.links.filter(x=>!['http-ok','http-error'].includes(x.result)).length},null,2));
if (bad.length || broken.length) process.exitCode = 1;
