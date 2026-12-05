function AudioPlayer({ src }) {
  return (
    <div className="mt-8 flex justify-center">
      <audio
        controls
        src={src || undefined}
        className="w-full max-w-md"
      />
    </div>
  )
}

export default AudioPlayer