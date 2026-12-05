function VoiceSelector({ voices, value, onChange }) {
  return (
    <div>
      <label className="block text-gray-700 font-medium">Voice</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-full border border-rose-200 bg-amber-50/60 px-4 py-2 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
      >
        {voices.map((v) => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>
    </div>
  )
}

export default VoiceSelector