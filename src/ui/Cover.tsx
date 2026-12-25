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
