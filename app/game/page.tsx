'use client'

import { useReducer, useEffect, useState, useRef, useCallback } from 'react'
import { ROOMS, type Category, type CategoryColor } from '@/data/game-content'
import './game.css'

// ─── types ───────────────────────────────────────────────────────────────────

type Screen = 'intro' | 'puzzle' | 'reveal' | 'score'

interface Attempt {
  catColors: CategoryColor[] // actual category color of each submitted tile (for share grid)
  correct: boolean
}

interface RoomProgress {
  solvedCategoryIds: string[]
  attempts: Attempt[]
}

interface GameState {
  screen: Screen
  roomIndex: number
  progress: RoomProgress[]
  startMs: number | null
  endMs: number | null
  shuffledTiles: string[][] // per room, all 16 tiles shuffled
}

type Action =
  | { type: 'START' }
  | { type: 'SUBMIT_GROUP'; tiles: string[] }
  | { type: 'NEXT_ROOM' }
  | { type: 'FINISH' }

// ─── helpers ─────────────────────────────────────────────────────────────────

function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function roomTiles(roomIndex: number): string[] {
  return shuffle(ROOMS[roomIndex].categories.flatMap(c => [...c.tiles]))
}

function findCategory(roomIndex: number, tileText: string): Category | undefined {
  return ROOMS[roomIndex].categories.find(c =>
    (c.tiles as readonly string[]).includes(tileText),
  )
}

const COLOR_EMOJI: Record<CategoryColor, string> = {
  yellow: '🟨',
  green: '🟩',
  blue: '🟦',
  purple: '🟪',
}

function formatTime(ms: number): string {
  const total = Math.floor(ms / 1000)
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

function makeShareText(progress: RoomProgress[], elapsed: number): string {
  const totalMistakes = progress.reduce(
    (n, rp) => n + rp.attempts.filter(a => !a.correct).length,
    0,
  )
  const lines: string[] = [
    'Starknet Bunker 2026 🔓',
    '',
    ...ROOMS.flatMap((room, i) => [
      room.title,
      ...progress[i].attempts.map(a => a.catColors.map(c => COLOR_EMOJI[c]).join('')),
      '',
    ]),
    `${formatTime(elapsed)} · ${totalMistakes} mistake${totalMistakes !== 1 ? 's' : ''}`,
    'starknet.io/bunker2026',
  ]
  return lines.join('\n')
}

// ─── reducer ─────────────────────────────────────────────────────────────────

function makeInitialProgress(): RoomProgress[] {
  return ROOMS.map(() => ({ solvedCategoryIds: [], attempts: [] }))
}

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'START':
      return {
        screen: 'puzzle',
        roomIndex: 0,
        progress: makeInitialProgress(),
        startMs: Date.now(),
        endMs: null,
        shuffledTiles: ROOMS.map((_, i) => roomTiles(i)),
      }

    case 'SUBMIT_GROUP': {
      const { roomIndex, progress, shuffledTiles } = state
      const categories = action.tiles.map(t => findCategory(roomIndex, t))
      const catIds = categories.map(c => c?.id ?? '')
      const catColors = categories.map(c => c?.color ?? 'yellow') as CategoryColor[]
      const correct = catIds.length === 4 && catIds.every(id => id === catIds[0]) && !!catIds[0]

      const updatedRp: RoomProgress = {
        ...progress[roomIndex],
        attempts: [...progress[roomIndex].attempts, { catColors, correct }],
        solvedCategoryIds: correct
          ? [...progress[roomIndex].solvedCategoryIds, catIds[0]]
          : progress[roomIndex].solvedCategoryIds,
      }
      const newProgress = progress.map((rp, i) => (i === roomIndex ? updatedRp : rp))
      const allSolved = updatedRp.solvedCategoryIds.length === 4

      return {
        ...state,
        progress: newProgress,
        shuffledTiles: allSolved
          ? shuffledTiles // keep order for reveal
          : shuffledTiles,
        screen: allSolved ? 'reveal' : 'puzzle',
      }
    }

    case 'NEXT_ROOM': {
      const next = state.roomIndex + 1
      if (next >= ROOMS.length) return { ...state, screen: 'score', endMs: Date.now() }
      return { ...state, roomIndex: next, screen: 'puzzle' }
    }

    case 'FINISH':
      return { ...state, screen: 'score', endMs: Date.now() }

    default:
      return state
  }
}

