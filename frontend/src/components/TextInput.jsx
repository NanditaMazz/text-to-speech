function TextInput({ text, onChange, maxChars }) {
  const charCount = text.length
  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxChars}
        placeholder="Type or paste your text here..."
        className="mt-8 w-full h-36 rounded-2xl border border-rose-200 bg-amber-50/60 p-4 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
      />

      <p className="mt-2 text-right text-sm text-rose-300">
        Characters: {charCount} / {maxChars} | Words: {wordCount}
      </p>
    </div>
  )
}

export default TextInput