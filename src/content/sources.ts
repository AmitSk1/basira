import type { Source } from './types'

export const sources: Source[] = [
  { id: 'gulf', title: 'Ghanem al-Muftah shines at World Cup opening', publisher: 'Gulf Times', date: '21.11.2022', checked: true,
    url: 'https://www.gulf-times.com/article/650371/qatar/ghanem-al-muftah-shines-at-world-cup-opening',
    about: 'דיווח מקטר על הופעתו של אל־מופתאח לצד מורגן פרימן בטקס הפתיחה באצטדיון אל־בית ב־20 בנובמבר 2022, ועל הפסוק שציטט. זהו עיתון מקומי במדינה המארחת, ולכן כדאי לזכור שהסיקור אוהד.' },
  { id: 'boom', title: 'Old Video Peddled As Islamic Verses Recited At FIFA World Cup 2022 Opening Ceremony', publisher: 'BOOM', date: '23.11.2022', checked: true,
    url: 'https://www.boomlive.in/fact-check/viral-video-quran-recitation-fifa-world-cup-opening-ceremony-qatar-old-video-social-media-20127',
    about: 'בדיקת עובדות. הסרטון שהופץ כאילו צולם בטקס צולם למעשה בחנוכת אצטדיון אל־ת׳ומאמה באוקטובר 2021. הבודקים איתרו אותו בחיפוש תמונה הפוך ובפרסומים מאותו חודש.' },
  { id: 'crescendo', title: 'Old Video of Quran recitation at Al Thumama stadium shared as FIFA World Cup Opening Ceremony', publisher: 'Fact Crescendo', date: '21.11.2022', checked: true,
    url: 'https://english.factcrescendo.com/2022/11/21/old-video-of-quran-recitation-at-al-thumama-stadium-shared-as-fifa-opening-ceremony/',
    about: 'בדיקת עובדות נוספת שהגיעה לאותה מסקנה על מקור הסרטון. היא מציינת גם שבטקס עצמו אכן צוטט הקוראן, מפי אל־מופתאח.' },
  { id: 'afp', title: 'AFP Fact Check', publisher: 'AFP', checked: false,
    url: 'https://factcheck.afp.com/doc.afp.com.32PC6TG',
    about: 'הקישור הופיע במסמך הפיילוט, אבל העמוד לא נפתח מסביבת העבודה. לכן שום קביעה בקורס אינה נשענת עליו.' },
  { id: 'q496', title: 'סורה 49, פסוק 6', publisher: 'Quran.com', checked: true, url: 'https://quran.com/49/6', about: 'הפסוק בערבית ובתרגומים, לקריאה נוספת.' },
  { id: 'q4913', title: 'סורה 49, פסוק 13', publisher: 'Quran.com', checked: true, url: 'https://quran.com/49/13', about: 'הפסוק בערבית ובתרגומים, לקריאה נוספת.' },
  { id: 'b756', title: 'צחיח אל־בוח׳ארי, חדית׳ 756', publisher: 'Sunnah.com', checked: true, url: 'https://sunnah.com/bukhari:756',
    about: 'מסורת מפי עֻבּאדה אבן א־צאמת: תפילתו של מי שלא קרא את אל־פאתחה אינה תקפה.' },
  { id: 'b2731', title: 'צחיח אל־בוח׳ארי, חדית׳ 2731–2732', publisher: 'Sunnah.com', checked: true, url: 'https://sunnah.com/bukhari:2731',
    about: 'מסורת ארוכה על המשא ומתן בחודייביה: המחלוקת על נוסח הפתיחה ועל התואר ״שליח אלוהים״, דחיית הביקור בשנה, ומחאתו של עומר.' },
  { id: 'csm', title: 'Palestinian Leader Attempts To Explain His Remarks', publisher: 'The Christian Science Monitor', date: '3.6.1994', checked: true, url: 'https://csmonitor.com/1994/0603/03012.html',
    about: 'דיווח על נאום של ערפאת מ־29 במאי 1994, שבו חזר על ההשוואה בין ההסכם עם ישראל לבין הברית עם קוריש והסביר אותה.' },
  { id: 'crec', title: 'Congressional Record, 18.5.1994', publisher: 'govinfo.gov', date: '18.5.1994', checked: true, url: 'https://www.govinfo.gov/content/pkg/CREC-1994-05-18/html/CREC-1994-05-18-pt1-PgS21.htm',
    about: 'פרוטוקול הסנאט האמריקאי ובו כתבת ניו יורק טיימס. לפיה הקלטת הנאום מיוהנסבורג שודרה בקול ישראל, שמסר כי קיבל אותה מן הקהילה היהודית בדרום אפריקה.' },
  { id: 'pipes', title: 'Lessons from the Prophet Muhammad’s Diplomacy', publisher: 'Middle East Quarterly (Daniel Pipes)', date: '1999', checked: true, url: 'https://www.meforum.org/articles/other/lessons-from-the-prophet-muhammad-s-diplomacy',
    about: 'מאמר דעה מחקרי שמצטט את ערפאת וסוקר מחלוקת בשאלה מי הפר את הסכם חודייביה. כתב העת מזוהה עם עמדה פוליטית מובהקת, ולכן משמש כאן לציטוט ולתיאור המחלוקת בלבד.' },
]

export const sourceById = new Map(sources.map((s) => [s.id, s]))
