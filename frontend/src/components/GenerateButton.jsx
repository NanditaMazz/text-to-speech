function GenerateButton({ onClick }) {
  return (
    <div className="mt-8 flex justify-center">
      <button
        onClick={onClick}
        className="rounded-full bg-gradient-to-b from-rose-300 to-rose-400 px-10 py-3 text-lg font-medium text-white shadow-md transition hover:from-rose-400 hover:to-rose-500 active:scale-95"
      >
        Generate Speech 🎵
      </button>
    </div>
  )
}

export default GenerateButton