const initial: GameState = {
  screen: 'intro',
  roomIndex: 0,
  progress: makeInitialProgress(),
  startMs: null,
  endMs: null,
  shuffledTiles: [],
}

// ─── pixel character ──────────────────────────────────────────────────────────

function PixelChar({ variant }: { variant: 1 | 2 | 3 }) {
  const cfg = {
    1: { hat: '#e07020', body: '#4455cc', cls: 'char-walk-1' },
    2: { hat: '#228844', body: '#8844cc', cls: 'char-walk-2' },
    3: { hat: '#8844cc', body: '#cc4444', cls: 'char-walk-3' },
  }[variant]

  return (
    <div className={cfg.cls}>
      <div className="char-bob">
        <svg viewBox="0 0 7 11" width={14} height={22} xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="0" width="5" height="1" fill={cfg.hat} />
          <rect x="2" y="1" width="3" height="1" fill={cfg.hat} />
          <rect x="2" y="1" width="3" height="2" fill="#f5c2a0" />
          <rect x="3" y="2" width="1" height="1" fill="#333" />
          <rect x="2" y="3" width="3" height="3" fill={cfg.body} />
          <rect x="1" y="3" width="1" height="2" fill={cfg.body} />
          <rect x="5" y="3" width="1" height="2" fill={cfg.body} />
          <rect x="2" y="6" width="1" height="2" fill="#336633" />
          <rect x="4" y="6" width="1" height="2" fill="#336633" />
          <rect x="2" y="8" width="2" height="1" fill="#222" />
          <rect x="4" y="8" width="2" height="1" fill="#222" />
        </svg>
      </div>
    </div>
  )
}

// ─── bunker scene ─────────────────────────────────────────────────────────────

