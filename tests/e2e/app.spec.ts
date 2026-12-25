import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { questionById, surahs } from '../../src/content'

const goTo = async (page: Page, hash: string) => { await page.goto(`/#${hash}`); await page.evaluate(() => document.fonts.ready) }
const noSideScroll = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
const answer = async (page: Page, scope: string, id: string, right: boolean) => {
  const q = questionById.get(id)!.question
  const o = q.options.find((x) => (x.id === q.correct) === right)!
  await page.locator(scope).locator(`input[value=${o.id}]`).check({ force: true })
  await page.locator(scope).getByRole('button', { name: 'בדיקת התשובה' }).click()
}

test.beforeEach(({ page }) => { page.on('pageerror', (e) => { throw e }) })

test('בית: הסורות בסדר הלימוד והתחלת לימוד', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(page.locator('.shelf li strong')).toHaveText(['אל־פאתחה', 'אל־פיל', 'קוריש', 'יוסף', 'אל־אסראא', 'אל־כהף', 'מרים', 'טא־הא', 'הנביאים', 'אל־חג׳', 'אל־מואמנון', 'האור', 'אל־פרקאן', 'המשוררים', 'הנמלים', 'סיפור המעשה', 'העכביש', 'בני ביזנטיון', 'לקמאן', 'ההשתחוויה', 'המחנות', 'שבא', 'היוצר', 'יא־סין', 'הערוכים', 'צאד', 'החבורות', 'הסולח', 'המוצגים אחד אחד', 'המועצה', 'עיטורי הזהב', 'העשן', 'הכורעת ברך', 'גבעות החול', 'מוחמד', 'אל־חוג׳וראת', 'אל־פתח'])
  await page.getByRole('button', { name: 'להתחיל בסורת הפתיחה' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('אל־פאתחה')
  await page.getByRole('button', { name: /הלאה/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('שבח: מי הוא')
  await page.getByRole('button', { name: 'הסורות' }).click()
  await expect(page.getByRole('img', { name: 'הושלמו 1 מתוך 7 פרקים' })).toBeVisible()
})

test('חזרה למקום הקריאה אחרי רענון ומן הבית', async ({ page }) => {
  await goTo(page, 's49-2')
  const mark = page.getByRole('heading', { name: 'הסרטון מן האצטדיון' })
  await mark.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 200))
  await page.waitForTimeout(500)
  await page.reload()
  await expect.poll(async () => Math.round((await mark.boundingBox())!.y)).toBeGreaterThan(190)
  expect((await mark.boundingBox())!.y).toBeLessThan(210)
  await page.getByRole('button', { name: 'הסורות' }).click()
  await page.getByRole('button', { name: 'המשך קריאה: בררו את הדבר' }).click()
  await expect.poll(async () => Math.abs((await mark.boundingBox())!.y - 200)).toBeLessThan(12)
  await page.getByRole('button', { name: /הלאה/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('שלום בין אחים')
  expect(await page.evaluate(() => scrollY)).toBe(0)
})

test('תרגול: משוב לכל אפשרות נשמר אחרי פתיחת מקור ואחרי רענון', async ({ page }) => {
  await goTo(page, 's49-2')
  const scope = '.practice >> nth=0'
  await expect(page.locator(scope).getByRole('button', { name: 'בדיקת התשובה' })).toBeDisabled()
  await answer(page, scope, 'p49-2a', false)
  await expect(page.locator(scope).locator('.why')).toHaveCount(4)
  await expect(page.locator(scope).locator('.verdict')).toBeFocused()
  const source = page.locator(scope).getByRole('button', { name: /הערת רובין/ })
  await source.click()
  await expect(page.getByRole('dialog', { name: 'השליח שדיווח דיווח שווא' })).toBeVisible()
  await page.getByRole('dialog').getByRole('button', { name: 'לפסוק עצמו' }).click()
  await expect(page.getByRole('dialog', { name: 'סורה 49, פסוק 6' })).toBeVisible()
  await page.getByRole('button', { name: 'חזרה להערה הקודמת' }).click()
  await expect(page.getByRole('dialog', { name: 'השליח שדיווח דיווח שווא' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(source).toBeFocused()
  await expect(page.locator(scope).locator('.why')).toHaveCount(4)
  await page.reload()
  await expect(page.locator(scope).locator('.why')).toHaveCount(4)
  await page.locator(scope).getByRole('button', { name: 'ניסיון נוסף' }).click()
  await answer(page, scope, 'p49-2a', true)
  await expect(page.locator(scope).locator('.verdict')).toContainText('נכון')
})

test('מילים: כרטיס, שמירה, אזור אישי ומצבי תעתיק', async ({ page }) => {
  await goTo(page, 's49-2')
  await page.getByRole('button', { name: /^فَتَبَيَّنُوا/ }).click()
  const card = page.getByRole('dialog')
  await expect(card).toContainText('צורת מילון')
  await card.getByRole('button', { name: 'שמירת ״בררו היטב״ במילים שלי' }).click()
  await card.getByRole('button', { name: 'סגירה' }).click()

  const set = async (name: string) => {
    await page.getByRole('button', { name: /^תצוגה/ }).click()
    await page.locator('.segments label', { hasText: new RegExp(`^${name}$`) }).click()
    await page.keyboard.press('Escape')
  }
  const tr = page.locator('.words .translit')
  await expect(tr).toHaveCount(5)
  await set('מוסתר'); await expect(tr).toHaveCount(0)
  await set('בלחיצה'); await expect(tr).toHaveCount(0)
  await page.locator('.words').getByRole('button', { name: 'הצגת ההגייה' }).first().click()
  await expect(tr).toHaveCount(1)
  await set('מוצג'); await expect(tr).toHaveCount(5)

  await page.reload()
  await page.getByRole('button', { name: /^האזור האישי/ }).click()
  await expect(page.locator('.saved li')).toHaveCount(1)
  await page.getByRole('button', { name: 'חזרה: הסתרת הפירושים' }).click()
  await expect(page.locator('.saved-he')).toHaveCount(0)
  await page.getByRole('button', { name: 'מה הפירוש?' }).click()
  await expect(page.locator('.saved-he')).toHaveText('בררו היטב')
  await page.getByRole('button', { name: /^הסרת/ }).click()
  await expect(page.getByRole('heading', { name: 'עוד לא נשמרו מילים' })).toBeVisible()
})

test('מבחן: רענון באמצע, ציון, טעות לחזרה ותיקון שלה', async ({ page }) => {
  await goTo(page, 's49-exam')
  const exam = surahs.find((s) => s.num === 49)!.exam
  for (const [i, q] of exam.entries()) {
    await expect(page.locator('.exam')).toContainText(`שאלה ${i + 1} מתוך 8`)
    await answer(page, '.exam', q.id, i !== 2)
    if (i === 3) {
      await page.reload()
      await expect(page.locator('.exam .why')).toHaveCount(4)
    }
    await page.getByRole('button', { name: i < 7 ? 'לשאלה הבאה' : 'לסיכום המבחן' }).click()
  }
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('ענית נכון על 7 מתוך 8')
  await page.getByRole('button', { name: /^האזור האישי/ }).click()
  await page.getByRole('button', { name: 'טעויות (1)' }).click()
  await page.locator('.mistakes button').click()
  await answer(page, '.practice', exam[2]!.id, true)
  await page.getByRole('button', { name: 'הבנתי, להסיר מהטעויות' }).click()
  await expect(page.getByRole('heading', { name: 'אין טעויות לחזרה' })).toBeVisible()
})

// מחולק לחלקים שרצים במקביל. יחד הם עוברים על כל העמודים
const PARTS = 4
for (let part = 0; part < PARTS; part++) test(`כל העמודים, חלק ${part + 1} מתוך ${PARTS}: בלי גלילה לצדדים, ובלי בעיות נגישות בבהיר ובכהה`, async ({ page }) => {
  test.setTimeout(300_000)
  const pages = ['', 'me', 'about', ...surahs.flatMap((s) => ['intro', ...s.units.map((_, i) => i + 1), 'analyst', 'ending', 'exam'].map((p) => `s${s.num}-${p}`))].filter((_, i) => i % PARTS === part)
  await page.goto('/')
  await page.addStyleTag({ content: '*{animation:none!important;transition:none!important}' })
  for (const p of pages) {
    await page.evaluate((h) => { location.hash = h }, p)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true }))
    await noSideScroll(page)
    // סריקה מלאה לדוגמה אחת מכל סוג עמוד
    if (/^(|me|about|s49-(intro|2|exam)|s48-(1|6|analyst|ending)|s12-ending|s17-(1|ending|analyst)|s18-(3|ending|analyst)|s19-(4|ending|analyst)|s20-(3|ending|analyst)|s21-(6|ending|analyst)|s22-(4|ending|analyst)|s23-(5|ending|analyst)|s24-(8|ending|analyst)|s25-(7|ending|analyst)|s26-(12|ending|analyst)|s27-(5|ending|analyst)|s28-(8|ending|analyst)|s29-(4|ending|analyst)|s30-(3|ending|analyst)|s31-(4|ending|analyst)|s32-(3|ending|analyst)|s33-(4|ending|analyst)|s34-(3|ending|analyst)|s35-(3|ending|analyst)|s36-(3|ending|analyst)|s37-(6|ending|analyst)|s38-(2|ending|analyst)|s39-(6|ending|analyst)|s40-(3|ending|analyst)|s41-(4|ending|analyst)|s42-(5|ending|analyst)|s43-(6|ending|analyst)|s44-(4|ending|analyst)|s45-(5|ending|analyst)|s46-(4|ending|analyst)|s47-(5|ending|analyst)|s105-1)$/.test(p)) for (const scheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: scheme })
      const { violations } = await new AxeBuilder({ page }).analyze()
      expect(violations.map((v) => `${p} ${scheme} ${v.id}: ${v.nodes[0]?.html} ${v.nodes[0]?.failureSummary}`)).toEqual([])
    }
  }
})

test('חלונית: ניגודיות, גבולות ולחצנים בגודל מגע', async ({ page }) => {
  await goTo(page, 's48-1')
  await page.locator('.ref-n').first().click()
  // measure where the panel rests, not a frame of its opening slide
  await page.getByRole('dialog').evaluate((el) => Promise.all(el.getAnimations().map((x) => x.finished)))
  const box = (await page.getByRole('dialog').boundingBox())!
  const view = page.viewportSize()!
  expect(box.x).toBeGreaterThanOrEqual(0)
  expect(box.y + box.height).toBeLessThanOrEqual(view.height + 1)
  if (view.width > 1100) {
    const col = (await page.locator('.column').boundingBox())!
    expect(col.x).toBeGreaterThanOrEqual(box.x + box.width)
  }
  await page.waitForTimeout(500)
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme })
    // הצבעים מתחלפים בפריים הבא; מדידה מיידית תופסת צבע ישן על רקע חדש
    await page.waitForTimeout(300)
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id + v.nodes[0]?.html)).toEqual([])
  }
  const small = await page.locator('.btn, .icon-btn, .chip, .toc a, .bar-btn').evaluateAll((els) =>
    els.filter((e) => e.getClientRects().length && e.getBoundingClientRect().height < 43.5).map((e) => e.outerHTML.slice(0, 90)))
  expect(small).toEqual([])
})
