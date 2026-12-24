import { useEffect } from 'react'
import { surahs } from '../content'
import { sources } from '../content/sources'
import { VOICES } from './Blocks'
import { Txt } from './Rich'

const LETTERS: [string, string, string][] = [
  ['ح', 'ח', 'כמו ח׳ מזרחית, מן הגרון'], ['خ', 'ח׳', 'כמו כ׳ רפה בעברית: ״לך״'], ['ع', 'ע', 'כמו ע׳ מזרחית'], ['غ', 'ע׳', 'קרוב לר׳ צרפתית'],
  ['ق', 'ק', 'ק׳ עמוקה'], ['ك', 'כּ', 'כמו כּ׳ דגושה: ״כל״'], ['ث', 'ת׳', 'כמו th באנגלית: think'], ['ذ', 'ד׳', 'כמו th באנגלית: this'],
  ['ج', 'ג׳', 'כמו ג׳ ב״ג׳ירפה״'], ['ص', 'צ', 'ס׳ כבדה, לא ״צ״ עברית'], ['ض', 'צ׳', 'ד׳ כבדה, לא ״צ׳יפס״'], ['ط', 'ט', 'ט׳ כבדה'], ['ظ', 'ט׳', 'ז׳ כבדה'], ['و', 'ו', 'כמו w באנגלית, לא ״ב״'],
]

export function About() {
  useEffect(() => { document.title = 'על הקורס | בסירה'; window.scrollTo(0, 0) }, [])
  return (
    <main className="narrow">
      <h1 tabIndex={-1}>על הקורס</h1>
      <p className="lead">בקורס עכשיו {surahs.length} סורות מלאות, והוא ממשיך לגדול. הוא נועד לקריאה עצמאית, בלי ידע קודם ובלי הספר ביד.</p>
      <h2>מי מדבר כאן</h2>
      <p>כדי שתמיד תדעו על מה נשענת קביעה, הפסקאות מסומנות:</p>
      <dl className="voices">{Object.entries(VOICES).map(([k, v]) => <div key={k} className={`voice-${k}`}><dt className="voice-tag">{v.name}</dt><dd>{v.about}</dd></div>)}
        <div><dt className="voice-tag">תרגום אורי רובין</dt><dd>ציטוט קצר מן הספר, תמיד עם מספר עמוד.</dd></div></dl>
      <h2>הספר</h2>
      <p>הקוראן, תרגום מערבית מאת אורי רובין, מהדורת 2005. ההערות נבדקו מול תמונות העמודים של כל סורה: <Txt>{surahs.map((s) => s.pages).join(', ')}</Txt>, ומובאות כאן בסיכום שלנו עם הפניה לעמוד.</p>
      <h2>הטקסט הערבי</h2>
      <p>נוסח עות׳מאני במסורת חפץ. כל {surahs.reduce((n, s) => n + s.verses, 0)} הפסוקים הוצלבו, אות באות של העיצורים, מול שתי מהדורות דיגיטליות נוספות. הגופן הוא Amiri Quran.</p>
      <h2>איך לקרוא את התעתיק</h2>
      <p>התעתיק עוזר להגות, אבל אינו מחליף שמיעה. אלה האותיות שנשמעות אחרת מן העברית:</p>
      <ul className="letters">{LETTERS.map(([ar, he, how]) => <li key={ar}><span className="word-ar" lang="ar">{ar}</span><b>{he}</b><span>{how}</span></li>)}</ul>
      <p>אות בסוגריים, כמו (ל), נכתבת ואינה נשמעת: א(ל)־רַּחְמָאן נהגה אַ־רַּחמאן.</p>
      <h2>סוגי ערבית</h2>
      <p>ערבית <strong>קוראנית</strong> היא לשון הטקסט מן המאה השביעית. ערבית <strong>ספרותית</strong> היא לשון החדשות, הספרים והנאומים. ערבית <strong>מדוברת</strong> היא שפת היומיום, והיא שונה ממקום למקום. בכרטיסי המילים, הדוגמאות המדוברות קרובות לניב הפלסטיני.</p>
      <h2>מקורות חיצוניים</h2>
      <ul className="sources">{sources.map((s) => <li key={s.id}><a href={s.url} target="_blank" rel="noreferrer" dir="auto">{s.title}</a><p><b>{s.publisher}.</b> <Txt>{s.about}</Txt></p></li>)}</ul>
    </main>
  )
}
