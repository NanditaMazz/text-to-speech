function DownloadButton({ audioUrl }) {
  return (
    <div className="mt-4 flex justify-center">
      {audioUrl ? (
        <a
          href={audioUrl}
          download="speech.wav"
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
  )
}

export default DownloadButton