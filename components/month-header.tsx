import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { MONTHS, SEASON_META, YEAR, seasonForMonth } from '@/lib/calendar'
import { cn } from '@/lib/utils'

type Props = {
  month: number
  onSelectMonth: (month: number) => void
}

export function MonthHeader({ month, onSelectMonth }: Props) {
  const season = seasonForMonth(month)
  const meta = SEASON_META[season]

  return (
    <header className="flex flex-col gap-4">
      <div className="pixel-frame relative overflow-hidden bg-card">
        <Image
          key={season}
          src={meta.image}
          alt={`Pixel art farm landscape in ${meta.label.toLowerCase()}`}
          width={1536}
          height={512}
          priority
          className="pixelated h-40 w-full object-cover animate-in fade-in duration-500 md:h-56"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-6">
          <div className="pixel-btn flex flex-col bg-parchment px-4 py-2 text-ink">
            <p className="font-pixel text-sm uppercase tracking-widest text-muted-foreground">
              {meta.label} &middot; {YEAR}
            </p>
            <h1 className="font-pixel text-3xl leading-none md:text-5xl">
              {MONTHS[month]}
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onSelectMonth(month - 1)}
              disabled={month === 0}
              aria-label="Previous month"
              className="pixel-btn grid size-11 place-items-center bg-gold text-ink transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              <ChevronLeft className="size-6" strokeWidth={3} />
            </button>
            <button
              type="button"
              onClick={() => onSelectMonth(month + 1)}
              disabled={month === 11}
              aria-label="Next month"
              className="pixel-btn grid size-11 place-items-center bg-gold text-ink transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              <ChevronRight className="size-6" strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="font-pixel text-lg text-parchment text-pretty">
          {meta.tagline}
        </p>
        <nav
          aria-label={`Months of ${YEAR}`}
          className="grid grid-cols-6 gap-2 md:grid-cols-12"
        >
          {MONTHS.map((name, i) => (
            <button
              key={name}
              type="button"
              onClick={() => onSelectMonth(i)}
              aria-current={i === month ? 'date' : undefined}
              aria-label={`${name} ${YEAR}`}
              className={cn(
                'pixel-btn font-pixel py-1.5 text-base transition-transform hover:-translate-y-0.5',
                i === month ? 'bg-gold text-ink' : 'bg-wood text-parchment',
              )}
            >
              {name.slice(0, 3)}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
