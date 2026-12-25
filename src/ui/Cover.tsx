import type { Surah } from '../content/types'

/** ציור כריכה מתוך כל סורה: שער, להקת ציפורים, שתי דרכי שיירה, חלום מעל בור, חדרים סביב חצר, וזרע שצומח */
function Art({ num }: { num: Surah['num'] }) {
  if (num === 1) {
    return <g fill="none" stroke="currentColor">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 18 + i * 12, top = 96 + i * 17
        return <path key={i} strokeWidth={i === 6 ? 0 : 1.6} fill={i === 6 ? 'currentColor' : 'none'} opacity={0.35 + i * 0.1}
          d={`M${x} 300V${top + 70}C${x} ${top + 34} ${100 - (82 - i * 12) * 0.45} ${top + 14} 100 ${top}C${100 + (82 - i * 12) * 0.45} ${top + 14} ${200 - x} ${top + 34} ${200 - x} ${top + 70}V300`} />
      })}
    </g>
  }
  if (num === 49) {
    const rooms = [[18, 112], [60, 112], [102, 112], [18, 158], [18, 204], [18, 250], [60, 250], [102, 250], [144, 250]] as const
    return <g>
      {rooms.map(([x, y], i) => <g key={i}>
        <rect x={x} y={y} width="36" height="40" fill="currentColor" opacity={i === 4 ? 1 : 0.2 + (i % 3) * 0.12} />
        <path d={`M${x + 12} ${y + 40}v-14a6 6 0 0 1 12 0v14z`} fill="var(--cover)" />
      </g>)}
      <circle cx="124" cy="204" r="5" fill="currentColor" />
      {[14, 25, 36].map((r) => <path key={r} d={`M${124 - r} 204a${r} ${r} 0 0 1 ${r} ${-r}`} fill="none" stroke="currentColor" strokeWidth="1.6" opacity={1 - r / 48} />)}
    </g>
  }
  if (num === 105) {
    const birds = [[40, 118], [92, 106], [148, 122], [64, 146], [120, 150], [168, 164], [34, 178], [90, 184], [142, 198]] as const
    return <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      {birds.map(([x, y], i) => <path key={i} opacity={0.45 + (i % 4) * 0.18} d={`M${x - 15} ${y - 5}q9 -8 15 4q6 -12 15 -4`} />)}
      {birds.map(([x, y], i) => <circle key={i} cx={x} cy={y + 22 + (i % 3) * 9} r="2.4" fill="currentColor" stroke="none" />)}
      <path d="M0 268q50 -16 100 0t100 0V300H0z" fill="currentColor" stroke="none" opacity=".35" />
    </g>
  }
  if (num === 106) {
    return <g fill="none" stroke="currentColor" strokeWidth="2.2">
      <rect x="78" y="176" width="44" height="46" fill="currentColor" stroke="none" />
      <path d="M100 176C98 160 62 164 52 146" strokeDasharray="1 8" strokeLinecap="round" strokeWidth="4" />
      <path d="M100 222C104 250 164 250 150 300" strokeDasharray="1 8" strokeLinecap="round" strokeWidth="4" />
      <g transform="translate(-8 26)"><circle cx="52" cy="104" r="13" /><path d="M52 84v-8M52 132v-8M32 104h-8M80 104h-8M38 90l-6 -6M66 90l6 -6M38 118l-6 6M66 118l6 6" /></g>
      <path d="M0 246q46 -20 92 0M108 200q46 -18 92 0" opacity=".45" />
    </g>
  }
  if (num === 47) {
    // גן של ארבעה חלקים, וארבעה נהרות שיוצאים מבריכה אחת
    return <g stroke="currentColor" fill="none" strokeWidth="4">
      <rect x="34" y="138" width="132" height="132" rx="4" />
      <path strokeWidth="9" d="M100 142 V186 M100 222 V266 M38 204 H82 M118 204 H162" />
      <circle cx="100" cy="204" r="17" fill="currentColor" stroke="none" />
      {[[66, 170], [134, 170], [66, 238], [134, 238]].map(([x, y]) => <g key={`${x}-${y}`} fill="currentColor" stroke="none" opacity="0.75">
        {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx={x} cy={y! - 9} rx="4.5" ry="8" transform={`rotate(${a} ${x} ${y})`} />)}
      </g>)}
    </g>
  }
  if (num === 46) {
    // גבעות חול, ומעליהן ענן כהה שמתקרב
    return <g fill="currentColor">
      <path opacity="0.9" d="M38 150 C38 132 62 128 70 138 C76 118 108 116 116 134 C128 120 158 126 158 146 C172 148 172 166 156 166 H48 C30 166 28 152 38 150 Z" />
      {[60, 84, 108, 132].map((x) => <path key={x} d={`M${x} 178 l-12 22`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.5" />)}
      <path opacity="0.3" d="M0 238 C40 206 70 210 104 232 C136 212 168 208 200 226 V300 H0 Z" />
      <path opacity="0.5" d="M0 262 C48 232 88 240 120 262 C150 246 176 244 200 254 V300 H0 Z" />
      <path opacity="0.85" d="M0 286 C60 258 124 268 200 284 V300 H0 Z" />
    </g>
  }
  if (num === 45) {
    // ספר פתוח למעלה, ומולו שורות של כורעים על ברכיהם
    return <g fill="currentColor">
      <path d="M100 114 C86 104 66 104 54 109 V151 C66 146 86 146 100 156 C114 146 134 146 146 151 V109 C134 104 114 104 100 114 Z" />
      <path d="M100 118 V152" fill="none" stroke="var(--cover)" strokeWidth="3" />
      {[0, 1, 2].map((row) => Array.from({ length: 4 + row }, (_, i) => {
        const x = 100 + (i - (3 + row) / 2) * 32
        const y = 194 + row * 38
        return <g key={`${row}-${i}`} opacity={0.5 + row * 0.25}>
          <circle cx={x} cy={y} r="6" />
          <path d={`M${x - 6} ${y + 9} Q${x} ${y + 6} ${x + 4} ${y + 9} Q${x + 5} ${y + 16} ${x + 11} ${y + 21} Q${x + 13} ${y + 25} ${x + 9} ${y + 25} H${x - 10} Q${x - 12} ${y + 21} ${x - 6} ${y + 9} Z`} />
        </g>
      }))}
    </g>
  }
  if (num === 44) {
    // עמודי עשן עולים מן האופק ומסתירים את השמש
    return <g fill="none" stroke="currentColor" strokeLinecap="round">
      <circle cx="100" cy="150" r="30" fill="currentColor" stroke="none" opacity="0.22" />
      {[34, 56, 78, 100, 122, 144, 166].map((x, i) => (
        <path key={x} strokeWidth={5 + (i % 3) * 4} opacity={0.45 + (i % 3) * 0.2}
          d={`M${x} 300 C${x - 22} 262 ${x + 24} 232 ${x} 198 S${x + 20} ${140 + (i % 2) * 14} ${x - 4} ${112 + (i % 3) * 14}`} />
      ))}
    </g>
  }
  if (num === 43) {
    // ענק של עיגולי זהב, ואחד מהם חסר
    return <g fill="currentColor">
      {[52, 78].flatMap((radius, row) => Array.from({ length: 7 + row * 4 }, (_, i) => {
        const a = (Math.PI * i) / (6 + row * 4)
        const [x, y] = [100 - radius * Math.cos(a), 118 + radius * 1.15 * Math.sin(a)]
        return row === 1 && i === 5
          ? <circle key={`${row}-${i}`} cx={x} cy={y} r="9" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
          : <circle key={`${row}-${i}`} cx={x} cy={y} r={row ? 9 : 6} />
      }))}
      <path d="M100 226 L112 246 L100 276 L88 246 Z" />
    </g>
  }
  if (num === 42) {
    // יושבים במעגל, ומקום אחד פנוי
    return <g fill="currentColor">
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6
        const [x, y] = [100 + 66 * Math.sin(a), 194 - 66 * Math.cos(a)]
        return i === 6
          ? <circle key={i} cx={x} cy={y} r="11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="4 5" />
          : <circle key={i} cx={x} cy={y} r="12.5" />
      })}
    </g>
  }
  if (num === 41) {
    // קול שמתפשט, ומחיצה באמצע
    return <g fill="none" stroke="currentColor" strokeLinecap="round">
      {[26, 48, 70, 92, 114, 136, 158].map((d, i) => {
        const past = d > 80
        const h = d * 0.62
        return <path key={d} d={`M${176 - d * 0.78} ${190 - h}A${d} ${d} 0 0 0 ${176 - d * 0.78} ${190 + h}`} strokeWidth={past ? 2 : 6} opacity={past ? 0.6 - i * 0.05 : 1} />
      })}
      <circle cx="176" cy="190" r="7" fill="currentColor" stroke="none" />
      <path d="M100 112v156" strokeWidth="12" />
    </g>
  }
  if (num === 40) {
    // ישיבה שלמה יושבת ושותקת, ואחד קם
    return <g fill="currentColor">
      {Array.from({ length: 15 }, (_, i) => {
        const up = i === 8
        const [x, y] = [32 + (i % 5) * 34, 132 + Math.floor(i / 5) * 54]
        return (
          <g key={i} opacity={up ? 1 : 0.3} transform={`translate(${x} ${y - (up ? 14 : 0)})`}>
            <circle r="8" />
            <path d={up ? 'M-12 39v-15a12 12 0 0 1 24 0v15z' : 'M-12 25v-1a12 12 0 0 1 24 0v1z'} />
          </g>
        )
      })}
    </g>
  }
  if (num === 39) {
    // חבורות מתקרבות אל שני שערים
    const crowd = [[0, 0], [11, 5], [22, 0], [5, 14], [17, 15], [28, 12]] as const
    return <g fill="currentColor">
      <path d="M40 186v-48a20 20 0 0 1 40 0v48z" />
      <path d="M121.5 184.500v-46.500a18.500 18.500 0 0 1 37 0v46.500z" fill="none" stroke="currentColor" strokeWidth="3" />
      {[0, 1, 2].flatMap((g) => crowd.map(([x, y], i) => (
        <g key={`${g}-${i}`} opacity={1 - g * 0.25}>
          <circle cx={46 + x} cy={204 + g * 28 + y} r="3.200" />
          <circle cx={126 + x} cy={204 + g * 28 + y} r="3.200" />
        </g>
      )))}
    </g>
  }
  if (num === 38) {
    // תשעים ותשע כבשים, ומתחתיהן אחת
    return <g fill="currentColor">
      {Array.from({ length: 99 }, (_, i) => (
        <circle key={i} cx={25 + (i % 11) * 15} cy={112 + Math.floor(i / 11) * 14} r="4" opacity=".55" />
      ))}
      <circle cx="100" cy="263" r="11" />
    </g>
  }
  if (num === 37) {
    // מלאכים ערוכים שורות שורות, ככנפיים מקופלות, וכוכב אש שחוצה מעליהם
    return <g fill="currentColor">
      <path d="M176 100L74 138L80 144Z" opacity=".55" /><circle cx="74" cy="142" r="7" />
      {[0, 1, 2].map((row) => [0, 1, 2, 3, 4].map((i) => (
        <path key={`${row}-${i}`} opacity={1 - row * 0.28}
          d={`M${28 + i * 36} ${274 - row * 38}c-13 -7 -13 -22 0 -34c13 12 13 27 0 34Z`} />
      )))}
      <g fill="none" stroke="var(--cover)" strokeWidth="2">
        {[0, 1, 2].map((row) => [0, 1, 2, 3, 4].map((i) => <path key={`${row}-${i}`} d={`M${28 + i * 36} ${274 - row * 38}v-24`} />))}
      </g>
    </g>
  }
  if (num === 36) {
    // סהר דק שהוא גם גבעול של תמרים, ומתחתיו דרך ארוכה ואדם שרץ אל העיר
    return <g>
      <path d="M128 112A44 44 0 1 0 128 188A36 36 0 1 1 128 112Z" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M66 137l-14 -4M62 150h-15M66 164l-14 5M74 176l-11 9" />
      </g>
      <g fill="currentColor"><ellipse cx="47" cy="131" rx="6" ry="4" /><ellipse cx="41" cy="150" rx="6" ry="4" /><ellipse cx="47" cy="171" rx="6" ry="4" /><ellipse cx="59" cy="188" rx="6" ry="4" /></g>
      <path d="M0 266H200V300H0Z" fill="currentColor" opacity=".22" />
      <path d="M0 266V244H16V232H34V250H46V266Z" fill="currentColor" />
      <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M150 236L144 250L132 257M144 250L156 257L166 252M149 239L137 243M149 239L160 246" />
      </g>
      <circle cx="150" cy="228" r="5" fill="currentColor" />
    </g>
  }
  if (num === 35) {
    // הר מפוספס בלבן ובשחור, ומעליו ענן שמוריד גשם
    return <g>
      <path d="M0 300L92 172L200 300Z" fill="currentColor" />
      <g stroke="#f4ead6" strokeWidth="7" fill="none">
        <path d="M69 210L88 219L107 206L122 214" /><path d="M46 243L74 254L104 240L149 247" stroke="#c4553b" /><path d="M20 279L62 288L112 273L178 281" />
      </g>
      <path d="M58 146a16 16 0 0 1 4 -32a24 24 0 0 1 45 -5a19 19 0 0 1 32 13a12 12 0 0 1 -3 24Z" fill="#f4ead6" />
      <path d="M70 156l-5 13M90 156l-5 13M110 156l-5 13M130 156l-5 13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  }
  if (num === 34) {
    // סכר אבן עם פרצה, המים שוטפים דרכה, ועץ בכל צד: שני הגנים של שבא
    return <g>
      <path d="M0 158H84V204H0ZM116 158H200V204H116Z" fill="currentColor" />
      <g stroke="var(--cover)" strokeWidth="2">
        <path d="M0 173H84M0 188H84M116 173H200M116 188H200M22 158V173M58 158V173M38 173V188M22 188V204M58 188V204M138 158V173M174 158V173M156 173V188M138 188V204M174 188V204" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <path d="M0 146q12 -7 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0" />
        <path d="M92 158C92 214 66 236 40 300M100 158V300M108 158C108 214 134 236 160 300" />
        <path d="M32 282V244M168 282V244" strokeWidth="4" />
      </g>
      <circle cx="32" cy="236" r="16" fill="currentColor" /><circle cx="168" cy="236" r="16" fill="currentColor" />
    </g>
  }
  if (num === 33) {
    // בתי העיר בתוך תעלה, ואוהלי המחנות מסביב נוטים ברוח
    return <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="100" cy="196" rx="50" ry="40" strokeWidth="9" />
      <path d="M78 212V194H92V184H108V198H122V212Z" fill="currentColor" stroke="none" />
      <g strokeWidth="2.5">
        <path d="M22 138l14-24 8 24ZM64 126l14-24 8 24ZM112 126l14-24 8 24ZM154 138l14-24 8 24Z" />
        <path d="M10 206l14-24 8 24ZM166 206l14-24 8 24ZM24 268l14-24 8 24ZM68 280l14-24 8 24ZM112 280l14-24 8 24ZM154 268l14-24 8 24Z" />
      </g>
    </g>
  }
  if (num === 32) {
    // קשתות שיורדות עד הקרקע, זו אחר זו, וסהר מעליהן: השתחוויה בלילה
    return <g fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M150 126a18 18 0 1 0 12 30a15 15 0 0 1 -12 -30Z" fill="currentColor" stroke="none" />
      <path d="M20 256H180" strokeWidth="3" />
      <path d="M32 256C36 196 84 176 104 210S130 254 150 254" strokeWidth="6" />
      <path d="M32 256C30 180 88 146 118 192S146 252 166 254" strokeWidth="2" opacity="0.55" />
      <path d="M32 256C22 162 92 116 134 176S164 250 178 254" strokeWidth="1.5" opacity="0.3" />
    </g>
  }
  if (num === 31) {
    // גרעין חרדל בתוך סלע: שכבות אבן, ובמרכזן נקודה אחת
    return <g fill="none" stroke="currentColor" strokeLinejoin="round">
      <path d="M40 262L22 206L50 142L104 116L158 138L180 200L160 262Z" fill="currentColor" fillOpacity="0.1" strokeWidth="2.5" />
      <path d="M58 246L44 206L64 160L104 138L142 156L158 202L144 246Z" strokeWidth="1.5" opacity="0.6" />
      <path d="M78 230L68 204L80 176L104 162L126 174L136 202L126 230Z" strokeWidth="1.5" opacity="0.45" />
      <circle cx="102" cy="202" r="7" fill="currentColor" stroke="none" />
    </g>
  }
  if (num === 30) {
    // גלגל הכוח: שני כתרים זהים, האחד זקוף והשני הפוך, ואופק ביניהם
    const crown = 'M66 164L58 118L82 138L100 102L118 138L142 118L134 164Z'
    return <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d={crown} fill="currentColor" />
      <path d="M68 174H132" />
      <path d="M24 192H176" strokeWidth="1.5" opacity="0.7" />
      <g transform="translate(0 384) scale(1 -1)">
        <path d={crown} strokeDasharray="5 7" />
        <path d="M68 174H132" strokeDasharray="5 7" />
      </g>
    </g>
  }
  if (num === 29) {
    // קור עכביש בפינת הכריכה, ועכביש קטן תלוי ממנו
    const spokes = [0, 18, 36, 54, 72, 90].map((deg) => (deg * Math.PI) / 180)
    const at = (radius: number, angle: number) => `${(200 - Math.cos(angle) * radius).toFixed(1)} ${(300 - Math.sin(angle) * radius).toFixed(1)}`
    return <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      {spokes.map((angle) => <path key={angle} d={`M200 300L${at(178, angle)}`} opacity="0.7" />)}
      {[36, 66, 96, 126, 156].map((radius) => (
        <path key={radius} opacity="0.55" d={spokes.slice(1).map((angle) => (
          `M${at(radius, angle - Math.PI / 10)}Q${at(radius * 0.9, angle - Math.PI / 20)} ${at(radius, angle)}`
        )).join('')} />
      ))}
      <path d="M58 128V214" />
      <circle cx="58" cy="224" r="8" fill="currentColor" />
      <circle cx="58" cy="236" r="4.5" fill="currentColor" />
      <path d="M52 220q-12 -8 -16 2M51 225q-14 -2 -17 9M53 230q-10 4 -10 14M64 220q12 -8 16 2M65 225q14 -2 17 9M63 230q10 4 10 14" strokeWidth="2" />
    </g>
  }
  if (num === 28) {
    // תיבה קטנה על נהר שמתפתל בין קני סוף
    return <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      {[176, 196, 216, 236, 256, 276].map((y, index) => (
        <path key={y} d={`M-10 ${y}q26 -11 52 0t52 0 52 0 52 0 52 0`} opacity={0.28 + index * 0.1} />
      ))}
      <path d="M70 184q30 30 60 0z" fill="currentColor" stroke="none" />
      <path d="M78 183q22 -30 44 0" />
      <path d="M22 300V206M34 300V226M178 300V212M166 300V234" />
      <path d="M22 206v-22M34 226v-18M178 212v-22M166 234v-18" strokeWidth="7" />
    </g>
  }
  if (num === 27) {
    // שיירת נמלים קטנה מול צל ענק של רגל
    const trail = [[26, 268], [52, 262], [78, 266], [104, 274], [130, 278], [156, 272], [180, 262]]
    return <g fill="currentColor">
      <path d="M0 104h200v62q-34 34-100 34T0 166z" opacity="0.18" />
      {trail.map(([x, y], index) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${[-10, 6, 14, 10, -6, -18, -22][index]})`}>
          <ellipse cx="-7" rx="5.5" ry="4" />
          <circle r="2.6" />
          <circle cx="6" r="3.4" />
          <path d="M-3 0l-4 8M0 0v8M3 0l4 8M8-2l4-5" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </g>
      ))}
    </g>
  }
  if (num === 26) {
    // שמונה בתים, ופזמון קבוע בסוף כל אחד
    const verses = [46, 118, 92, 70, 104, 58, 84, 110]
    return <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
      {verses.map((width, row) => (
        <g key={row}>
          <path d={`M${184 - width} ${122 + row * 23}H184`} opacity="0.55" />
          <circle cx="24" cy={122 + row * 23} r="6" fill="currentColor" stroke="none" />
        </g>
      ))}
    </g>
  }
  if (num === 25) {
    return <g fill="none" stroke="currentColor" strokeWidth="2.5">
      {[0, 1, 2, 3, 4, 5, 6].map((row) => (
        <path key={`sweet-${row}`} d={`M108 ${132 + row * 26}q12-12 23 0t23 0 23 0 23 0`} opacity={0.35 + row * 0.09} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((row) => (
        <path key={`salt-${row}`} d={`M0 ${128 + row * 15}l11.5-9 11.5 9 11.5-9 11.5 9 11.5-9 11.5 9 11.5-9 11.5 9`} />
      ))}
      <path d="M100 104v204" strokeWidth="7" />
    </g>
  }
  if (num === 24) {
    return <g fill="none" stroke="currentColor" strokeWidth="2.5">
      <circle cx="100" cy="206" r="62" fill="currentColor" stroke="none" opacity="0.08" />
      <circle cx="100" cy="206" r="44" fill="currentColor" stroke="none" opacity="0.12" />
      <circle cx="100" cy="206" r="27" fill="currentColor" stroke="none" opacity="0.2" />
      <path d="M28 300V190q0-52 72-90 72 38 72 90v110" />
      <path d="M40 300V194q0-44 60-78 60 34 60 78v106" opacity="0.45" />
      <path d="M100 116v44M100 146l-22 32M100 146l22 32" strokeWidth="1.5" />
      <path d="M74 172h52l-12 20q24 10 20 32-6 18-24 20v8h-20v-8q-18-2-24-20-4-22 20-32z" fill="currentColor" stroke="none" />
      <path d="M100 196q12 15 0 32-12-17 0-32z" fill="var(--cover)" stroke="none" />
    </g>
  }
  if (num === 23) {
    return <g fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M64 214a36 36 0 0 1 72 0" opacity="0.90" />
      <path d="M52 214a48 48 0 0 1 96 0" opacity="0.79" />
      <path d="M40 214a60 60 0 0 1 120 0" opacity="0.68" />
      <path d="M28 214a72 72 0 0 1 144 0" opacity="0.57" />
      <path d="M16 214a84 84 0 0 1 168 0" opacity="0.46" />
      <path d="M4 214a96 96 0 0 1 192 0" opacity="0.35" />
      <path d="M-8 214a108 108 0 0 1 216 0" opacity="0.24" />
      <path d="M0 262q46-4 66-34 34-34 68 0 20 30 66 34v38H0z" fill="currentColor" stroke="none" />
      <path d="M102 206q-10 18 4 34t-6 60" stroke="var(--cover)" strokeWidth="7" strokeLinecap="round" />
    </g>
  }
  if (num === 22) {
    return <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M140 196h.01M137 210h.01M128 222h.01M115 230h.01M100 233h.01M85 230h.01M72 222h.01M63 210h.01M60 196h.01M63 182h.01M72 170h.01M85 162h.01M100 159h.01M115 162h.01M128 170h.01M137 182h.01" strokeWidth="6.5" strokeLinecap="round" opacity="0.85" />
      <path d="M154 201h.01M151 213h.01M144 225h.01M135 234h.01M123 241h.01M109 245h.01M95 245h.01M81 243h.01M69 237h.01M58 228h.01M51 217h.01M47 204h.01M46 191h.01M49 179h.01M56 167h.01M65 158h.01M77 151h.01M91 147h.01M105 147h.01M119 149h.01M131 155h.01M142 164h.01M149 175h.01M153 188h.01" strokeWidth="5.9" strokeLinecap="round" opacity="0.71" />
      <path d="M167 205h.01M164 216h.01M159 228h.01M151 238h.01M141 246h.01M130 252h.01M117 257h.01M104 258h.01M91 258h.01M78 255h.01M66 250h.01M55 243h.01M46 234h.01M39 223h.01M34 212h.01M32 200h.01M33 187h.01M36 176h.01M41 164h.01M49 154h.01M59 146h.01M70 140h.01M83 135h.01M96 134h.01M109 134h.01M122 137h.01M134 142h.01M145 149h.01M154 158h.01M161 169h.01M166 180h.01M168 192h.01" strokeWidth="5.3" strokeLinecap="round" opacity="0.57" />
      <path d="M181 208h.01M178 220h.01M173 231h.01M166 241h.01M158 250h.01M148 257h.01M137 263h.01M125 268h.01M112 271h.01M99 271h.01M87 270h.01M74 268h.01M62 263h.01M51 257h.01M42 249h.01M33 240h.01M27 230h.01M22 219h.01M19 207h.01M18 195h.01M19 184h.01M22 172h.01M27 161h.01M34 151h.01M42 142h.01M52 135h.01M63 129h.01M75 124h.01M88 121h.01M101 121h.01M113 122h.01M126 124h.01M138 129h.01M149 135h.01M158 143h.01M167 152h.01M173 162h.01M178 173h.01M181 185h.01M182 197h.01" strokeWidth="4.7" strokeLinecap="round" opacity="0.43" />
      <path d="M194 212h.01M191 223h.01M187 234h.01M181 244h.01M173 253h.01M164 262h.01M154 269h.01M144 275h.01M132 279h.01M120 282h.01M108 284h.01M95 284h.01M83 283h.01M70 280h.01M59 276h.01M48 270h.01M38 263h.01M29 255h.01M21 246h.01M14 236h.01M10 225h.01M6 214h.01M4 203h.01M4 191h.01M6 180h.01M9 169h.01M13 158h.01M19 148h.01M27 139h.01M36 130h.01M46 123h.01M56 117h.01M68 113h.01M80 110h.01M92 108h.01M105 108h.01M117 109h.01M130 112h.01M141 116h.01M152 122h.01M162 129h.01M171 137h.01M179 146h.01M186 156h.01M190 167h.01M194 178h.01M196 189h.01M196 201h.01" strokeWidth="4.1" strokeLinecap="round" opacity="0.29" />
      <path d="M80 176h40v40H80z" fill="currentColor" stroke="none" />
      <path d="M80 186h40" stroke="#c39a3b" strokeWidth="4" />
    </g>
  }
  if (num === 21) {
    return <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M0 264h200" opacity=".5" />
      <path d="M118 264v-14h8v-68q0-6 6-10v-8q-6-6-6-16a16 16 0 0 1 32 0q0 10-6 16v8q6 4 6 10v68h8v14z" fill="currentColor" stroke="none" />
      <path d="M172 264V170" strokeWidth="4" strokeLinecap="round" />
      <path d="M160 160h24v16h-24z" fill="currentColor" stroke="none" />
      <path d="M22 264v-14h6v-34l10-8 8 6 10-10v46h6v14z" fill="currentColor" stroke="none" opacity=".45" />
      <path d="M74 264v-12h5v-20l9 5 8-9 6 24v12z" fill="currentColor" stroke="none" opacity=".45" />
      <path d="M50 192l12-7 6 10-11 6zM88 206l8-10 9 8-7 8zM14 226l7-8 6 7-6 7zM66 222l6-5 5 6-6 5z" fill="currentColor" stroke="none" opacity=".7" />
      <circle cx="42" cy="132" r="13" fill="currentColor" stroke="none" opacity=".25" />
    </g>
  }
  if (num === 20) {
    return <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M0 300V236L58 128l30 46 26-34 86 118v42z" fill="currentColor" stroke="none" opacity=".16" />
      <path d="M100 176c30 30 34 46 34 62a34 34 0 0 1 -68 0c0-14 8-20 12-34 6 6 9 11 11 17 6-14 11-26 11-45z" fill="currentColor" stroke="none" />
      <path d="M100 222c11 11 13 18 13 25a13 13 0 0 1 -26 0c0-9 9-13 13-25z" fill="#5c2a14" stroke="none" />
      <path d="M168 284L176 148q2-14-9-15t-12 11" strokeWidth="5" strokeLinecap="round" />
      <path d="M0 284h200" opacity=".5" />
    </g>
  }
  if (num === 19) {
    const fronds = [[-62, 6], [-54, -22], [-30, -44], [30, -44], [54, -22], [62, 6]] as const
    return <g fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="100" cy="160" r="52" fill="currentColor" stroke="none" opacity=".13" />
      <path d="M94 254q8-46 2-92h9q5 46 1 92z" fill="currentColor" stroke="none" />
      {fronds.map(([x, y]) => <path key={x} strokeWidth="7" strokeLinecap="round" d={`M100 162q${x * 0.55} ${y - 16} ${x} ${y + 12}`} />)}
      {([[88, 172], [93, 180], [87, 186], [113, 172], [108, 180], [114, 186]] as const).map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="currentColor" stroke="none" />)}
      <path d="M0 254h200" opacity=".5" />
      <path d="M60 266q20-8 40 0t40 0M36 278q22-8 44 0t44 0 44 0M70 290q18-8 36 0t36 0" strokeLinecap="round" />
    </g>
  }
  if (num === 18) {
    return <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M0 300V214L34 158l22 18 40-64 38 50 20-14 46 72v74z" fill="currentColor" stroke="none" opacity=".28" />
      <path d="M46 300c-4-62 14-104 54-104s58 42 54 104z" fill="#24121c" stroke="none" />
      <path d="M58 300c-2-52 12-88 42-88s44 36 42 88" opacity=".45" />
      {([[72, 256], [80, 272]] as const).map(([x, y]) => <g key={y}><circle cx={x} cy={y} r="5" fill="currentColor" stroke="none" /><path d={`M${x + 11} ${y + 1}h38`} strokeWidth="7" strokeLinecap="round" /></g>)}
      <path d="M72 294v-6h24l4-9 4 3h6v5h-5l-2 7z" fill="currentColor" stroke="none" />
      <circle cx="166" cy="124" r="13" fill="currentColor" stroke="none" />
    </g>
  }
  if (num === 17) {
    return <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M118 104a20 20 0 1 0 14 34a24 24 0 0 1 -14 -34z" fill="currentColor" stroke="none" />
      {([[34, 112], [58, 134], [168, 108], [156, 160], [30, 168], [92, 172]] as const).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 2 ? 1.8 : 2.8} fill="currentColor" stroke="none" />)}
      <path d="M12 232Q100 128 164 226" strokeDasharray="1 9" strokeLinecap="round" strokeWidth="4" opacity=".8" />
      <path d="M0 300v-52h14v-16h20v16h30v52M112 300v-46h18v-10a24 24 0 0 1 48 0v10h22v46" fill="currentColor" stroke="none" opacity=".85" />
    </g>
  }
  if (num === 12) {
    const stars = [[28, 112], [56, 100], [44, 136], [22, 158], [76, 126], [60, 164], [172, 112], [150, 134], [178, 146], [136, 166], [166, 178]] as const
    return <g fill="currentColor">
      {stars.map(([x, y], i) => <path key={i} opacity={0.6 + (i % 3) * 0.2} d={`M${x} ${y - 6}l1.8 4.2L${x + 6} ${y}l-4.2 1.8L${x} ${y + 6}l-1.8 -4.2L${x - 6} ${y}l4.2 -1.8z`} />)}
      <circle cx="104" cy="112" r="13" /><path d="M118 146a15 15 0 1 0 0 24a18 18 0 0 1 0 -24z" />
      <ellipse cx="100" cy="226" rx="54" ry="15" fill="none" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="100" cy="226" rx="42" ry="10" opacity=".9" />
      <path d="M46 226v74M154 226v74M46 250q54 24 108 0M46 276q54 24 108 0" fill="none" stroke="currentColor" strokeWidth="2" opacity=".6" />
    </g>
  }
  return <g fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M100 300V120" />
    {[0, 1, 2, 3, 4].map((i) => {
      const y = 262 - i * 30, w = 62 - i * 9
      return <g key={i} opacity={0.45 + i * 0.13}>
        <path d={`M100 ${y}C${100 + w * 0.5} ${y - 2} ${100 + w} ${y - 14} ${100 + w} ${y - 40}C${100 + w * 0.6} ${y - 38} ${104} ${y - 24} 100 ${y}z`} fill={i === 4 ? 'currentColor' : 'none'} />
        <path d={`M100 ${y}C${100 - w * 0.5} ${y - 2} ${100 - w} ${y - 14} ${100 - w} ${y - 40}C${100 - w * 0.6} ${y - 38} ${96} ${y - 24} 100 ${y}z`} fill={i === 4 ? 'currentColor' : 'none'} />
      </g>
    })}
    <path d="M0 299h200" opacity=".5" />
  </g>
}

export function Cover({ surah, small }: { surah: Surah; small?: boolean }) {
  return (
    <span className={`cover cover-${surah.num}${small ? ' cover-small' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMax slice"><Art num={surah.num} /></svg>
      <span className="cover-ar" lang="ar" dir="rtl">{surah.ar}</span>
    </span>
  )
}
