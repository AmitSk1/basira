import type { Surah } from '../content/types'

/** שלושה ציורי כריכה, כל אחד מתוך הסורה: שער, חדרים סביב חצר, וזרע שצומח */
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
