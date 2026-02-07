import { useNavigate } from 'react-router-dom'
import { useState, useRef } from 'react'
import { ArrowLeft, Upload as UploadIcon, Music, FileAudio, AlertCircle, CheckCircle } from 'lucide-react'
import BlurCard from '../components/BlurCard'

type UploadStatus = 'idle' | 'selected' | 'processing' | 'done'

export default function Upload() {
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<UploadStatus>('idle')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (selected) {
      setFile(selected)
      setStatus('selected')
    }
  }

  const handleProcess = () => {
    if (!file) return
    setStatus('processing')
    // Simulate processing
    setTimeout(() => setStatus('done'), 3000)
  }

  const handleReset = () => {
    setFile(null)
    setStatus('idle')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: 'url(/images/drum_background3.jpg)' }}
    >
      <div className="absolute inset-0 bg-dark-overlay" />

      <div className="relative z-10 p-5 pb-24 max-w-lg mx-auto flex flex-col items-center justify-center min-h-screen">
        <button onClick={() => navigate(-1)} className="absolute top-6 left-5 bg-neon-red-dim border border-neon-red rounded-full p-3 hover:bg-neon-red/30 transition-colors">
          <ArrowLeft size={24} className="text-neon-red" />
        </button>

        <h1 className="font-metal text-4xl text-neon-red text-shadow-metal mb-8 animate-zoom-in">
          Muzik Yukle
        </h1>

        <BlurCard className="w-full animate-fade-in">
          {status === 'idle' && (
            <div>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-neon-red/50 rounded-xl p-10 flex flex-col items-center gap-4 cursor-pointer hover:bg-neon-red/5 transition-colors group"
              >
                <UploadIcon size={48} className="text-neon-red group-hover:scale-110 transition-transform" />
                <p className="font-body text-center text-metal-gray">
                  Bir muzik dosyasi sec
                </p>
                <p className="font-body text-xs text-metal-gray/60">
                  MP3, WAV, FLAC, OGG
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          )}

          {status === 'selected' && file && (
            <div className="text-center">
              <FileAudio size={48} className="text-neon-red mx-auto mb-4" />
              <p className="font-body font-bold mb-1">{file.name}</p>
              <p className="font-body text-xs text-metal-gray mb-6">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
              <button
                onClick={handleProcess}
                className="w-full bg-neon-red py-3 rounded-xl font-metal text-dark-surface text-lg hover:brightness-110 transition-all active:scale-95 mb-3"
              >
                Davul Notalarini Cikar
              </button>
              <button onClick={handleReset} className="font-body text-sm text-metal-gray hover:text-white transition-colors">
                Farkli dosya sec
              </button>
            </div>
          )}

          {status === 'processing' && (
            <div className="text-center py-6">
              <div className="w-16 h-16 border-4 border-neon-red/30 border-t-neon-red rounded-full animate-spin mx-auto mb-4" />
              <p className="font-metal text-xl text-neon-red mb-2">Isleniyor...</p>
              <p className="font-body text-sm text-metal-gray">Demucs ile ses ayristirma yapiliyor</p>
            </div>
          )}

          {status === 'done' && (
            <div className="text-center py-6">
              <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
              <p className="font-metal text-xl text-neon-red mb-2">Tamamlandi!</p>
              <div className="bg-black/40 rounded-xl p-4 mb-4 border border-neon-red/20">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle size={16} className="text-yellow-500" />
                  <p className="font-body text-xs text-yellow-500">Backend henuz hazir degil</p>
                </div>
                <p className="font-body text-sm text-metal-gray">
                  Model egitimi tamamlandiginda bu ekran uzerinden gercek MIDI cikti alabileceksiniz.
                </p>
              </div>
              <button onClick={handleReset} className="w-full bg-neon-red py-3 rounded-xl font-body font-semibold text-dark-surface hover:brightness-110 transition-all active:scale-95">
                Yeni Dosya Yukle
              </button>
            </div>
          )}
        </BlurCard>

        {/* Supported Formats */}
        <div className="mt-6 animate-fade-in" style={{ animationDelay: '400ms' }}>
          <BlurCard className="w-full">
            <div className="flex items-center gap-2 mb-3">
              <Music size={18} className="text-neon-red" />
              <h3 className="font-metal text-sm text-neon-red">Desteklenen Formatlar</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['MP3', 'WAV', 'FLAC', 'OGG', 'M4A'].map((f) => (
                <span key={f} className="bg-neon-red/10 border border-neon-red/30 rounded-lg px-3 py-1 font-body text-xs text-metal-gray">
                  .{f.toLowerCase()}
                </span>
              ))}
            </div>
          </BlurCard>
        </div>
      </div>
    </div>
  )
}
