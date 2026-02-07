import { useNavigate } from 'react-router-dom'
import { useState, useCallback } from 'react'
import { ArrowLeft, Send, Users, X, Volume2, VolumeX, Ban, Trash2, MessageCircle } from 'lucide-react'

interface Message {
  id: number
  user: string
  text: string
  isOwnMessage: boolean
  time: string
}

interface Friend {
  id: number
  username: string
  status: 'online' | 'offline'
  isMuted: boolean
  isBlocked: boolean
}

const mockMessages: Message[] = [
  { id: 1, user: 'MetalHead42', text: 'Yo, that drum track was sick!', isOwnMessage: false, time: '10:05' },
  { id: 2, user: 'You', text: 'Thanks, man! Working on a new one!', isOwnMessage: true, time: '10:06' },
  { id: 3, user: 'MetalHead42', text: "Can't wait to see it!", isOwnMessage: false, time: '10:07' },
]

const mockFriends: Friend[] = [
  { id: 1, username: 'MetalHead42', status: 'online', isMuted: false, isBlocked: false },
  { id: 2, username: 'DrumVeilFan', status: 'offline', isMuted: false, isBlocked: false },
  { id: 3, username: 'RiffMaster', status: 'online', isMuted: true, isBlocked: false },
]

export default function Chat() {
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState(mockMessages)
  const [friends, setFriends] = useState(mockFriends)
  const [showFriends, setShowFriends] = useState(false)
  const [addFriendInput, setAddFriendInput] = useState('')
  const [activeTab, setActiveTab] = useState<'friends' | 'settings'>('friends')

  const sendMessage = useCallback(() => {
    if (!message.trim()) return
    setMessages((prev) => [...prev, {
      id: prev.length + 1,
      user: 'You',
      text: message,
      isOwnMessage: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }])
    setMessage('')
  }, [message])

  const addFriend = useCallback(() => {
    if (!addFriendInput.trim()) return
    setFriends((prev) => [...prev, {
      id: prev.length + 1,
      username: addFriendInput,
      status: 'offline',
      isMuted: false,
      isBlocked: false,
    }])
    setAddFriendInput('')
  }, [addFriendInput])

  const toggleMute = useCallback((id: number) => {
    setFriends((prev) => prev.map((f) => (f.id === id ? { ...f, isMuted: !f.isMuted } : f)))
  }, [])

  const toggleBlock = useCallback((id: number) => {
    setFriends((prev) => prev.map((f) => (f.id === id ? { ...f, isBlocked: !f.isBlocked } : f)))
  }, [])

  const removeFriend = useCallback((id: number) => {
    setFriends((prev) => prev.filter((f) => f.id !== id))
  }, [])

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: 'url(/images/drum_background2.jpg)' }}
    >
      <div className="absolute inset-0 bg-dark-overlay" />

      <div className="relative z-10 flex flex-col h-screen max-w-2xl mx-auto p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 animate-fade-in">
          <button onClick={() => navigate(-1)} className="bg-neon-red-dim border border-neon-red rounded-full p-3 hover:bg-neon-red/30 transition-colors">
            <ArrowLeft size={24} className="text-neon-red" />
          </button>
          <h1 className="font-metal text-4xl text-neon-red text-shadow-metal">Chat Ritual</h1>
          <button onClick={() => setShowFriends(true)} className="bg-neon-red-dim border border-neon-red rounded-full p-3 hover:bg-neon-red/30 transition-colors">
            <Users size={24} className="text-neon-red" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto flex flex-col gap-3 mb-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`max-w-[80%] p-3 rounded-xl font-body ${
                msg.isOwnMessage
                  ? 'self-end bg-neon-red-dim border border-neon-red'
                  : 'self-start bg-metal-gray/20 border border-metal-gray'
              }`}
            >
              <p className="font-semibold text-sm mb-1">{msg.user}</p>
              <p className="text-metal-gray text-sm">{msg.text}</p>
              <p className="text-xs text-right mt-1 opacity-70">{msg.time}</p>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="flex gap-3 pb-20">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Mesaj yaz..."
            className="flex-1 bg-neon-red-dim border border-neon-red rounded-xl px-4 py-3 font-body text-white placeholder-metal-gray outline-none focus:ring-2 focus:ring-neon-red/50"
          />
          <button onClick={sendMessage} className="bg-neon-red rounded-xl p-3 hover:brightness-110 transition-all active:scale-95">
            <Send size={20} className="text-dark-surface" />
          </button>
        </div>
      </div>

      {/* Friends Modal */}
      {showFriends && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-5">
          <div className="bg-dark-card border border-neon-red rounded-xl p-6 w-full max-w-md max-h-[80vh] flex flex-col animate-zoom-in">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-metal text-2xl text-neon-red">
                {activeTab === 'friends' ? 'Arkadaslar' : 'Sohbet Ayarlari'}
              </h2>
              <button onClick={() => setShowFriends(false)} className="text-neon-red hover:scale-110 transition-transform">
                <X size={24} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-4">
              {(['friends', 'settings'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 rounded-lg border border-neon-red font-metal text-sm transition-colors ${
                    activeTab === tab ? 'bg-neon-red/30' : 'hover:bg-neon-red/10'
                  }`}
                >
                  {tab === 'friends' ? 'Arkadaslar' : 'Ayarlar'}
                </button>
              ))}
            </div>

            {activeTab === 'friends' ? (
              <div className="flex-1 overflow-y-auto">
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={addFriendInput}
                    onChange={(e) => setAddFriendInput(e.target.value)}
                    placeholder="Kullanici adi veya ID gir..."
                    className="flex-1 bg-neon-red-dim border border-neon-red rounded-lg px-3 py-2 font-body text-sm text-white placeholder-metal-gray outline-none"
                  />
                  <button onClick={addFriend} className="bg-neon-red px-4 rounded-lg font-metal text-sm hover:brightness-110 transition-all">
                    Ekle
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  {friends.map((friend) => (
                    <div key={friend.id} className="flex items-center justify-between bg-neon-red-dim border border-neon-red rounded-lg p-3">
                      <span className="font-body text-sm">
                        {friend.username} <span className="text-metal-gray">({friend.status})</span>
                      </span>
                      <div className="flex gap-1">
                        <button className="p-1.5 hover:bg-neon-red/20 rounded" title="Chat">
                          <MessageCircle size={16} className="text-neon-red" />
                        </button>
                        <button onClick={() => toggleMute(friend.id)} className="p-1.5 hover:bg-neon-red/20 rounded" title="Mute">
                          {friend.isMuted ? <VolumeX size={16} className="text-neon-red" /> : <Volume2 size={16} className="text-neon-red" />}
                        </button>
                        <button onClick={() => toggleBlock(friend.id)} className="p-1.5 hover:bg-neon-red/20 rounded" title="Block">
                          <Ban size={16} className="text-neon-red" />
                        </button>
                        <button onClick={() => removeFriend(friend.id)} className="p-1.5 hover:bg-neon-red/20 rounded" title="Remove">
                          <Trash2 size={16} className="text-neon-red" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="font-body">Bildirimler: Acik</p>
                <p className="font-body">Tema: Koyu</p>
                <button className="w-full bg-neon-red py-3 rounded-lg font-body font-semibold text-dark-surface hover:brightness-110 transition-all">
                  Ayarlari Kaydet
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
