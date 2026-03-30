import { X, Lock } from 'lucide-react'

export function PremiumModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
        onClick={onClose}
      />
      <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 bg-white rounded-2xl z-[60] shadow-xl max-w-sm mx-auto">
        <div className="flex justify-end px-4 pt-4">
          <button
            className="flex items-center justify-center w-10 h-10 text-gray-400 active:bg-gray-100 rounded-lg"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="text-center px-6 pb-6">
          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock size={28} className="text-rose-500" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Premium Feature</h2>
          <p className="text-sm text-gray-500 mb-6">
            Custom icons let you personalise each event with any emoji. Coming soon — stay tuned!
          </p>
          <button
            className="w-full py-3 rounded-xl font-semibold text-base text-white active:opacity-90 transition-opacity"
            style={{ backgroundColor: '#F43F5E' }}
            onClick={onClose}
          >
            Got it
          </button>
        </div>
      </div>
    </>
  )
}
