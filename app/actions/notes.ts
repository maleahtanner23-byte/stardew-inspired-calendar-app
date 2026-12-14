'use server'

import { headers } from 'next/headers'
import { and, asc, eq, gte, lte } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { notes } from '@/lib/db/schema'
import { NOTE_TAGS, YEAR, type Note, type NoteTag } from '@/lib/calendar'

const VALID_TAGS = new Set<string>(NOTE_TAGS.map((t) => t.value))

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

function assertValidDate(value: unknown): asserts value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error('Invalid date')
  }
  const [y, m, d] = value.split('-').map(Number)
  const parsed = new Date(Date.UTC(y, m - 1, d))
  if (
    y !== YEAR ||
    parsed.getUTCMonth() !== m - 1 ||
    parsed.getUTCDate() !== d
  ) {
    throw new Error('Invalid date')
  }
}

function assertValidId(value: unknown): asserts value is number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value <= 0) {
    throw new Error('Invalid note')
  }
}

function toNote(row: typeof notes.$inferSelect): Note & { date: string } {
  return {
    id: row.id,
    date: row.date,
    text: row.text,
    tag: row.tag as NoteTag,
    done: row.done,
  }
}

export async function getYearNotes() {
  const userId = await getUserId()
  const rows = await db
    .select()
    .from(notes)
    .where(
      and(
        eq(notes.userId, userId),
        gte(notes.date, `${YEAR}-01-01`),
        lte(notes.date, `${YEAR}-12-31`),
      ),
    )
    .orderBy(asc(notes.createdAt), asc(notes.id))
  return rows.map(toNote)
}

export async function addNote(input: {
  date: string
  text: string
  tag: string
}) {
  const userId = await getUserId()
  assertValidDate(input?.date)
  const text = typeof input.text === 'string' ? input.text.trim() : ''
  if (text.length < 1 || text.length > 200) throw new Error('Invalid text')
  if (typeof input.tag !== 'string' || !VALID_TAGS.has(input.tag)) {
    throw new Error('Invalid tag')
  }

  const [row] = await db
    .insert(notes)
    .values({ userId, date: input.date, text, tag: input.tag })
    .returning()
  return toNote(row)
}

export async function setNoteDone(id: number, done: boolean) {
  const userId = await getUserId()
  assertValidId(id)
  if (typeof done !== 'boolean') throw new Error('Invalid value')
  const [row] = await db
    .update(notes)
    .set({ done })
    .where(and(eq(notes.id, id), eq(notes.userId, userId)))
    .returning({ id: notes.id })
  if (!row) throw new Error('Not found')
}

export async function deleteNote(id: number) {
  const userId = await getUserId()
  assertValidId(id)
  await db
    .delete(notes)
    .where(and(eq(notes.id, id), eq(notes.userId, userId)))
}
