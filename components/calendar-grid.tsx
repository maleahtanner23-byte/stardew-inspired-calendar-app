import { Star } from 'lucide-react'
import {
  DAYS_PER_SEASON,
  WEEKDAYS,
  dayKey,
  festivalFor,
  type DayKey,
  type Note,
  type Season,
} from '@/lib/calendar'
import { cn } from '@/lib/utils'

type Props = {
  year: number
  season: Season
  selectedDay: number
  notes: Record<DayKey, Note[]>
  onSelectDay: (day: number) => void
}

const DAYS = Array.from({ length: DAYS_PER_SEASON }, (_, i) => i + 1)

export function CalendarGrid({
  year,
  season,
  selectedDay,
  notes,
  onSelectDay,
}: Props) {
  return (
    <section
      aria-label="Season calendar"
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
        {DAYS.map((day) => {
          const festival = festivalFor(season, day)
          const dayNotes = notes[dayKey(year, season, day)] ?? []
          const openCount = dayNotes.filter((n) => !n.done).length
          const isSelected = day === selectedDay

          return (
            <button
              key={day}
              type="button"
              onClick={() => onSelectDay(day)}
              aria-pressed={isSelected}
              aria-label={`Day ${day}${festival ? `, ${festival.name}` : ''}${dayNotes.length ? `, ${dayNotes.length} notes` : ''}`}
              className={cn(
                'pixel-inset group relative flex aspect-square flex-col justify-between p-1 text-left transition-colors md:p-2',
                isSelected
                  ? 'bg-gold'
                  : festival
                    ? 'bg-parchment-dark hover:bg-gold/60'
                    : 'bg-parchment hover:bg-parchment-dark',
              )}
            >
              <span className="font-pixel text-base leading-none text-ink md:text-2xl">
                {day}
              </span>

              {festival && (
                <span className="hidden truncate text-xs font-semibold leading-tight text-ink md:block">
                  {festival.name}
                </span>
              )}

              <span className="flex items-center justify-between gap-1">
                {festival ? (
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
          Festival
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
