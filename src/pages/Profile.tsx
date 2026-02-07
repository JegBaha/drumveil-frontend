import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit } from 'lucide-react'
import BlurCard from '../components/BlurCard'

const dummyData = {
  name: 'Baa',
  avatar: 'https://v2.convertapi.com/d/zj7i7mrr76kua6vk2jha3uarz4p2ob7z/2023-10-12-Sleep-Token-II-Day-1-138-300x300.jpg',
  favoriteGenres: ['Heavy Metal', 'Progressive Metal', 'Punk Rock', 'Grunge'],
  level: 'Pro Drummer',
  uploadedSongs: [
    { id: '1', title: 'Vore', artist: 'Sleep Token', duration: '5:31' },
    { id: '2', title: 'Black Hole', artist: 'Architects', duration: '5:01' },
    { id: '3', title: 'No Loss, No Love', artist: 'Spiritbox', duration: '2:49' },
  ],
}

export default function Profile() {
  const navigate = useNavigate()

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: 'url(/images/drum_background.jpg)' }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/90" />

      <div className="relative z-10 p-5 pb-24 max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <button onClick={() => navigate(-1)} className="bg-neon-red-dim border border-neon-red rounded-full p-3 hover:bg-neon-red/30 transition-colors">
            <ArrowLeft size={24} className="text-neon-red" />
          </button>
          <button onClick={() => navigate('/edit-profile')} className="bg-neon-red-dim border border-neon-red rounded-full p-3 hover:bg-neon-red/30 transition-colors">
            <Edit size={24} className="text-neon-red" />
          </button>
        </div>

        {/* Avatar */}
        <div className="flex flex-col items-center mb-8 animate-zoom-in">
          <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-neon-red relative">
            <img src={dummyData.avatar} alt="Avatar" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-neon-red/50 to-transparent" />
          </div>
          <h2 className="font-metal text-3xl text-neon-red text-glow-red mt-3">{dummyData.name}</h2>
        </div>

        {/* Level */}
        <div className="animate-fade-in mb-5" style={{ animationDelay: '200ms' }}>
          <BlurCard>
            <h3 className="font-metal text-xl text-neon-red mb-2">Level</h3>
            <p className="font-body font-bold text-lg">{dummyData.level}</p>
          </BlurCard>
        </div>

        {/* Favorite Genres */}
        <div className="animate-fade-in mb-5" style={{ animationDelay: '400ms' }}>
          <BlurCard>
            <h3 className="font-metal text-xl text-neon-red mb-3">Favorite Genres</h3>
            <div className="flex flex-wrap gap-2">
              {dummyData.favoriteGenres.map((genre) => (
                <span
                  key={genre}
                  className="bg-neon-red/20 border border-neon-red rounded-full px-4 py-1 text-sm font-body"
                >
                  {genre}
                </span>
              ))}
            </div>
          </BlurCard>
        </div>

        {/* Uploaded Songs */}
        <div className="animate-fade-in" style={{ animationDelay: '600ms' }}>
          <BlurCard>
            <h3 className="font-metal text-xl text-neon-red mb-3">Uploaded Songs</h3>
            <div className="flex flex-col gap-3">
              {dummyData.uploadedSongs.map((song) => (
                <div
                  key={song.id}
                  className="bg-black/50 rounded-xl p-3 border border-neon-red/20"
                >
                  <p className="font-body font-bold text-neon-red">{song.title}</p>
                  <p className="font-body text-sm">{song.artist}</p>
                  <p className="font-body text-xs text-metal-gray mt-1">{song.duration}</p>
                </div>
              ))}
            </div>
          </BlurCard>
        </div>
      </div>
    </div>
  )
}
