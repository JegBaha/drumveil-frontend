import { useNavigate } from 'react-router-dom'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'

const HIT_ZONE_X = 500
const HIT_ZONE_WIDTH = 50
const START_X = 0
const BPM = 160
const BEAT_INTERVAL = 60 / BPM

const DRUM_PITCHES: Record<number, string> = {
  36: 'Kick', 38: 'Snare', 42: 'Hi-Hat', 46: 'Open Hi-Hat',
  41: 'Low Floor Tom', 43: 'High Floor Tom', 45: 'Low Mid Tom',
  47: 'Mid Tom', 48: 'High Mid Tom', 50: 'High Tom',
  49: 'Crash Cymbal', 51: 'Ride Cymbal', 53: 'Chinese Cymbal',
  55: 'Splash Cymbal', 57: 'Crash 2',
}

const PITCH_POSITIONS: Record<number, number> = {
  36: 0, 38: 1, 42: 2, 46: 3, 41: 4, 43: 5, 45: 6,
  47: 7, 48: 8, 50: 9, 49: 10, 51: 11, 53: 12, 55: 13, 57: 14,
}

const PITCH_KEYS: Record<number, string> = {
  36: ' ', 38: 'j', 42: 'k', 46: 'l', 41: 'a', 43: 's', 45: 'd',
  47: 'f', 48: 'g', 50: 'h', 49: 'q', 51: 'w', 53: 'e', 55: 'r', 57: 't',
}

const PITCH_COLORS: Record<number, string> = {
  36: '#FF3333', 38: '#B0B0B0', 42: '#FFD700', 46: '#00FF00',
  41: '#FF4500', 43: '#FF8C00', 45: '#FFA500', 47: '#FF6347',
  48: '#FF7F50', 50: '#FF69B4', 49: '#FFD700', 51: '#DAA520',
  53: '#FFA500', 55: '#ADFF2F', 57: '#FF4500',
}

const HIT_FEEDBACK = ['Perfect!', 'Crushing!', 'Nailed It!', 'Epic Hit!', 'Smashed!', 'On Fire!', 'Boom!', 'Killer!']

const DIFFICULTY: Record<number, { noteSpeed: number; hitTolerance: number; noteDensity: number }> = {
  1: { noteSpeed: 250, hitTolerance: 100, noteDensity: 0.4 },
  2: { noteSpeed: 350, hitTolerance: 75, noteDensity: 0.6 },
  3: { noteSpeed: 450, hitTolerance: 50, noteDensity: 0.8 },
}

interface Note {
  pitch: number
  prob: number
  time: number
}

function generateNotes(difficulty: number): Note[] {
  const notes: Note[] = []
  const duration = 20
  let time = 0
  const density = DIFFICULTY[difficulty].noteDensity

  Object.keys(PITCH_POSITIONS).forEach((pitch, index) => {
    if (Math.random() < 0.3 * density) {
      notes.push({ pitch: Number(pitch), prob: 0.8, time: index * 0.5 })
    }
  })

  while (time < duration) {
    const beat = Math.floor(time / BEAT_INTERVAL)
    const isQuarterBeat = time % BEAT_INTERVAL < 0.01

    if (isQuarterBeat) {
      if (Math.random() < 0.5 * density) notes.push({ pitch: 36, prob: 0.9, time })
      if (beat % 2 === 0 && Math.random() < 0.2 * density) notes.push({ pitch: 36, prob: 0.9, time: time + BEAT_INTERVAL / 2 })
      if ((beat % 4 === 2 || beat % 4 === 0) && Math.random() < 0.7) notes.push({ pitch: 38, prob: 0.95, time })
      if (Math.random() < 0.6 * density) notes.push({ pitch: 42, prob: 0.85, time })
      if (Math.random() < 0.1 * density) notes.push({ pitch: 46, prob: 0.85, time })
      if (Math.random() < 0.2 * density) {
        const toms = [41, 43, 45, 47, 48, 50]
        const cymbals = [49, 51, 53, 55, 57]
        const pool = Math.random() < 0.5 ? toms : cymbals
        notes.push({ pitch: pool[Math.floor(Math.random() * pool.length)], prob: 0.8, time })
      }
    }

    if (Math.random() < 0.3 * density) notes.push({ pitch: 42, prob: 0.8, time: time + BEAT_INTERVAL / 4 })
    if (Math.random() < 0.15 * density) notes.push({ pitch: 36, prob: 0.8, time: time + BEAT_INTERVAL / 4 })

    time += BEAT_INTERVAL / 4
  }

  return notes.sort((a, b) => a.time - b.time).slice(0, 200)
}