function BunkerScene() {
  const [clock, setClock] = useState('')

  useEffect(() => {
    let secs = 23 * 3600 + 58 * 10
    const tick = () => {
      secs = (secs + 1) % 86400
      const h = String(Math.floor(secs / 3600)).padStart(2, '0')
      const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0')
      const s = String(secs % 60).padStart(2, '0')
      setClock(`${h}:${m}:${s}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      className="relative overflow-hidden"
      style={{ height: 100, background: '#1a1a2e', borderRadius: '12px 12px 0 0' }}
    >
      {/* floor */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: 14, background: '#252540', borderTop: '2px solid #3a3a5c' }}
      />

      {/* console */}
      <div
        className="absolute"
        style={{
          bottom: 14,
          left: 32,
          width: 36,
          height: 26,
          background: '#222244',
          border: '1px solid #3a3a66',
          borderRadius: 2,
        }}
      >
        <div style={{ display: 'flex', gap: 3, padding: '5px 5px 3px' }}>
          {(['#44ff88', '#ffaa44', '#4488ff'] as const).map((c, i) => (
            <div
              key={i}
              className={`light-${i + 1}`}
              style={{ width: 5, height: 5, borderRadius: '50%', background: c }}
            />
          ))}
        </div>
        <div
          style={{
            margin: '0 5px',
            height: 8,
            background: '#1a1a44',
            border: '1px solid #333366',
            borderRadius: 1,
          }}
        />
      </div>

      {/* door */}
      <div
        className="absolute"
        style={{
          bottom: 14,
          right: 48,
          width: 22,
          height: 36,
          background: '#2a2a50',
          border: '2px solid #4040aa',
          borderRadius: '2px 2px 0 0',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: 3,
            top: '50%',
            width: 4,
            height: 4,
            background: '#6060cc',
            borderRadius: '50%',
            transform: 'translateY(-50%)',
          }}
        />
      </div>

      {/* walking characters */}
      <PixelChar variant={1} />
      <PixelChar variant={2} />
      <PixelChar variant={3} />

      {/* clock */}
      <div
        className="absolute font-mono"
        style={{ top: 8, right: 12, fontSize: 10, color: '#44ff88', opacity: 0.7 }}
      >
        {clock}
      </div>

      {/* label */}
      <div
        className="absolute font-mono"
        style={{
          top: 8,
          left: 12,
          fontSize: 9,
          color: '#6060aa',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}
      >
        STARKNET BUNKER — DEC 31 2026
      </div>
    </div>
  )
}

// ─── category color utils ─────────────────────────────────────────────────────

const SOLVED_STYLES: Record<CategoryColor, { bg: string; border: string; text: string }> = {
  yellow: { bg: 'rgba(217,119,6,0.2)',  border: '#d97706', text: '#fcd34d' },
  green:  { bg: 'rgba(16,185,129,0.2)', border: '#10b981', text: '#6ee7b7' },
  blue:   { bg: 'rgba(59,130,246,0.2)', border: '#3b82f6', text: '#93c5fd' },
  purple: { bg: 'rgba(139,92,246,0.2)', border: '#8b5cf6', text: '#c4b5fd' },
}

// ─── progress dots ────────────────────────────────────────────────────────────

function ProgressDots({ current, total }: { current: number; total: number }) {
  return (
    <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background:
              i < current
                ? '#10b981'
                : i === current
                  ? 'rgba(16,185,129,0.4)'
                  : '#1F2730',
            border: `1px solid ${i <= current ? '#10b981' : '#1F2730'}`,
          }}
        />
      ))}
    </div>
  )
}

// ─── countdown timer hook ─────────────────────────────────────────────────────

function useCountdown(startMs: number | null, totalSecs = 600) {
  const [remaining, setRemaining] = useState(totalSecs)

  useEffect(() => {
    if (!startMs) return
    const tick = () => {
      const elapsed = Math.floor((Date.now() - startMs) / 1000)
      setRemaining(Math.max(0, totalSecs - elapsed))
    }
    tick()
    const id = setInterval(tick, 500)
    return () => clearInterval(id)
  }, [startMs, totalSecs])

  const m = Math.floor(remaining / 60)
  const s = remaining % 60
  return {
    display: `${m}:${String(s).padStart(2, '0')}`,
    isWarning: remaining < 120,
    isDanger: remaining < 30,
    isExpired: remaining === 0,
  }
}

// ─── puzzle room ──────────────────────────────────────────────────────────────

function PuzzleRoom({
  roomIndex,
  progress,
  shuffledTiles,
  startMs,
  onSubmit,
}: {
  roomIndex: number
  progress: RoomProgress
  shuffledTiles: string[]
  startMs: number | null
  onSubmit: (tiles: string[]) => void
}) {
  const room = ROOMS[roomIndex]
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [msg, setMsg] = useState<{ text: string; kind: 'error' | 'success' | 'neutral' } | null>(null)
  const [shaking, setShaking] = useState(false)
  const { display: timerDisplay, isWarning, isDanger } = useCountdown(startMs)

  const { solvedCategoryIds } = progress
  const solvedCategories = room.categories.filter(c => solvedCategoryIds.includes(c.id))
  const unsolvedTiles = shuffledTiles.filter(t => {
    const cat = findCategory(roomIndex, t)
    return cat && !solvedCategoryIds.includes(cat.id)
  })

  const toggleTile = useCallback((text: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(text)) {
        next.delete(text)
      } else if (next.size < 4) {
        next.add(text)
      }
      return next
    })
    setMsg(null)
  }, [])

  const handleSubmit = useCallback(() => {
    if (selected.size !== 4) {
      setMsg({ text: 'Select exactly 4 tiles first.', kind: 'error' })
      return
    }
    const tiles = [...selected]
    const cats = tiles.map(t => findCategory(roomIndex, t)?.id)
    const allSame = cats.every(c => c && c === cats[0])

    if (allSame) {
      setSelected(new Set())
      setMsg({ text: `Correct! Group unlocked.`, kind: 'success' })
      onSubmit(tiles)
    } else {
      const unique = new Set(cats).size
      setShaking(true)
      setTimeout(() => setShaking(false), 450)
      setMsg({
        text: unique === 2 ? 'One away — two categories mixed in there.' : 'Not a group. Try another combination.',
        kind: 'error',
      })
      setSelected(new Set())
    }
  }, [selected, roomIndex, onSubmit])

  const timerColor = isDanger ? '#ef4444' : isWarning ? '#f59e0b' : '#E5E9F0'

  return (
    <div style={{ padding: '0 16px 16px' }}>
      {/* header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 14px',
          background: '#11161D',
          border: '1px solid #1F2730',
          borderRadius: 10,
          marginBottom: 12,
        }}
      >
        <div>
          <div style={{ fontSize: 10, color: '#7A8392', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
            Room {roomIndex + 1} of {ROOMS.length}
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#E5E9F0', marginTop: 2 }}>
            {room.title}
          </div>
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, color: timerColor, fontVariantNumeric: 'tabular-nums', fontFamily: 'monospace' }}>
          {timerDisplay}
        </div>
      </div>

      <ProgressDots current={roomIndex} total={ROOMS.length} />

      <div style={{ fontSize: 12, color: '#7A8392', marginBottom: 10 }}>
        Group the 16 items into 4 categories. Select 4 tiles and submit.
      </div>

      {/* solved rows */}
      {solvedCategories.map(cat => {
        const style = SOLVED_STYLES[cat.color]
        return (
          <div
            key={cat.id}
            style={{
              background: style.bg,
              border: `1px solid ${style.border}`,
              borderRadius: 8,
              padding: '8px 12px',
              marginBottom: 6,
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 600, color: style.text }}>{cat.name}</div>
            <div style={{ fontSize: 10, color: '#7A8392', marginTop: 2 }}>
              {cat.tiles.join(' · ')}
            </div>
          </div>
        )
      })}

      {/* tile grid */}
      <div
        className={shaking ? 'tile-shake' : ''}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: 6,
          marginBottom: 10,
        }}
      >
        {unsolvedTiles.map(text => {
          const isSel = selected.has(text)
          return (
            <button
              key={text}
              onClick={() => toggleTile(text)}
              style={{
                minHeight: 52,
                padding: '8px 4px',
                fontSize: 11,
                fontWeight: 500,
                lineHeight: 1.3,
                textAlign: 'center',
                borderRadius: 7,
                border: `1px solid ${isSel ? '#8b5cf6' : '#1F2730'}`,
                background: isSel ? 'rgba(139,92,246,0.25)' : '#11161D',
                color: isSel ? '#c4b5fd' : '#E5E9F0',
                cursor: 'pointer',
                transition: 'background 0.1s, border-color 0.1s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {text}
            </button>
          )
        })}
      </div>

      {/* action bar */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <div
          style={{
            flex: 1,
            fontSize: 11,
            padding: '6px 10px',
            borderRadius: 6,
            minHeight: 28,
            color:
              msg?.kind === 'error'
                ? '#fca5a5'
                : msg?.kind === 'success'
                  ? '#6ee7b7'
                  : '#7A8392',
            background:
              msg?.kind === 'error'
                ? 'rgba(239,68,68,0.15)'
                : msg?.kind === 'success'
                  ? 'rgba(16,185,129,0.15)'
                  : 'transparent',
          }}
        >
          {msg?.text ?? (selected.size > 0 ? `${selected.size} selected` : '')}
        </div>
        <button
          onClick={() => { setSelected(new Set()); setMsg(null) }}
          style={{
            padding: '7px 12px',
            fontSize: 12,
            fontWeight: 500,
            borderRadius: 7,
            border: '1px solid #1F2730',
            background: '#11161D',
            color: '#7A8392',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          Clear
        </button>
        <button
          onClick={handleSubmit}
          style={{
            padding: '7px 14px',
            fontSize: 12,
            fontWeight: 600,
            borderRadius: 7,
            border: '1px solid #10b981',
            background: '#10b981',
            color: '#0A0E13',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          Submit group
        </button>
      </div>
    </div>
  )
}

// ─── room reveal ──────────────────────────────────────────────────────────────

function RoomReveal({
  roomIndex,
  progress,
  onNext,
}: {
  roomIndex: number
  progress: RoomProgress
  onNext: () => void
}) {
  const room = ROOMS[roomIndex]
  const isLast = roomIndex === ROOMS.length - 1
  const mistakes = progress.attempts.filter(a => !a.correct).length

  return (
    <div style={{ padding: '0 16px 20px' }}>
      <div
        style={{
          background: 'rgba(16,185,129,0.1)',
          border: '1px solid #10b981',
          borderRadius: 10,
          padding: '14px 16px',
          textAlign: 'center',
          marginBottom: 16,
        }}
      >
        <div style={{ fontSize: 28, marginBottom: 8 }}>🔓</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: '#10b981', marginBottom: 4 }}>
          Room unlocked
        </div>
        <div style={{ fontSize: 12, color: '#7A8392' }}>
          {room.title} · {mistakes === 0 ? 'No mistakes' : `${mistakes} mistake${mistakes !== 1 ? 's' : ''}`}
        </div>
      </div>

      <div style={{ fontSize: 12, color: '#7A8392', marginBottom: 10 }}>
        What you just learned:
      </div>

      {room.categories.map(cat => {
        const style = SOLVED_STYLES[cat.color]
        return (
          <div
            key={cat.id}
            style={{
              background: '#11161D',
              border: `1px solid #1F2730`,
              borderLeft: `3px solid ${style.border}`,
              borderRadius: 8,
              padding: '12px 14px',
              marginBottom: 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: style.text, marginBottom: 4 }}>
                  {cat.name}
                </div>
                <div style={{ fontSize: 11, color: '#7A8392', marginBottom: 6 }}>
                  {cat.tiles.join(' · ')}
                </div>
                <div style={{ fontSize: 12, fontWeight: 500, color: '#E5E9F0', marginBottom: 3 }}>
                  {cat.reveal.headline}
                </div>
                <div style={{ fontSize: 11, color: '#7A8392', lineHeight: 1.5 }}>
                  {cat.reveal.description}
                </div>
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: style.text,
                  background: style.bg,
                  border: `1px solid ${style.border}`,
                  borderRadius: 4,
                  padding: '2px 6px',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {cat.reveal.period}
              </div>
            </div>
          </div>
        )
      })}

      <button
        onClick={onNext}
        style={{
          marginTop: 8,
          width: '100%',
          padding: '11px',
          fontSize: 13,
          fontWeight: 600,
          borderRadius: 8,
          border: '1px solid #10b981',
          background: '#10b981',
          color: '#0A0E13',
          cursor: 'pointer',
        }}
      >
        {isLast ? 'See your score →' : 'Next room →'}
      </button>
    </div>
  )
}

