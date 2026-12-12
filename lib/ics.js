/**
 * 캘린더 파일(.ics) 내려받기. 하루 종일 일정만 만든다.
 * events: [{ date: Date, title: string, description?: string }]
 */
const ymd = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
const esc = (s) => String(s).replace(/[\\,;]/g, (c) => '\\' + c).replace(/\n/g, '\\n')

export function downloadIcs(events, filename = 'serenkit.ics') {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//serenkit//KO', 'CALSCALE:GREGORIAN']
  events.forEach((e, i) => {
    const next = new Date(e.date); next.setDate(next.getDate() + 1)
    lines.push('BEGIN:VEVENT', `UID:${ymd(e.date)}-${i}-${stamp}@serenkit.com`, `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(e.date)}`, `DTEND;VALUE=DATE:${ymd(next)}`, `SUMMARY:${esc(e.title)}`,
      ...(e.description ? [`DESCRIPTION:${esc(e.description)}`] : []), 'END:VEVENT')
  })
  lines.push('END:VCALENDAR')
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
