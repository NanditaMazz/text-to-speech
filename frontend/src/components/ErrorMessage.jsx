function ErrorMessage({ message }) {
  if (!message) return null

  return (
    <div className="mt-5 flex justify-center">
      <p className="rounded-xl border border-rose-200 bg-rose-100 px-5 py-2 text-rose-700">
        ⚠️ {message}
      </p>
    </div>
  )
}

export default ErrorMessage