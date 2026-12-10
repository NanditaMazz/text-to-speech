function GenerateButton({ onClick, loading }) {
  return (
    <div className="mt-8 flex justify-center">
      <button
        onClick={onClick}
        disabled={loading}
        className="rounded-full bg-gradient-to-b from-rose-300 to-rose-400 px-10 py-3 text-lg font-medium text-white shadow-md transition hover:from-rose-400 hover:to-rose-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Generating...' : 'Generate Speech 🎵'}
      </button>
    </div>
  )
}

export default GenerateButton