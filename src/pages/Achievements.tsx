import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Crown, Target, Zap, Flame, Star, Award } from 'lucide-react'
import BlurCard from '../components/BlurCard'

interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  unlocked: boolean
  progress: number
  maxProgress: number
}

const achievements: Achievement[] = [
  {
    id: 'combo_king',
    title: 'Combo King',
    description: '50x combo yakala',
    icon: <Crown size={28} className="text-yellow-400" />,
    unlocked: false,
    progress: 32,
    maxProgress: 50,
  },
  {
    id: 'score_master',
    title: 'Score Master',
    description: '1000 skor topla',
    icon: <Star size={28} className="text-yellow-400" />,
    unlocked: false,
    progress: 680,
    maxProgress: 1000,
  },
  {
    id: 'precision_drummer',
    title: 'Precision Drummer',
    description: '%90 dogruluk elde et',
    icon: <Target size={28} className="text-green-400" />,
    unlocked: false,
    progress: 78,
    maxProgress: 90,
  },
  {
    id: 'first_blood',
    title: 'First Blood',
    description: 'Ilk oyununu tamamla',
    icon: <Zap size={28} className="text-neon-red" />,
    unlocked: true,
    progress: 1,
    maxProgress: 1,
  },
  {
    id: 'on_fire',
    title: 'On Fire',
    description: '10 oyun ust uste oyna',
    icon: <Flame size={28} className="text-orange-400" />,
    unlocked: false,
    progress: 4,
    maxProgress: 10,
  },
  {
    id: 'metal_god',
    title: 'Metal God',
    description: 'Zor modda %95 dogruluk',
    icon: <Award size={28} className="text-purple-400" />,
    unlocked: false,
    progress: 0,
    maxProgress: 95,
  },
]

export default function Achievements() {
  const navigate = useNavigate()
  const unlockedCount = achievements.filter((a) => a.unlocked).length

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: 'url(/images/drum_background2.jpg)' }}
    >
      <div className="absolute inset-0 bg-dark-overlay" />

      <div className="relative z-10 p-5 pb-24 max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-center mb-6 animate-fade-in">
          <button onClick={() => navigate(-1)} className="absolute left-5 bg-neon-red-dim border border-neon-red rounded-full p-3 hover:bg-neon-red/30 transition-colors">
            <ArrowLeft size={24} className="text-neon-red" />
          </button>
          <h1 className="font-metal text-4xl text-neon-red text-shadow-metal">Basarimlar</h1>
        </div>

        {/* Stats */}
        <div className="text-center mb-8 animate-zoom-in">
          <p className="font-metal text-6xl text-neon-red text-glow-red">{unlockedCount}/{achievements.length}</p>
          <p className="font-body text-metal-gray mt-1">Acilmis Basarim</p>
        </div>

        {/* Achievement List */}
        <div className="space-y-4">
          {achievements.map((achievement, i) => (
            <div key={achievement.id} className="animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
              <BlurCard className={`${achievement.unlocked ? 'border-yellow-500/50' : ''}`}>
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${achievement.unlocked ? 'bg-yellow-500/20' : 'bg-black/30'}`}>
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className={`font-metal text-lg ${achievement.unlocked ? 'text-yellow-400' : 'text-white'}`}>
                        {achievement.title}
                      </h3>
                      {achievement.unlocked && (
                        <span className="bg-yellow-500/20 text-yellow-400 text-xs font-body px-2 py-0.5 rounded-full">
                          Acildi
                        </span>
                      )}
                    </div>
                    <p className="font-body text-sm text-metal-gray mt-0.5">{achievement.description}</p>
                    {/* Progress Bar */}
                    <div className="mt-3">
                      <div className="flex justify-between text-xs font-body text-metal-gray mb-1">
                        <span>{achievement.progress}</span>
                        <span>{achievement.maxProgress}</span>
                      </div>
                      <div className="h-2 bg-black/30 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            achievement.unlocked ? 'bg-yellow-400' : 'bg-neon-red'
                          }`}
                          style={{ width: `${Math.min((achievement.progress / achievement.maxProgress) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </BlurCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
