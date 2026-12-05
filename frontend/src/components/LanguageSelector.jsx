function LanguageSelector({ languages, value, onChange }) {
  return (
    <div>
      <label className="block text-gray-700 font-medium">Choose Language</label>
      <select
        value={value}
        onChange={onChange}
        className="mt-1 w-full rounded-full border border-rose-200 bg-amber-50/60 px-4 py-2 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
      >
        {Object.entries(languages).map(([code, info]) => (
          <option key={code} value={code}>{info.label}</option>
        ))}
      </select>
    </div>
  )
}

export default LanguageSelector