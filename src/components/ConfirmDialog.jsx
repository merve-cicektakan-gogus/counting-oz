export function ConfirmDialog({ eventName, isOpen, onConfirm, onCancel }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[60] px-6">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm">
        <h3 className="text-base font-semibold text-gray-900 mb-1">
          Delete &ldquo;{eventName}&rdquo;?
        </h3>
        <p className="text-sm text-gray-500 mb-5">This can&apos;t be undone.</p>
        <div className="space-y-2">
          <button
            className="w-full py-3 bg-red-500 text-white rounded-xl font-semibold text-base active:opacity-90 transition-opacity"
            onClick={onConfirm}
          >
            Delete
          </button>
          <button
            className="w-full py-3 bg-gray-100 text-gray-900 rounded-xl font-semibold text-base active:bg-gray-200 transition-colors"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
