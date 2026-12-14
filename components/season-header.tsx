import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { SEASONS, SEASON_META, type Season } from '@/lib/calendar'
import { cn } from '@/lib/utils'

type Props = {
  year: number
  season: Season
  canGoBack: boolean
  onPrev: () => void
  onNext: () => void
  onSelectSeason: (season: Season) => void
}

export function SeasonHeader({
  year,
  season,
  canGoBack,
  onPrev,
  onNext,
  onSelectSeason,
}: Props) {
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
              Year {year}
            </p>
            <h1 className="font-pixel text-3xl leading-none md:text-5xl">
              {meta.label}
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onPrev}
              disabled={!canGoBack}
              aria-label="Previous season"
              className="pixel-btn grid size-11 place-items-center bg-gold text-ink transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              <ChevronLeft className="size-6" strokeWidth={3} />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next season"
              className="pixel-btn grid size-11 place-items-center bg-gold text-ink transition-transform hover:-translate-y-0.5"
            >
              <ChevronRight className="size-6" strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
        <p className="font-pixel text-lg text-parchment text-pretty">
          {meta.tagline}
        </p>
        <nav aria-label="Seasons" className="flex flex-wrap gap-2">
          {SEASONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onSelectSeason(s)}
              aria-pressed={s === season}
              className={cn(
                'pixel-btn font-pixel px-3 py-1.5 text-base transition-transform hover:-translate-y-0.5',
                s === season
                  ? 'bg-gold text-ink'
                  : 'bg-wood text-parchment',
              )}
            >
              {SEASON_META[s].label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
