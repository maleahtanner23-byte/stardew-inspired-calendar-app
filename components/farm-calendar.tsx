'use client'

import { useState } from 'react'
import {
  SEASONS,
  dayKey,
  type DayKey,
  type Note,
  type NoteTag,
  type Season,
} from '@/lib/calendar'
import { SeasonHeader } from './season-header'
import { CalendarGrid } from './calendar-grid'
import { NotesPanel } from './notes-panel'

const INITIAL_NOTES: Record<DayKey, Note[]> = {
  [dayKey(1, 'spring', 1)]: [
    { id: 'n1', text: 'Plant 15 parsnip seeds', tag: 'crop', done: true },
    { id: 'n2', text: 'Meet everyone in town', tag: 'chore', done: false },
  ],
  [dayKey(1, 'spring', 4)]: [
    { id: 'n3', text: "Kent's birthday? Check the board", tag: 'gift', done: false },
  ],
  [dayKey(1, 'spring', 13)]: [
    { id: 'n4', text: 'Buy strawberry seeds at the Egg Festival', tag: 'event', done: false },
  ],
}

export function FarmCalendar() {
  const [year, setYear] = useState(1)
  const [season, setSeason] = useState<Season>('spring')
  const [selectedDay, setSelectedDay] = useState(1)
  const [notes, setNotes] = useState<Record<DayKey, Note[]>>(INITIAL_NOTES)

  const selectedKey = dayKey(year, season, selectedDay)
  const selectedNotes = notes[selectedKey] ?? []

  function shiftSeason(direction: 1 | -1) {
    const index = SEASONS.indexOf(season) + direction
    if (index < 0) {
      if (year === 1) return
      setYear(year - 1)
      setSeason('winter')
    } else if (index >= SEASONS.length) {
      setYear(year + 1)
      setSeason('spring')
    } else {
      setSeason(SEASONS[index])
    }
    setSelectedDay(1)
  }

  function updateDay(updater: (list: Note[]) => Note[]) {
    setNotes((prev) => ({ ...prev, [selectedKey]: updater(prev[selectedKey] ?? []) }))
  }

  function addNote(text: string, tag: NoteTag) {
    updateDay((list) => [
      ...list,
      { id: crypto.randomUUID(), text, tag, done: false },
    ])
  }

  function toggleNote(id: string) {
    updateDay((list) =>
      list.map((n) => (n.id === id ? { ...n, done: !n.done } : n)),
    )
  }

  function deleteNote(id: string) {
    updateDay((list) => list.filter((n) => n.id !== id))
  }

  return (
    <main className="wood-grain min-h-dvh px-3 py-6 md:px-8 md:py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <SeasonHeader
          year={year}
          season={season}
          onPrev={() => shiftSeason(-1)}
          onNext={() => shiftSeason(1)}
          onSelectSeason={(s) => {
            setSeason(s)
            setSelectedDay(1)
          }}
          canGoBack={!(year === 1 && season === 'spring')}
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <CalendarGrid
            year={year}
            season={season}
            selectedDay={selectedDay}
            notes={notes}
            onSelectDay={setSelectedDay}
          />
          <NotesPanel
            season={season}
            day={selectedDay}
            notes={selectedNotes}
            onAdd={addNote}
            onToggle={toggleNote}
            onDelete={deleteNote}
          />
        </div>
      </div>
    </main>
  )
}
