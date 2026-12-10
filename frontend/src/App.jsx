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

function listToMap(list) {
  const map = {}
  list.forEach((lang) => {
    map[lang.code] = { label: lang.label, voices: lang.voices }
  })
  return map
}

function App() {
  const [voices, setVoices] = useState(VOICES)
  //const [voices] = useState(VOICES)
  const [text, setText] = useState('')

  const [language, setLanguage] = useState('en-US')
  const [voice, setVoice] = useState(voices['en-US'].voices[0])
  const [error, setError] = useState('')
  const [audioUrl, setAudioUrl] = useState('')
  const [backendStatus, setBackendStatus] = useState('checking')
  const [loading, setLoading] = useState(false)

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

  useEffect(() => {
    fetch('http://localhost:8080/api/voices')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load voices')
        return response.json()
      })
      .then((list) => setVoices(listToMap(list)))
      .catch(() => setError('Could not load voices from the server. Using the default list.'))
  }, [])

  async function handleGenerate() {
  // remove any previous audio first, so stale audio never stays active
  if (audioUrl) URL.revokeObjectURL(audioUrl)
  setAudioUrl('')

  if (text.trim() === '') {
    setError('Please enter some text to generate speech.')
    return
  }
  if (text.length > MAX_CHARS) {
    setError(`Text must be at most ${MAX_CHARS} characters.`)
    return
  }

  setError('')
  setLoading(true)

  try {
    const response = await fetch('http://localhost:8080/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, language, voice }),
    })

    if (!response.ok) {
      let message = 'Something went wrong. Please try again.'
      try {
        const err = await response.json()
        if (err.message) message = err.message
      } catch {
        // the error body was not JSON, keep the default message
      }
      throw new Error(message)
    }

    const blob = await response.blob()
    setAudioUrl(URL.createObjectURL(blob))
  } catch (e) {
    if (e instanceof TypeError) {
      setError('Cannot reach the server. Please check that the backend is running.')
    } else {
      setError(e.message)
    }
  } finally {
    setLoading(false)
  }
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

        <GenerateButton onClick={handleGenerate} loading={loading} />
        <ErrorMessage message={error} />
        <AudioPlayer src={audioUrl} />
        <DownloadButton audioUrl={audioUrl} />
      </div>
    </div>
  )
}
export default App