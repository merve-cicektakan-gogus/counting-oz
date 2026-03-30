export function Toast({ message, visible }) {
  return (
    <div
      className="fixed top-4 left-4 right-4 bg-emerald-100 text-emerald-700 px-4 py-3 rounded-xl text-sm font-semibold shadow-md z-50 text-center transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0, pointerEvents: 'none' }}
    >
      {message}
    </div>
  )
}