export default function DrumNotes() {
  const navigate = useNavigate()
  const [currentTime, setCurrentTime] = useState(0)
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [totalHits, setTotalHits] = useState(0)
  const [successfulHits, setSuccessfulHits] = useState(0)
  const [hitNotes, setHitNotes] = useState<Set<number>>(new Set())
  const [hitFeedback, setHitFeedback] = useState<string | null>(null)
  const [showFlash, setShowFlash] = useState(false)
  const [gameEnded, setGameEnded] = useState(false)
  const [difficulty, setDifficulty] = useState(1)
  const [notes, setNotes] = useState(() => generateNotes(1))
  const lastFrameTime = useRef(0)
  const lastKeyTime = useRef(0)
  const currentTimeRef = useRef(0)

  useEffect(() => {
    currentTimeRef.current = currentTime
  }, [currentTime])

  const handleHit = useCallback((pitchNum: number) => {
    const now = Date.now()
    if (now - lastKeyTime.current < 100) return
    lastKeyTime.current = now

    const ct = currentTimeRef.current
    const diff = DIFFICULTY[difficulty]

    const noteIndex = notes.findIndex((pred, index) => {
      const posX = START_X + (ct - pred.time) * diff.noteSpeed
      return pred.pitch === pitchNum && Math.abs(posX - HIT_ZONE_X) <= diff.hitTolerance && !hitNotes.has(index)
    })

    if (noteIndex !== -1) {
      setCombo((prev) => {
        const newCombo = prev + 1
        setScore((s) => s + 10 * Math.min(newCombo, 5))
        return newCombo
      })
      setSuccessfulHits((prev) => prev + 1)
      setHitNotes((prev) => new Set(prev).add(noteIndex))
      setHitFeedback(HIT_FEEDBACK[Math.floor(Math.random() * HIT_FEEDBACK.length)])
      setShowFlash(true)
      setTimeout(() => setHitFeedback(null), 300)
      setTimeout(() => setShowFlash(false), 100)
    }

    setTotalHits((prev) => prev + 1)
  }, [difficulty, hitNotes, notes])

  // Keyboard controls
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key === ' ' ? ' ' : e.key.toLowerCase()
      const pitch = Object.keys(PITCH_KEYS).find((p) => PITCH_KEYS[Number(p)] === key)
      if (pitch) {
        e.preventDefault()
        handleHit(Number(pitch))
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handleHit])

  // Game loop
  useEffect(() => {
    let frameId: number
    const update = (timestamp: number) => {
      if (!lastFrameTime.current) lastFrameTime.current = timestamp
      const delta = Math.min((timestamp - lastFrameTime.current) / 1000, 0.016)
      lastFrameTime.current = timestamp
      setCurrentTime((prev) => prev + delta)

      if (Math.floor(timestamp / 16.67) % 30 === 0) {
        const ct = currentTimeRef.current
        const allPassed = notes.every((pred) => {
          const posX = START_X + (ct - pred.time) * DIFFICULTY[difficulty].noteSpeed
          return posX > HIT_ZONE_X + DIFFICULTY[difficulty].hitTolerance
        })
        if (allPassed && notes.length > 0) setGameEnded(true)
      }

      frameId = requestAnimationFrame(update)
    }
    frameId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frameId)
  }, [difficulty, notes])

  const changeDifficulty = useCallback((d: number) => {
    setDifficulty(d)
    setNotes(generateNotes(d))
    setCurrentTime(0)
    setHitNotes(new Set())
    setScore(0)
    setCombo(0)
    setTotalHits(0)
    setSuccessfulHits(0)
    setGameEnded(false)
    lastFrameTime.current = 0
  }, [])

  const restart = useCallback(() => {
    changeDifficulty(difficulty)
  }, [changeDifficulty, difficulty])

  const accuracy = totalHits > 0 ? ((successfulHits / totalHits) * 100).toFixed(1) : '0'
  const diff = DIFFICULTY[difficulty]

  return (
    <div
      className="h-screen bg-cover bg-center relative overflow-hidden"
      style={{ backgroundImage: 'url(/images/drum_background3.jpg)' }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex flex-col h-full p-3">
        {/* Header */}
        <div className="flex items-center justify-center mb-2">
          <button onClick={() => navigate('/')} className="absolute left-3 p-2">
            <ArrowLeft size={20} className="text-neon-red" />
          </button>
          <h1 className="font-metal text-2xl text-neon-red">Drumveil Ritual</h1>
        </div>

        {/* Stats */}
        <div className="flex justify-between bg-neon-red/20 border border-neon-red rounded-lg px-4 py-2 mb-2 font-metal text-sm">
          <span>Skor: {score}</span>
          <span>Combo: {combo}x</span>
          <span>Dogruluk: {accuracy}%</span>
        </div>

        {/* Difficulty */}
        <div className="flex justify-center gap-3 mb-2">
          {[1, 2, 3].map((level) => (
            <button
              key={level}
              onClick={() => changeDifficulty(level)}
              className={`px-4 py-1.5 rounded-lg border border-neon-red font-metal text-sm transition-colors ${
                difficulty === level ? 'bg-neon-red text-dark-surface' : 'bg-neon-red/20 hover:bg-neon-red/30'
              }`}
            >
              {level === 1 ? 'Kolay' : level === 2 ? 'Orta' : 'Zor'}
            </button>
          ))}
        </div>

        {/* Hint */}
        <div className="bg-black/70 rounded-lg px-3 py-1.5 mb-2 text-center">
          {notes
            .filter((p) => {
              const x = START_X + (currentTime - p.time) * diff.noteSpeed
              return x >= -50 && x <= 600
            })
            .slice(0, 1)
            .map((p) => (
              <span key={p.time} className="font-metal text-sm text-yellow-400">
                {DRUM_PITCHES[p.pitch]} icin: {PITCH_KEYS[p.pitch] === ' ' ? 'SPACE' : PITCH_KEYS[p.pitch].toUpperCase()}
              </span>
            ))}
        </div>

        {/* Highway */}
        <div className="flex-1 relative bg-[#111] border border-neon-red rounded-lg overflow-hidden mb-2">
          {/* Hit Zone */}
          <div
            className="absolute top-0 bottom-0 bg-yellow-400/20 border-x border-yellow-400 z-10"
            style={{ left: HIT_ZONE_X, width: HIT_ZONE_WIDTH }}
          >
            {showFlash && <div className="absolute inset-0 bg-white/30 animate-pulse" />}
          </div>

          {/* Lanes */}
          {Object.entries(PITCH_POSITIONS).map(([pitch, pos]) => (
            <div
              key={pitch}
              className="absolute left-0 right-0 border-b border-gray-800 flex items-center"
              style={{ top: pos * 50, height: 50 }}
              onClick={() => handleHit(Number(pitch))}
            >
              <span className="absolute left-2 font-metal text-[11px] text-white/70 select-none">
                {DRUM_PITCHES[Number(pitch)]} ({PITCH_KEYS[Number(pitch)] === ' ' ? 'SP' : PITCH_KEYS[Number(pitch)].toUpperCase()})
              </span>
            </div>
          ))}

          {/* Notes */}
          {notes.map((pred, index) => {
            const posX = START_X + (currentTime - pred.time) * diff.noteSpeed
            const posY = PITCH_POSITIONS[pred.pitch] * 50
            if (posX < -50 || posX > 700) return null
            const isHit = hitNotes.has(index)
            const isMissed = posX > HIT_ZONE_X + diff.hitTolerance && !isHit

            return (
              <div
                key={`${pred.time}-${index}`}
                className="absolute w-5 h-5 rounded flex items-center justify-center transition-transform"
                style={{
                  left: posX,
                  top: posY + 15,
                  backgroundColor: isMissed ? '#FF0000' : isHit ? '#00FF00' : PITCH_COLORS[pred.pitch],
                  borderWidth: Math.abs(posX - HIT_ZONE_X) <= diff.hitTolerance ? 2 : 1,
                  borderColor: Math.abs(posX - HIT_ZONE_X) <= diff.hitTolerance ? '#FFFF00' : '#1C2526',
                  transform: Math.abs(posX - HIT_ZONE_X) <= diff.hitTolerance ? 'scale(1.3)' : 'scale(1)',
                  opacity: isHit ? 0.3 : 1,
                }}
              />
            )
          })}
        </div>

        {/* Feedback */}
        {hitFeedback && (
          <div className="absolute bottom-20 left-0 right-0 text-center animate-zoom-in">
            <span className="font-metal text-2xl text-yellow-400" style={{ textShadow: '0 0 10px rgba(255,255,0,0.5)' }}>
              {hitFeedback}
            </span>
          </div>
        )}

        {/* Nearby notes */}
        <div className="max-h-16 overflow-y-auto">
          {notes
            .filter((p) => Math.abs(p.time - currentTime) <= 0.5)
            .map((p, i) => (
              <span key={`${p.time}-${i}`} className="font-metal text-xs text-white/70 mr-3">
                {DRUM_PITCHES[p.pitch]} @ {p.time.toFixed(2)}s
              </span>
            ))}
        </div>

        {/* Game Over Modal */}
        {gameEnded && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 animate-fade-in">
            <div className="text-center">
              <h2 className="font-metal text-4xl text-neon-red text-glow-red mb-4">Ritual Complete!</h2>
              <p className="font-metal text-lg mb-6">
                Skor: {score} | Combo: {combo}x | Dogruluk: {accuracy}%
              </p>
              <div className="flex gap-4 justify-center">
                <button onClick={restart} className="px-6 py-3 bg-neon-red/30 border border-neon-red rounded-lg font-metal hover:bg-neon-red/50 transition-colors">
                  Yeniden Baslat
                </button>
                <button onClick={() => navigate('/')} className="px-6 py-3 bg-neon-red/30 border border-neon-red rounded-lg font-metal hover:bg-neon-red/50 transition-colors">
                  Ana Menu
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
