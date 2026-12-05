// Playwright debug script for the GISM site.
// Usage: npm run debug:ui   (dev server must be running on :5173)

import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE_URL = 'http://localhost:5173/';
const SHOTS_DIR = 'debug-screens';
mkdirSync(SHOTS_DIR, { recursive: true });

const VIEWPORTS = [
  { name: 'mobile-375', width: 375, height: 667 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1280', width: 1280, height: 800 },
];

const SECTION_IDS = ['courses', 'gallery', 'team', 'pricing', 'contact'];

const issues = [];
const ok = (msg) => console.log(`  PASS  ${msg}`);
const fail = (msg) => {
  console.log(`  FAIL  ${msg}`);
  issues.push(msg);
};

const browser = await chromium.launch();

try {
  for (const vp of VIEWPORTS) {
    console.log(`\n========== ${vp.name} (${vp.width}x${vp.height}) ==========`);

    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
    });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('requestfailed', (req) =>
      failedRequests.push(`${req.method()} ${req.url()} — ${req.failure()?.errorText}`)
    );
    page.on('response', (res) => {
      if (res.status() >= 400) failedRequests.push(`HTTP ${res.status()} ${res.url()}`);
    });

    try {
      await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 30000 });

      // 1. Page load & title
      const title = await page.title();
      title ? ok(`頁面載入成功：「${title}」`) : fail('頁面標題為空');

      // 2. Runtime errors
      pageErrors.length
        ? fail(`JS 執行錯誤: ${pageErrors.join(' | ')}`)
        : ok('無 JS 執行錯誤 (pageerror)');
      consoleErrors.length
        ? fail(`Console 錯誤: ${consoleErrors.join(' | ')}`)
        : ok('無 console error');
      failedRequests.length
        ? fail(`失敗請求: ${failedRequests.join(' | ')}`)
        : ok('無失敗請求（CDN、字型等）');

      // 3. Horizontal overflow (responsive check)
      const overflowPx = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      overflowPx <= 1
        ? ok('無水平溢出（mobile-first 佈局正常）')
        : fail(`偵測到 ${overflowPx}px 水平溢出`);

      // 4. SEO / semantics
      const h1Count = await page.locator('h1').count();
      h1Count === 1
        ? ok('只有一個 <h1>（標題層級正確）')
        : fail(`發現 ${h1Count} 個 <h1>`);
      const metaDesc = await page
        .locator('meta[name="description"]')
        .getAttribute('content');
      metaDesc && metaDesc.length > 40
        ? ok('meta description 存在且夠長')
        : fail('meta description 缺失或太短');

      // 5. Anchor targets for nav links
      for (const id of SECTION_IDS) {
        const count = await page.locator(`#${id}`).count();
        count === 1 ? ok(`錨點 #${id} 存在`) : fail(`錨點 #${id} 缺失或重複`);
      }

      // 6. Full-page screenshot
      await page.screenshot({ path: `${SHOTS_DIR}/${vp.name}-full.png`, fullPage: true });
      ok(`全頁截圖 → ${SHOTS_DIR}/${vp.name}-full.png`);

      // 7. Mobile menu interaction (mobile only)
      if (vp.width === 375) {
        const burger = page.getByRole('button', { name: '開啟選單' });
        await burger.click();
        // 開啟後按鈕的無障礙名稱會切換為「關閉選單」
        const closeButton = page.getByRole('button', { name: '關閉選單' });
        const expanded = await closeButton.getAttribute('aria-expanded');
        expanded === 'true'
          ? ok('漢堡選單開啟（aria-expanded=true，名稱切換為「關閉選單」）')
          : fail('漢堡選單 aria-expanded 未更新');
        const mobileMenu = page.getByRole('navigation', { name: '流動版主選單' });
        await mobileMenu.getByRole('link', { name: '課程' }).click();
        await page.waitForTimeout(800);
        const hash = await page.evaluate(() => location.hash);
        hash === '#courses'
          ? ok('點擊「課程」正確導向 #courses')
          : fail(`導向失敗，目前 hash: ${hash}`);
        const resetCount = await page.getByRole('button', { name: '開啟選單' }).count();
        resetCount === 1
          ? ok('點選連結後選單自動收合')
          : fail('點選連結後選單未自動收合');
      }

      // 8. Registration form flow (desktop only)
      if (vp.width === 1280) {
        await page.locator('#contact').scrollIntoViewIfNeeded();
        await page.locator('#name').fill('測試同學');
        await page.locator('#email').fill('test@example.com');
        await page.locator('#course').selectOption({ index: 1 });
        await page.locator('#message').fill('Playwright 自動測試訊息。');
        await page.getByRole('button', { name: '立即報名' }).click();
        await page.getByText('報名成功！').waitFor({ timeout: 5000 });
        ok('報名表單提交成功，顯示成功訊息');
        await page.screenshot({ path: `${SHOTS_DIR}/form-success.png` });
        await page.getByRole('button', { name: '填寫另一份表格' }).click();
        await page.locator('#name').waitFor({ timeout: 3000 });
        ok('成功畫面可重設回空白表單');
      }
    } catch (err) {
      fail(`視窗 ${vp.name} 檢查中斷: ${err.message}`);
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}

console.log('\n==================== 總結 ====================');
if (issues.length === 0) {
  console.log('全部檢查通過，沒有發現問題。');
} else {
  console.log(`共發現 ${issues.length} 個問題:`);
  issues.forEach((i, idx) => console.log(`  ${idx + 1}. ${i}`));
}
process.exit(issues.length ? 1 : 0);
