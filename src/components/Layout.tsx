import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Home, Drum, User, Users, MessageCircle, Settings, Upload, Info, Trophy } from 'lucide-react'

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/drums', icon: Drum, label: 'Drums' },
  { path: '/profile', icon: User, label: 'Profile' },
  { path: '/social', icon: Users, label: 'Social' },
  { path: '/chat', icon: MessageCircle, label: 'Chat' },
  { path: '/upload', icon: Upload, label: 'Upload' },
  { path: '/achievements', icon: Trophy, label: 'Achievements' },
  { path: '/settings', icon: Settings, label: 'Settings' },
  { path: '/about', icon: Info, label: 'About' },
]

export default function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const isDrumNotes = location.pathname === '/drums'

  return (
    <div className="min-h-screen flex flex-col">
      <Outlet />
      {!isDrumNotes && (
        <nav className="fixed bottom-0 left-0 right-0 bg-dark-card/95 backdrop-blur-md border-t border-neon-red-border z-50">
          <div className="max-w-2xl mx-auto flex justify-around items-center py-2 px-1">
            {navItems.map(({ path, icon: Icon, label }) => {
              const isActive = location.pathname === path
              return (
                <button
                  key={path}
                  onClick={() => navigate(path)}
                  className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'text-neon-red scale-110'
                      : 'text-metal-gray hover:text-neon-red hover:scale-105'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-[10px] font-body">{label}</span>
                </button>
              )
            })}
          </div>
        </nav>
      )}
    </div>
  )
}
