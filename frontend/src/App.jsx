import ErrorMessage from './components/ErrorMessage'
import GenerateButton from './components/GenerateButton'
import TextInput from './components/TextInput'
import LanguageSelector from './components/LanguageSelector'
import VoiceSelector from './components/VoiceSelector'
import AudioPlayer from './components/AudioPlayer'
import DownloadButton from './components/DownloadButton'
import { useState } from 'react'

const MAX_CHARS = 500

//the voice data
const VOICES = {
  'en-US': {
    label: 'English',
    voices: ['Sophia (Warm & Gentle)', 'Daniel (Calm & Clear)'],
  },
  'hi-IN': {
    label: 'Hindi',
    voices: ['Ananya (Soft & Friendly)', 'Rohan (Deep & Steady)'],
  },
  'es-ES': {
    label: 'Spanish',
    voices: ['Lucia (Bright & Lively)', 'Mateo (Warm & Smooth)'],
  },
}

function App() {
  const [text, setText] = useState('')


  const [language, setLanguage] = useState('en-US')
  const [voice, setVoice] = useState(VOICES['en-US'].voices[0])
  const [error, setError] = useState('')
  const [audioUrl, setAudioUrl] = useState('')


  function handleLanguageChange(e) {
    const newLanguage = e.target.value
    setLanguage(newLanguage)
    setVoice(VOICES[newLanguage].voices[0])
  }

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

        <TextInput text={text} onChange={setText} maxChars={MAX_CHARS} />

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <LanguageSelector
            languages={VOICES}
            value={language}
            onChange={handleLanguageChange}
          />
          <VoiceSelector
            voices={VOICES[language].voices}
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