'use client'

import { useState } from 'react'
import { dateKey, type Note, type NoteTag } from '@/lib/calendar'
import { MonthHeader } from './month-header'
import { CalendarGrid } from './calendar-grid'
import { NotesPanel } from './notes-panel'

const INITIAL_NOTES: Record<string, Note[]> = {
  [dateKey(0, 1)]: [
    { id: 'n1', text: 'Write down goals for 2027', tag: 'chore', done: true },
    { id: 'n2', text: 'Brunch with the family', tag: 'event', done: false },
  ],
  [dateKey(0, 9)]: [
    { id: 'n3', text: 'Order seed catalog for spring', tag: 'crop', done: false },
  ],
  [dateKey(0, 22)]: [
    { id: 'n4', text: "Pick up a gift for Sam's birthday", tag: 'gift', done: false },
  ],
}

export function FarmCalendar() {
  const [month, setMonth] = useState(0)
  const [selectedDay, setSelectedDay] = useState(1)
  const [notes, setNotes] = useState<Record<string, Note[]>>(INITIAL_NOTES)

  const selectedKey = dateKey(month, selectedDay)

  function goToMonth(next: number) {
    if (next < 0 || next > 11) return
    setMonth(next)
    setSelectedDay(1)
  }

  function updateDay(updater: (list: Note[]) => Note[]) {
    setNotes((prev) => ({
      ...prev,
      [selectedKey]: updater(prev[selectedKey] ?? []),
    }))
  }

  return (
    <main className="wood-grain min-h-dvh px-3 py-6 md:px-8 md:py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <MonthHeader month={month} onSelectMonth={goToMonth} />

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <CalendarGrid
            month={month}
            selectedDay={selectedDay}
            notes={notes}
            onSelectDay={setSelectedDay}
          />
          <NotesPanel
            month={month}
            day={selectedDay}
            notes={notes[selectedKey] ?? []}
            onAdd={(text: string, tag: NoteTag) =>
              updateDay((list) => [
                ...list,
                { id: crypto.randomUUID(), text, tag, done: false },
              ])
            }
            onToggle={(id) =>
              updateDay((list) =>
                list.map((n) => (n.id === id ? { ...n, done: !n.done } : n)),
              )
            }
            onDelete={(id) =>
              updateDay((list) => list.filter((n) => n.id !== id))
            }
          />
        </div>
      </div>
    </main>
  )
}
