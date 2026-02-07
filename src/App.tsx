import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import DrumNotes from './pages/DrumNotes'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import Social from './pages/Social'
import Chat from './pages/Chat'
import Settings from './pages/Settings'
import Upload from './pages/Upload'
import About from './pages/About'
import Achievements from './pages/Achievements'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/drums" element={<DrumNotes />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/social" element={<Social />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/about" element={<About />} />
          <Route path="/achievements" element={<Achievements />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
