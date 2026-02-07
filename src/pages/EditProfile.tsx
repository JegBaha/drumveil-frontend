import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import BlurCard from '../components/BlurCard'

export default function EditProfile() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('Baa')
  const [bio, setBio] = useState('Drum sever!')

  const saveProfile = () => {
    console.log('Profil kaydedildi:', { username, bio })
    navigate(-1)
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: 'url(/images/drum_background.jpg)' }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/90" />

      <div className="relative z-10 p-5 pb-24 max-w-lg mx-auto flex flex-col items-center justify-center min-h-screen">
        <button onClick={() => navigate(-1)} className="absolute top-6 left-5 bg-neon-red-dim border border-neon-red rounded-full p-3 hover:bg-neon-red/30 transition-colors">
          <ArrowLeft size={24} className="text-neon-red" />
        </button>

        <h1 className="font-metal text-4xl text-neon-red text-shadow-metal mb-6 animate-zoom-in">
          Profili Duzenle
        </h1>

        <BlurCard className="w-full">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Kullanici Adi"
            className="w-full bg-neon-red-dim border border-neon-red rounded-xl p-3 mb-3 font-body text-white placeholder-metal-gray outline-none focus:ring-2 focus:ring-neon-red/50"
          />
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Biyografi"
            rows={3}
            className="w-full bg-neon-red-dim border border-neon-red rounded-xl p-3 mb-4 font-body text-white placeholder-metal-gray outline-none focus:ring-2 focus:ring-neon-red/50 resize-none"
          />
          <button
            onClick={saveProfile}
            className="w-full bg-neon-red py-3 rounded-xl font-body font-semibold text-dark-surface hover:brightness-110 transition-all active:scale-95"
          >
            Kaydet
          </button>
        </BlurCard>
      </div>
    </div>
  )
}
