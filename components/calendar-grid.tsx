import { Star } from 'lucide-react'
import {
  MONTHS,
  WEEKDAYS,
  dateKey,
  daysInMonth,
  holidayFor,
  leadingBlanks,
  type Note,
} from '@/lib/calendar'
import { cn } from '@/lib/utils'

type Props = {
  month: number
  selectedDay: number
  notes: Record<string, Note[]>
  onSelectDay: (day: number) => void
}

export function CalendarGrid({ month, selectedDay, notes, onSelectDay }: Props) {
  const blanks = leadingBlanks(month)
  const days = Array.from({ length: daysInMonth(month) }, (_, i) => i + 1)

  return (
    <section
      aria-label={`${MONTHS[month]} calendar`}
      className="pixel-frame flex flex-col gap-3 bg-card p-4 md:p-6"
    >
      <div className="grid grid-cols-7 gap-1.5 md:gap-2" aria-hidden="true">
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className="font-pixel bg-wood py-1 text-center text-sm text-parchment md:text-base"
          >
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5 md:gap-2">
        {Array.from({ length: blanks }, (_, i) => (
          <div
            key={`blank-${i}`}
            aria-hidden="true"
            className="aspect-square bg-parchment-dark/40"
          />
        ))}

        {days.map((day) => {
          const holiday = holidayFor(month, day)
          const dayNotes = notes[dateKey(month, day)] ?? []
          const openCount = dayNotes.filter((n) => !n.done).length
          const isSelected = day === selectedDay

          return (
            <button
              key={day}
              type="button"
              onClick={() => onSelectDay(day)}
              aria-pressed={isSelected}
              aria-label={`${MONTHS[month]} ${day}${holiday ? `, ${holiday}` : ''}${dayNotes.length ? `, ${dayNotes.length} ${dayNotes.length === 1 ? 'note' : 'notes'}` : ''}`}
              className={cn(
                'pixel-inset relative flex aspect-square flex-col justify-between p-1 text-left transition-colors md:p-2',
                isSelected
                  ? 'bg-gold'
                  : holiday
                    ? 'bg-parchment-dark hover:bg-gold/60'
                    : 'bg-parchment hover:bg-parchment-dark',
              )}
            >
              <span className="font-pixel text-base leading-none text-ink md:text-2xl">
                {day}
              </span>

              {holiday && (
                <span className="hidden truncate text-xs font-semibold leading-tight text-ink md:block">
                  {holiday}
                </span>
              )}

              <span className="flex items-center justify-between gap-1">
                {holiday ? (
                  <Star
                    className="size-3.5 fill-leaf text-leaf md:size-4"
                    aria-hidden="true"
                  />
                ) : (
                  <span />
                )}
                {dayNotes.length > 0 && (
                  <span
                    className={cn(
                      'font-pixel grid min-w-5 place-items-center px-1 text-xs leading-5',
                      openCount > 0
                        ? 'bg-leaf text-parchment'
                        : 'bg-wood/40 text-ink',
                    )}
                  >
                    {dayNotes.length}
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Star className="size-4 fill-leaf text-leaf" aria-hidden="true" />
          Holiday
        </span>
        <span className="flex items-center gap-1.5">
          <span className="font-pixel grid min-w-5 place-items-center bg-leaf px-1 text-xs leading-5 text-parchment">
            2
          </span>
          Notes to do
        </span>
      </div>
    </section>
  )
}
