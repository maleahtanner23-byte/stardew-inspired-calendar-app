export const SEASONS = ['spring', 'summer', 'fall', 'winter'] as const
export type Season = (typeof SEASONS)[number]

export const DAYS_PER_SEASON = 28
export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export const SEASON_META: Record<
  Season,
  { label: string; image: string; tagline: string }
> = {
  spring: {
    label: 'Spring',
    image: '/seasons/spring.png',
    tagline: 'Blossoms, parsnips, and fresh starts.',
  },
  summer: {
    label: 'Summer',
    image: '/seasons/summer.png',
    tagline: 'Long days, blueberries, and beach trips.',
  },
  fall: {
    label: 'Fall',
    image: '/seasons/fall.png',
    tagline: 'Pumpkins, cranberries, and cozy evenings.',
  },
  winter: {
    label: 'Winter',
    image: '/seasons/winter.png',
    tagline: 'Snowfall, mines, and the Winter Star.',
  },
}

export type Festival = { day: number; name: string }

export const FESTIVALS: Record<Season, Festival[]> = {
  spring: [
    { day: 13, name: 'Egg Festival' },
    { day: 24, name: 'Flower Dance' },
  ],
  summer: [
    { day: 11, name: 'Luau' },
    { day: 28, name: 'Dance of the Moonlight Jellies' },
  ],
  fall: [
    { day: 16, name: 'Stardew Valley Fair' },
    { day: 27, name: "Spirit's Eve" },
  ],
  winter: [
    { day: 8, name: 'Festival of Ice' },
    { day: 15, name: 'Night Market' },
    { day: 16, name: 'Night Market' },
    { day: 17, name: 'Night Market' },
    { day: 25, name: 'Feast of the Winter Star' },
  ],
}

export type NoteTag = 'chore' | 'crop' | 'gift' | 'event'

export const NOTE_TAGS: { value: NoteTag; label: string }[] = [
  { value: 'chore', label: 'Chore' },
  { value: 'crop', label: 'Crop' },
  { value: 'gift', label: 'Gift' },
  { value: 'event', label: 'Event' },
]

export type Note = {
  id: string
  text: string
  tag: NoteTag
  done: boolean
}

export type DayKey = `${number}-${Season}-${number}`

export function dayKey(year: number, season: Season, day: number): DayKey {
  return `${year}-${season}-${day}`
}

export function festivalFor(season: Season, day: number) {
  return FESTIVALS[season].find((f) => f.day === day)
}

export function weekdayFor(day: number) {
  return WEEKDAYS[(day - 1) % 7]
}
