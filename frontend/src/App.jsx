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


  const charCount = text.length
  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length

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
    setError('')
    // The backend call will be added later (Day 7 and Day 11)
    // console.log('Generate clicked:', { text, language, voice })
    setAudioUrl('https://www.w3schools.com/html/horse.mp3')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-100 flex justify-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <h1 className="text-center text-4xl font-semibold text-rose-400">
          Text to Speech ✨
        </h1>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={MAX_CHARS}
          placeholder="Type or paste your text here..."
          className="mt-8 w-full h-36 rounded-2xl border border-rose-200 bg-amber-50/60 p-4 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
        />

        <p className="mt-2 text-right text-sm text-rose-300">
          Characters: {charCount} / {MAX_CHARS} | Words: {wordCount}
        </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-gray-700 font-medium">Choose Language</label>
            <select
              value={language}
              onChange={handleLanguageChange}
              className="mt-1 w-full rounded-full border border-rose-200 bg-amber-50/60 px-4 py-2 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            >
              {Object.entries(VOICES).map(([code, info]) => (
                <option key={code} value={code}>{info.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium">Voice</label>
            <select
              value={voice}
              onChange={(e) => setVoice(e.target.value)}
              className="mt-1 w-full rounded-full border border-rose-200 bg-amber-50/60 px-4 py-2 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            >
              {VOICES[language].voices.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </div>
        </div>

                <div className="mt-8 flex justify-center">
          <button
            onClick={handleGenerate}
            className="rounded-full bg-gradient-to-b from-rose-300 to-rose-400 px-10 py-3 text-lg font-medium text-white shadow-md transition hover:from-rose-400 hover:to-rose-500 active:scale-95"
          >
            Generate Speech 🎵
          </button>
        </div>

        {error && (
          <div className="mt-5 flex justify-center">
            <p className="rounded-xl border border-rose-200 bg-rose-100 px-5 py-2 text-rose-700">
              ⚠️ {error}
            </p>
          </div>
        )}

                <div className="mt-8 flex justify-center">
          <audio
            controls
            src={audioUrl || undefined}
            className="w-full max-w-md"
          />
        </div>

        <div className="mt-4 flex justify-center">
          {audioUrl ? (
            <a
              href={audioUrl}
              download="speech.mp3"
              className="rounded-xl border border-rose-200 bg-amber-50 px-5 py-2 text-gray-700 shadow-sm hover:bg-rose-50"
            >
              ⬇ Download Audio ♡
            </a>
          ) : (
            <button
              disabled
              className="cursor-not-allowed rounded-xl border border-rose-100 bg-gray-100 px-5 py-2 text-gray-400"
            >
              ⬇ Download Audio ♡
            </button>
          )}
        </div>

      </div>
    </div>
  )
}

export default App