import { useNavigate } from 'react-router-dom'
import { useRef, useState, useEffect } from 'react'
import { Flame, Drum, User, Users, MessageCircle, Settings, Trophy, Volume2, VolumeX } from 'lucide-react'

const sideButtons = [
  { path: '/profile', icon: User, label: 'Profile' },
  { path: '/social', icon: Users, label: 'Social' },
  { path: '/chat', icon: MessageCircle, label: 'Chat' },
  { path: '/settings', icon: Settings, label: 'Settings' },
  { path: '/achievements', icon: Trophy, label: 'Achievements' },
]

export default function Home() {
  const navigate = useNavigate()
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)

  useEffect(() => {
    audioRef.current = new Audio('/sounds/theme_music.mp3')
    audioRef.current.loop = true
    return () => {
      audioRef.current?.pause()
      audioRef.current = null
    }
  }, [])

  const toggleMusic = () => {
    if (!audioRef.current) return
    if (isMusicPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsMusicPlaying(!isMusicPlaying)
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: 'url(/images/drum_background2.jpg)' }}
    >
      <div className="absolute inset-0 bg-dark-overlay" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-5 pb-20">
        {/* Music Toggle */}
        <button
          onClick={toggleMusic}
          className="absolute top-6 left-5 bg-neon-red-dim border border-neon-red rounded-full p-3 hover:bg-neon-red/30 transition-colors"
        >
          {isMusicPlaying ? <Volume2 size={24} className="text-neon-red" /> : <VolumeX size={24} className="text-neon-red" />}
        </button>

        {/* Title */}
        <h1 className="font-metal text-5xl md:text-7xl text-neon-red text-shadow-metal text-center animate-zoom-in mb-8">
          Drumveil Ritual
        </h1>

        {/* Side Navigation */}
        <div className="absolute right-5 top-24 flex flex-col gap-3">
          {sideButtons.map(({ path, icon: Icon, label }, i) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="bg-neon-red-dim border border-neon-red rounded-full p-3 hover:bg-neon-red/30 transition-all hover:scale-110 group"
              style={{ animationDelay: `${i * 100}ms` }}
              title={label}
            >
              <Icon size={24} className="text-neon-red" />
            </button>
          ))}
        </div>

        {/* Main Action Buttons */}
        <div className="w-full max-w-md flex flex-col gap-4 animate-slide-up mt-auto">
          <button
            onClick={() => navigate('/drums')}
            className="flex items-center gap-3 bg-neon-red px-6 py-4 rounded-2xl border-2 border-metal-gray hover:brightness-110 transition-all hover:scale-[1.02] active:scale-95"
          >
            <Flame size={24} className="text-dark-surface" />
            <span className="font-metal text-lg text-dark-surface">Unleash the Drums</span>
          </button>
          <button
            onClick={() => navigate('/upload')}
            className="flex items-center gap-3 bg-neon-red px-6 py-4 rounded-2xl border-2 border-metal-gray hover:brightness-110 transition-all hover:scale-[1.02] active:scale-95"
          >
            <Drum size={24} className="text-dark-surface" />
            <span className="font-metal text-lg text-dark-surface">Davul Notalarini Cikar</span>
          </button>
        </div>
      </div>
    </div>
  )
}
