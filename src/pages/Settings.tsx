import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ArrowLeft, Volume2, Palette, Bell, User, Info } from 'lucide-react'
import BlurCard from '../components/BlurCard'

interface ToggleProps {
  label: string
  enabled: boolean
  onToggle: () => void
}

function Toggle({ label, enabled, onToggle }: ToggleProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="font-body text-sm">{label}</span>
      <button
        onClick={onToggle}
        className={`w-12 h-6 rounded-full transition-colors relative ${enabled ? 'bg-neon-red' : 'bg-metal-gray/30'}`}
      >
        <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${enabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
      </button>
    </div>
  )
}

export default function Settings() {
  const navigate = useNavigate()
  const [settings, setSettings] = useState({
    themeMusic: true,
    sfx: true,
    darkMode: true,
    neonEffects: true,
    notifications: false,
    pushNotifications: false,
  })

  const toggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: 'url(/images/drum_background2.jpg)' }}
    >
      <div className="absolute inset-0 bg-dark-overlay" />

      <div className="relative z-10 p-5 pb-24 max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center justify-center mb-8 animate-fade-in">
          <button onClick={() => navigate(-1)} className="absolute left-5 bg-neon-red-dim border border-neon-red rounded-full p-3 hover:bg-neon-red/30 transition-colors">
            <ArrowLeft size={24} className="text-neon-red" />
          </button>
          <h1 className="font-metal text-4xl text-neon-red text-shadow-metal">Ayarlar</h1>
        </div>

        {/* Audio Settings */}
        <div className="mb-5 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <BlurCard>
            <div className="flex items-center gap-2 mb-3">
              <Volume2 size={20} className="text-neon-red" />
              <h3 className="font-metal text-lg text-neon-red">Ses Ayarlari</h3>
            </div>
            <Toggle label="Tema Muzigi" enabled={settings.themeMusic} onToggle={() => toggle('themeMusic')} />
            <Toggle label="Ses Efektleri" enabled={settings.sfx} onToggle={() => toggle('sfx')} />
          </BlurCard>
        </div>

        {/* Appearance */}
        <div className="mb-5 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <BlurCard>
            <div className="flex items-center gap-2 mb-3">
              <Palette size={20} className="text-neon-red" />
              <h3 className="font-metal text-lg text-neon-red">Gorunum</h3>
            </div>
            <Toggle label="Karanlik Mod" enabled={settings.darkMode} onToggle={() => toggle('darkMode')} />
            <Toggle label="Neon Efektleri" enabled={settings.neonEffects} onToggle={() => toggle('neonEffects')} />
          </BlurCard>
        </div>

        {/* Notifications */}
        <div className="mb-5 animate-fade-in" style={{ animationDelay: '300ms' }}>
          <BlurCard>
            <div className="flex items-center gap-2 mb-3">
              <Bell size={20} className="text-neon-red" />
              <h3 className="font-metal text-lg text-neon-red">Bildirimler</h3>
            </div>
            <Toggle label="Uygulama Bildirimleri" enabled={settings.notifications} onToggle={() => toggle('notifications')} />
            <Toggle label="Push Bildirimleri" enabled={settings.pushNotifications} onToggle={() => toggle('pushNotifications')} />
          </BlurCard>
        </div>

        {/* Account */}
        <div className="mb-5 animate-fade-in" style={{ animationDelay: '400ms' }}>
          <BlurCard>
            <div className="flex items-center gap-2 mb-3">
              <User size={20} className="text-neon-red" />
              <h3 className="font-metal text-lg text-neon-red">Hesap</h3>
            </div>
            <button
              onClick={() => navigate('/edit-profile')}
              className="w-full text-left py-2 font-body text-sm text-metal-gray hover:text-white transition-colors"
            >
              Profili Duzenle
            </button>
            <button className="w-full text-left py-2 font-body text-sm text-metal-gray hover:text-white transition-colors">
              Sifre Degistir
            </button>
            <button className="w-full text-left py-2 font-body text-sm text-neon-red hover:brightness-125 transition-all">
              Cikis Yap
            </button>
          </BlurCard>
        </div>

        {/* About */}
        <div className="animate-fade-in" style={{ animationDelay: '500ms' }}>
          <BlurCard>
            <div className="flex items-center gap-2 mb-3">
              <Info size={20} className="text-neon-red" />
              <h3 className="font-metal text-lg text-neon-red">Hakkinda</h3>
            </div>
            <p className="font-body text-sm text-metal-gray">Drumveil Ritual v1.0.0</p>
            <p className="font-body text-sm text-metal-gray">Metal muzik icin olusturulmus davul nota cikarma araci</p>
            <button
              onClick={() => navigate('/about')}
              className="mt-2 text-neon-red font-body text-sm hover:underline"
            >
              Daha fazla bilgi
            </button>
          </BlurCard>
        </div>
      </div>
    </div>
  )
}