// ─── score card ───────────────────────────────────────────────────────────────

function ScoreCard({
  progress,
  startMs,
  endMs,
}: {
  progress: RoomProgress[]
  startMs: number | null
  endMs: number | null
}) {
  const [copied, setCopied] = useState(false)
  const elapsed = startMs && endMs ? endMs - startMs : 0
  const totalMistakes = progress.reduce((n, rp) => n + rp.attempts.filter(a => !a.correct).length, 0)
  const roomsCleared = progress.filter(rp => rp.solvedCategoryIds.length === 4).length

  const shareText = makeShareText(progress, elapsed)

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ text: shareText })
        return
      } catch {}
    }
    await navigator.clipboard.writeText(shareText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ padding: '0 16px 24px' }}>
      <div
        style={{
          background: '#11161D',
          border: '1px solid #1F2730',
          borderRadius: 12,
          padding: 20,
          textAlign: 'center',
          marginBottom: 16,
        }}
      >
        <div style={{ fontSize: 36, marginBottom: 10 }}>🔓</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: '#E5E9F0', marginBottom: 4 }}>
          You&apos;re in the bunker
        </div>
        <div style={{ fontSize: 12, color: '#7A8392', marginBottom: 16 }}>
          Starknet Bunker 2026 · Dec 31
        </div>

        {/* emoji grid */}
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 18,
            lineHeight: 1.7,
            letterSpacing: 2,
            marginBottom: 12,
          }}
        >
          {progress.flatMap((rp, i) =>
            rp.attempts.map((a, j) => (
              <div key={`${i}-${j}`}>{a.catColors.map(c => COLOR_EMOJI[c]).join('')}</div>
            )),
          )}
        </div>

        <div style={{ fontSize: 11, color: '#7A8392' }}>
          {roomsCleared}/{ROOMS.length} rooms · {totalMistakes} mistake{totalMistakes !== 1 ? 's' : ''} · {formatTime(elapsed)}
        </div>
      </div>

      {/* stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 16 }}>
        {[
          { label: 'Rooms', value: `${roomsCleared}/${ROOMS.length}` },
          { label: 'Mistakes', value: totalMistakes },
          { label: 'Time', value: formatTime(elapsed) },
        ].map(({ label, value }) => (
          <div
            key={label}
            style={{
              background: '#11161D',
              border: '1px solid #1F2730',
              borderRadius: 8,
              padding: '12px 8px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 700, color: '#10b981', fontVariantNumeric: 'tabular-nums' }}>
              {value}
            </div>
            <div style={{ fontSize: 10, color: '#7A8392', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 2 }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* reveal summary per room */}
      <div style={{ marginBottom: 16 }}>
        {ROOMS.map((room, i) => (
          <div
            key={room.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '8px 12px',
              background: '#11161D',
              border: '1px solid #1F2730',
              borderRadius: 8,
              marginBottom: 6,
              fontSize: 12,
            }}
          >
            <div style={{ color: '#E5E9F0' }}>{room.title}</div>
            <div style={{ color: '#7A8392' }}>
              {progress[i].attempts.filter(a => !a.correct).length === 0
                ? '✓ perfect'
                : `${progress[i].attempts.filter(a => !a.correct).length} mistake${progress[i].attempts.filter(a => !a.correct).length !== 1 ? 's' : ''}`}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handleShare}
        style={{
          width: '100%',
          padding: 12,
          fontSize: 13,
          fontWeight: 600,
          borderRadius: 8,
          border: '1px solid #10b981',
          background: '#10b981',
          color: '#0A0E13',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
        }}
      >
        {copied ? '✓ Copied to clipboard' : '↑ Share my result'}
      </button>
    </div>
  )
}

