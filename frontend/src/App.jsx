import ErrorMessage from './components/ErrorMessage'
import GenerateButton from './components/GenerateButton'
import TextInput from './components/TextInput'
import LanguageSelector from './components/LanguageSelector'
import VoiceSelector from './components/VoiceSelector'
import AudioPlayer from './components/AudioPlayer'
import DownloadButton from './components/DownloadButton'
import { VOICES } from './data/voices'
import { useState, useEffect } from 'react'

const MAX_CHARS = 500

function App() {
  const [voices] = useState(VOICES)
  const [text, setText] = useState('')

  const [language, setLanguage] = useState('en-US')
  const [voice, setVoice] = useState(voices['en-US'].voices[0])
  const [error, setError] = useState('')
  const [audioUrl, setAudioUrl] = useState('')
  const [backendStatus, setBackendStatus] = useState('checking')

  function handleLanguageChange(e) {
    const newLanguage = e.target.value
    setLanguage(newLanguage)
    setVoice(voices[newLanguage].voices[0])
  }

  useEffect(() => {
    fetch('http://localhost:8080/api/health')
      .then((response) => {
        if (!response.ok) throw new Error('Bad response')
          return response.json()
        })
      .then((data) => setBackendStatus(data.status === 'UP' ? 'connected' : 'error'))
      .catch(() => setBackendStatus('error'))
  }, [])

  function handleGenerate() {
    if (text.trim() === '') {
      setError('Please enter some text to generate speech.')
      return
    }
    if (text.length > MAX_CHARS) {
      setError(`Text must be at most ${MAX_CHARS} characters.`)
      return
    }
    setError('')
    // The backend call will be added later (Day 7 and Day 11)
    console.log('Generate clicked:', { text, language, voice })
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-100 flex justify-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <h1 className="text-center text-4xl font-semibold text-rose-400">
          Text to Speech ✨
        </h1>

          <p className="mt-2 text-center text-sm text-rose-300">
            Backend:{' '}
            {backendStatus === 'checking' && 'checking...'}
            {backendStatus === 'connected' && 'connected ✅'}
            {backendStatus === 'error' && 'not reachable ❌'}
          </p>
          
        <TextInput text={text} onChange={setText} maxChars={MAX_CHARS} />
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <LanguageSelector
            languages={voices}
            value={language}
            onChange={handleLanguageChange}
          />
          <VoiceSelector
            voices={voices[language].voices}
            value={voice}
            onChange={setVoice}
          />     
        </div>

        <GenerateButton onClick={handleGenerate} />
        <ErrorMessage message={error} />
        <AudioPlayer src={audioUrl} />
        <DownloadButton audioUrl={audioUrl} />
      </div>
    </div>
  )
}
export default App