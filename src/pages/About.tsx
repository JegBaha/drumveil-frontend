import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ArrowLeft, ChevronDown, Zap, Music, Brain, Rocket } from 'lucide-react'
import BlurCard from '../components/BlurCard'

interface CollapsibleProps {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
  defaultOpen?: boolean
}

function Collapsible({ title, icon, children, defaultOpen = false }: CollapsibleProps) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <BlurCard className="mb-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="font-metal text-lg text-neon-red">{title}</h3>
        </div>
        <ChevronDown
          size={20}
          className={`text-neon-red transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-[500px] mt-4' : 'max-h-0'}`}>
        {children}
      </div>
    </BlurCard>
  )
}

export default function About() {
  const navigate = useNavigate()

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: 'url(/images/drum_background.jpg)' }}
    >
      <div className="absolute inset-0 bg-dark-overlay" />

      <div className="relative z-10 p-5 pb-24 max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-center mb-8 animate-fade-in">
          <button onClick={() => navigate(-1)} className="absolute left-5 bg-neon-red-dim border border-neon-red rounded-full p-3 hover:bg-neon-red/30 transition-colors">
            <ArrowLeft size={24} className="text-neon-red" />
          </button>
          <h1 className="font-metal text-4xl text-neon-red text-shadow-metal">About</h1>
        </div>

        {/* Hero */}
        <div className="text-center mb-8 animate-zoom-in">
          <h2 className="font-metal text-3xl text-neon-red text-glow-red mb-3">Drumveil Ritual</h2>
          <p className="font-body text-metal-gray leading-relaxed">
            Metal muzik icin olusturulmus, derin ogrenme tabanli davul nota cikarma projesi.
            Spiritbox, Architects gibi gruplarin karmasik ritim yapilarini analiz ederek
            davul notalarini MIDI formatinda cikarir.
          </p>
        </div>

        <Collapsible
          title="Nasil Calisir?"
          icon={<Zap size={20} className="text-neon-red" />}
          defaultOpen
        >
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-neon-red rounded-full flex items-center justify-center flex-shrink-0 font-metal text-dark-surface">1</div>
              <div>
                <p className="font-body font-bold text-sm mb-1">Model Egitimi</p>
                <p className="font-body text-sm text-metal-gray">Slakh veri seti kullanilarak davul patternleri ogretilir.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-neon-red rounded-full flex items-center justify-center flex-shrink-0 font-metal text-dark-surface">2</div>
              <div>
                <p className="font-body font-bold text-sm mb-1">Ses Ayristirma</p>
                <p className="font-body text-sm text-metal-gray">Demucs ile metal sarkilar davul, gitar, vokal olarak ayristirilir.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-neon-red rounded-full flex items-center justify-center flex-shrink-0 font-metal text-dark-surface">3</div>
              <div>
                <p className="font-body font-bold text-sm mb-1">Nota Cikarma</p>
                <p className="font-body text-sm text-metal-gray">Izole edilmis davul sinyalleri analiz edilerek MIDI dosyasi uretilir.</p>
              </div>
            </div>
          </div>
        </Collapsible>

        <Collapsible
          title="Teknoloji Stack"
          icon={<Brain size={20} className="text-neon-red" />}
        >
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: 'PyTorch', desc: 'Model egitimi' },
              { name: 'Demucs', desc: 'Ses ayristirma' },
              { name: 'Onsets & Frames', desc: 'Nota tespiti' },
              { name: 'Slakh 2100', desc: 'Egitim verisi' },
              { name: 'React + Vite', desc: 'Frontend' },
              { name: 'Tailwind CSS', desc: 'Styling' },
            ].map((tech) => (
              <div key={tech.name} className="bg-black/30 rounded-lg p-3 border border-neon-red/10">
                <p className="font-body font-bold text-sm text-neon-red">{tech.name}</p>
                <p className="font-body text-xs text-metal-gray">{tech.desc}</p>
              </div>
            ))}
          </div>
        </Collapsible>

        <Collapsible
          title="Hedef Gruplar"
          icon={<Music size={20} className="text-neon-red" />}
        >
          <div className="flex flex-wrap gap-2">
            {['Spiritbox', 'Architects', 'Sleep Token', 'Periphery', 'Meshuggah', 'Gojira', 'Knocked Loose', 'Polaris'].map((band) => (
              <span key={band} className="bg-neon-red/10 border border-neon-red/30 rounded-full px-4 py-1.5 font-body text-sm">
                {band}
              </span>
            ))}
          </div>
        </Collapsible>

        <Collapsible
          title="Gelecek Planlari"
          icon={<Rocket size={20} className="text-neon-red" />}
        >
          <ul className="space-y-2">
            {[
              'Gercek zamanli ses isleme',
              'Daha fazla veri seti ile egitim',
              'Farkli muzik turleri destegi',
              'Topluluk ozellikleri',
              'MIDI export iyilestirmeleri',
              'Model optimizasyonu ve hafifletme',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-neon-red rounded-full" />
                <span className="font-body text-sm text-metal-gray">{item}</span>
              </li>
            ))}
          </ul>
        </Collapsible>
      </div>
    </div>
  )
}