// ─── intro screen ─────────────────────────────────────────────────────────────

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div style={{ padding: '0 0 20px' }}>
      <BunkerScene />
      <div
        style={{
          background: '#11161D',
          border: '1px solid #1F2730',
          borderTop: 'none',
          borderRadius: '0 0 12px 12px',
          padding: '20px 20px 20px',
          marginBottom: 0,
        }}
      >
        <h1 style={{ fontSize: 20, fontWeight: 700, color: '#E5E9F0', marginBottom: 8 }}>
          The bunker is sealed
        </h1>
        <p style={{ fontSize: 13, color: '#7A8392', lineHeight: 1.6, marginBottom: 20 }}>
          It&apos;s December 31, 2026. The Starknet team has locked down the bunker for the
          year. Prove you survived 2026 with us — solve 4 puzzles to get inside.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 8,
            marginBottom: 20,
          }}
        >
          {ROOMS.map((room, i) => (
            <div
              key={room.id}
              style={{
                background: '#0A0E13',
                border: '1px solid #1F2730',
                borderRadius: 8,
                padding: '10px 12px',
                fontSize: 11,
                color: '#7A8392',
              }}
            >
              <div style={{ fontSize: 16, marginBottom: 4 }}>{'🔐'}</div>
              <div style={{ fontWeight: 500, color: '#E5E9F0', marginBottom: 2 }}>Room {i + 1}</div>
              {room.title}
            </div>
          ))}
        </div>

        <div style={{ fontSize: 11, color: '#7A8392', textAlign: 'center', marginBottom: 16 }}>
          5–10 minutes · 4 rooms · group events that belong together
        </div>

        <button
          onClick={onStart}
          style={{
            width: '100%',
            padding: 13,
            fontSize: 14,
            fontWeight: 700,
            borderRadius: 10,
            border: 'none',
            background: '#10b981',
            color: '#0A0E13',
            cursor: 'pointer',
            letterSpacing: '0.03em',
          }}
        >
          Enter the bunker
        </button>
      </div>
    </div>
  )
}

