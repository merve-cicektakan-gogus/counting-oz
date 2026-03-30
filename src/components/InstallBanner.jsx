import { useState, useEffect } from 'react'

export function InstallBanner() {
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent)
    const isSafari =
      /Safari/.test(navigator.userAgent) &&
      !/CriOS|FxiOS|OPiOS|mercury/.test(navigator.userAgent)
    const isIOSSafari = isIOS && isSafari
    const isInstalled = window.navigator.standalone === true
    const dismissed = localStorage.getItem('counting-oz-install-dismissed') === 'true'

    if (!isIOSSafari || isInstalled || dismissed) return

    const id = setTimeout(() => setShowBanner(true), 1500)
    return () => clearTimeout(id)
  }, [])

  function handleDismiss() {
    localStorage.setItem('counting-oz-install-dismissed', 'true')
    setShowBanner(false)
  }

  if (!showBanner) return null

  return (
    <div
      className="fixed left-0 right-0 z-30 bg-white border-t border-gray-100"
      style={{
        bottom: 0,
        boxShadow: '0 -2px 12px rgba(0,0,0,0.06)',
        paddingBottom: 'max(16px, env(safe-area-inset-bottom))',
        animation: 'slideUp 0.3s ease-out',
      }}
    >
      <div className="flex items-center gap-3 px-4 pt-3 pb-2">
        <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center flex-shrink-0">
          <span className="text-lg">🔔</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900">Get birthday reminders</p>
          <p className="text-xs text-gray-500 mt-0.5">Tap ⬆ → &ldquo;Add to Home Screen&rdquo; in Safari</p>
        </div>
        <button
          className="flex items-center justify-center min-h-[48px] min-w-[48px] text-sm font-semibold text-rose-500 active:opacity-70 transition-opacity flex-shrink-0"
          onClick={handleDismiss}
        >
          Got it
        </button>
      </div>
    </div>
  )
}
