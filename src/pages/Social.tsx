import { useNavigate } from 'react-router-dom'
import { useState, useCallback } from 'react'
import { ArrowLeft, Heart, MessageSquare, X } from 'lucide-react'

interface Post {
  id: number
  user: string
  content: string
  likes: number
  comments: number
}

interface UserProfile {
  username: string
  level: number
  favoriteGenres: string[]
  status: 'online' | 'offline'
}

const mockPosts: Post[] = [
  { id: 1, user: 'MetalHead42', content: 'New drum cover uploaded! #MetalCore', likes: 128, comments: 15 },
  { id: 2, user: 'DrumVeilFan', content: 'Just hit a 50x combo in Drumveil Ritual!', likes: 85, comments: 10 },
  { id: 3, user: 'RiffMaster', content: 'Check out my latest track on SoundCloud!', likes: 203, comments: 22 },
]

const mockProfiles: UserProfile[] = [
  { username: 'MetalHead42', level: 12, favoriteGenres: ['Metalcore', 'Deathcore', 'Progressive Metal'], status: 'online' },
  { username: 'DrumVeilFan', level: 8, favoriteGenres: ['Metalcore', 'Hardcore', 'Punk'], status: 'offline' },
  { username: 'RiffMaster', level: 15, favoriteGenres: ['Thrash Metal', 'Heavy Metal', 'Power Metal'], status: 'online' },
]

export default function Social() {
  const navigate = useNavigate()
  const [posts, setPosts] = useState(mockPosts)
  const [friends, setFriends] = useState(['MetalHead42', 'DrumVeilFan'])
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null)

  const handleLike = useCallback((postId: number) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p)))
  }, [])

  const handleViewProfile = useCallback((username: string) => {
    const profile = mockProfiles.find((p) => p.username === username)
    if (profile) setSelectedProfile(profile)
  }, [])

  const handleAddFriend = useCallback((username: string) => {
    if (friends.includes(username)) return
    setFriends((prev) => [...prev, username])
    setSelectedProfile(null)
  }, [friends])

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
          <h1 className="font-metal text-4xl md:text-5xl text-neon-red text-shadow-metal">Social Ritual</h1>
        </div>

        {/* Posts */}
        <div className="flex flex-col gap-4">
          {posts.map((post, i) => (
            <div
              key={post.id}
              className="bg-neon-red-dim border border-neon-red rounded-xl p-4 animate-fade-in"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <button
                onClick={() => handleViewProfile(post.user)}
                className="font-metal text-lg text-white hover:text-neon-red transition-colors"
              >
                {post.user} {friends.includes(post.user) && <span className="text-metal-gray text-sm">(Arkadas)</span>}
              </button>
              <p className="font-body text-metal-gray mt-1 mb-3">{post.content}</p>
              <div className="flex justify-between">
                <button
                  onClick={() => handleLike(post.id)}
                  className="flex items-center gap-1.5 text-white hover:text-neon-red transition-colors group"
                >
                  <Heart size={18} className="group-hover:scale-125 transition-transform" />
                  <span className="font-body text-sm">{post.likes} Likes</span>
                </button>
                <button className="flex items-center gap-1.5 text-white">
                  <MessageSquare size={18} />
                  <span className="font-body text-sm">{post.comments} Comments</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Profile Modal */}
      {selectedProfile && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-5">
          <div className="bg-dark-card border border-neon-red rounded-xl p-6 w-full max-w-sm animate-zoom-in">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-metal text-2xl text-neon-red">Kullanici Profili</h2>
              <button onClick={() => setSelectedProfile(null)} className="text-neon-red hover:scale-110 transition-transform">
                <X size={24} />
              </button>
            </div>
            <div className="text-center">
              <p className="font-metal text-xl mb-2">{selectedProfile.username}</p>
              <p className="font-body text-metal-gray text-sm mb-1">
                Durum: {selectedProfile.status === 'online' ? 'Cevrimici' : 'Cevrimdisi'}
              </p>
              <p className="font-body text-metal-gray text-sm mb-1">Seviye: {selectedProfile.level}</p>
              <p className="font-body text-metal-gray text-sm mb-4">
                Sevdigi Turler: {selectedProfile.favoriteGenres.join(', ')}
              </p>
              <button
                onClick={() => handleAddFriend(selectedProfile.username)}
                disabled={friends.includes(selectedProfile.username)}
                className={`w-full py-3 rounded-xl font-body font-semibold transition-all ${
                  friends.includes(selectedProfile.username)
                    ? 'bg-neon-red/30 text-metal-gray cursor-not-allowed'
                    : 'bg-neon-red text-white hover:brightness-110 active:scale-95'
                }`}
              >
                {friends.includes(selectedProfile.username) ? 'Arkadas' : 'Arkadas Ekle'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