// ─── main page ────────────────────────────────────────────────────────────────

export default function GamePage() {
  const [state, dispatch] = useReducer(reducer, initial)

  const handleSubmit = useCallback(
    (tiles: string[]) => dispatch({ type: 'SUBMIT_GROUP', tiles }),
    [],
  )

  return (
    <div
      style={{
        maxWidth: 480,
        margin: '0 auto',
        padding: '16px 0',
        minHeight: '100dvh',
        boxSizing: 'border-box',
        width: '100%',
      }}
    >
      {state.screen === 'intro' && (
        <IntroScreen onStart={() => dispatch({ type: 'START' })} />
      )}

      {state.screen === 'puzzle' && state.shuffledTiles.length > 0 && (
        <>
          <div style={{ padding: '0 16px', marginBottom: 12 }}>
            <BunkerScene />
          </div>
          <PuzzleRoom
            roomIndex={state.roomIndex}
            progress={state.progress[state.roomIndex]}
            shuffledTiles={state.shuffledTiles[state.roomIndex]}
            startMs={state.startMs}
            onSubmit={handleSubmit}
          />
        </>
      )}

      {state.screen === 'reveal' && (
        <>
          <div style={{ padding: '0 16px', marginBottom: 12 }}>
            <BunkerScene />
          </div>
          <RoomReveal
            roomIndex={state.roomIndex}
            progress={state.progress[state.roomIndex]}
            onNext={() => dispatch({ type: 'NEXT_ROOM' })}
          />
        </>
      )}

      {state.screen === 'score' && (
        <>
          <div style={{ padding: '0 16px', marginBottom: 12 }}>
            <BunkerScene />
          </div>
          <ScoreCard
            progress={state.progress}
            startMs={state.startMs}
            endMs={state.endMs}
          />
        </>
      )}
    </div>
  )
}
