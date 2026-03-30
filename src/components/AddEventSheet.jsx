import { useState, useEffect, useRef } from 'react'
import { X, ImagePlus } from 'lucide-react'
import { PRESETS } from '../utils/backgrounds'

const EMOJI_OPTIONS = [
  '🎂', '🎁', '🎉', '🎊', '🥳', '🎈',
  '💍', '❤️', '🌹', '💐', '🌸', '🌺',
  '⭐', '🌟', '✨', '💫', '🏆', '👑',
  '🥂', '🍰', '🎯', '🎵', '🌈', '🦋',
  '😊', '🥰', '🐣', '🌙', '☀️', '💎',
]

const COLORS = [
  '#F43F5E',
  '#0EA5E9',
  '#F59E0B',
  '#10B981',
  '#A78BFA',
  '#06B6D4',
  '#FB923C',
  '#EC4899',
]

const TYPES = ['birthday', 'anniversary', 'custom']
const TYPE_LABELS = { birthday: 'Birthday', anniversary: 'Anniversary', custom: 'Custom' }

const NOTIFY_OPTIONS = [
  { label: 'Off', value: 0 },
  { label: '1 day', value: 1 },
  { label: '3 days', value: 3 },
  { label: '7 days', value: 7 },
]

const TODAY = new Date().toISOString().split('T')[0]

const DEFAULT_FORM = {
  name: '',
  date: '',
  type: 'birthday',
  color: '#F43F5E',
  isRecurring: false,
  notifyDaysBefore: 0,
  customEmoji: '',
  cardBackground: null,
}

export function AddEventSheet({ isOpen, onClose, onSave, initialEvent = null }) {
  const [form, setForm] = useState(DEFAULT_FORM)
  const [isCountUp, setIsCountUp] = useState(false)
  const fileInputRef = useRef(null)

  useEffect(() => {
    if (initialEvent) {
      setForm({
        name: initialEvent.name,
        date: initialEvent.date,
        type: initialEvent.type,
        color: initialEvent.color,
        isRecurring: initialEvent.isRecurring,
        notifyDaysBefore: initialEvent.notifyDaysBefore,
        customEmoji: initialEvent.customEmoji || '',
        cardBackground: initialEvent.cardBackground ?? null,
      })
      setIsCountUp(initialEvent.isCountUp ?? false)
    } else {
      setForm(DEFAULT_FORM)
      setIsCountUp(false)
    }
  }, [initialEvent])

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSave() {
    if (!form.name.trim() || !form.date) return
    if (
      form.notifyDaysBefore > 0 &&
      typeof Notification !== 'undefined' &&
      Notification.permission === 'default'
    ) {
      await Notification.requestPermission()
    }
    onSave({
      name: form.name.trim(),
      date: form.date,
      type: form.type,
      color: form.color,
      isRecurring: form.isRecurring,
      isArchived: false,
      notifyDaysBefore: form.notifyDaysBefore,
      customEmoji: form.customEmoji || '',
      isCountUp,
      cardBackground: form.cardBackground ?? null,
    })
    setForm(DEFAULT_FORM)
    setIsCountUp(false)
  }

  function handleClose() {
    setForm(DEFAULT_FORM)
    setIsCountUp(false)
    onClose()
  }

  async function handleUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const img = new Image()
      img.onload = () => {
        const MAX = 600
        const scale = Math.min(1, MAX / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        set('cardBackground', canvas.toDataURL('image/jpeg', 0.7))
      }
      img.src = ev.target.result
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const canSave =
    form.name.trim() !== '' &&
    form.date !== '' &&
    !(isCountUp && form.date && new Date(form.date) > new Date())

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
        onClick={handleClose}
      />

      {/* Sheet */}
      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-50 shadow-lg flex flex-col max-h-[85vh]">
        {/* Handle */}
        <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mt-3" />

        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-900">{initialEvent ? 'Edit Event' : 'New Event'}</h2>
          <button
            className="flex items-center justify-center w-12 h-12 text-gray-400 active:bg-gray-100 rounded-lg"
            onClick={handleClose}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form body */}
        <div className="overflow-y-auto flex-1 px-6 py-4 space-y-5">
          {/* Name */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Name</label>
            <input
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-base placeholder-gray-400 focus:bg-white focus:outline-none transition-colors"
              style={{ fontSize: 16 }}
              placeholder="e.g. Mom's Birthday"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
            />
          </div>

          {/* Date */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">
              {isCountUp ? 'Start Date' : 'Date'}
            </label>
            <input
              type="date"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-base focus:bg-white focus:outline-none transition-colors"
              style={{ fontSize: 16 }}
              {...(!initialEvent && !isCountUp && { min: TODAY })}
              value={form.date}
              onChange={(e) => set('date', e.target.value)}
            />
          </div>

          {/* Count-up toggle */}
          <div>
            <div className="flex items-center justify-between py-3 border-t border-gray-100 gap-4">
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">Count up from this date</p>
                <p className="text-xs text-gray-400 mt-0.5">Celebrate days since, not days until</p>
              </div>
              <button
                type="button"
                onClick={() => setIsCountUp((v) => !v)}
                className="w-12 h-7 rounded-full transition-colors relative flex-shrink-0"
                style={{ backgroundColor: isCountUp ? form.color : '#E5E7EB' }}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full shadow-sm absolute top-1 transition-transform ${
                    isCountUp ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            {isCountUp && (
              <p className="text-xs text-gray-400 pb-1">When did this milestone begin?</p>
            )}
            {isCountUp && form.date && new Date(form.date) > new Date() && (
              <p className="text-xs text-amber-600 pb-1">📅 Start date should be today or in the past</p>
            )}
          </div>

          {/* Type */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Type</label>
            <div className="flex gap-2">
              {TYPES.map((type) => (
                <button
                  key={type}
                  className={`min-h-[48px] px-4 flex items-center rounded-full text-sm font-semibold transition-colors ${
                    form.type === type ? 'text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                  style={form.type === type ? { backgroundColor: form.color } : {}}
                  onClick={() => set('type', type)}
                >
                  {TYPE_LABELS[type]}
                </button>
              ))}
            </div>
          </div>

          {/* Colour */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Colour</label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((color) => (
                <button
                  key={color}
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-transform active:scale-95"
                  onClick={() => set('color', color)}
                >
                  <div
                    className="w-9 h-9 rounded-full"
                    style={{
                      backgroundColor: color,
                      boxShadow:
                        form.color === color
                          ? `0 0 0 3px white, 0 0 0 5px ${color}`
                          : 'none',
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Custom Icon */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-gray-700">Custom Icon</label>
              {form.customEmoji && (
                <button
                  type="button"
                  className="text-xs text-gray-400 active:text-gray-600"
                  onClick={() => set('customEmoji', '')}
                >
                  Clear
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {EMOJI_OPTIONS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  className="w-10 h-10 flex items-center justify-center rounded-xl text-xl transition-colors active:scale-95"
                  style={{
                    backgroundColor: form.customEmoji === emoji ? `${form.color}20` : '#F9FAFB',
                    boxShadow: form.customEmoji === emoji ? `0 0 0 2px ${form.color}` : 'none',
                  }}
                  onClick={() => set('customEmoji', form.customEmoji === emoji ? '' : emoji)}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Recurring toggle */}
          <div className="flex items-center justify-between min-h-[48px]">
            <div>
              <p className="text-sm font-semibold text-gray-700">Repeats every year</p>
              {form.isRecurring && (
                <p className="text-xs text-gray-400 mt-0.5">↺ Repeats every year</p>
              )}
            </div>
            <button
              role="switch"
              aria-checked={form.isRecurring}
              className="flex items-center justify-center w-12 min-h-[48px] focus:outline-none flex-shrink-0"
              onClick={() => set('isRecurring', !form.isRecurring)}
            >
              <div
                className="relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200"
                style={{ backgroundColor: form.isRecurring ? form.color : '#D1D5DB' }}
              >
                <span
                  className="inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200"
                  style={{ transform: form.isRecurring ? 'translateX(22px)' : 'translateX(4px)' }}
                />
              </div>
            </button>
          </div>

          {/* Remind me */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Remind me</label>
            <div className="flex gap-2">
              {NOTIFY_OPTIONS.map(({ label, value }) => (
                <button
                  key={value}
                  className={`min-h-[48px] px-3 flex items-center rounded-full text-sm font-semibold transition-colors flex-1 justify-center ${
                    form.notifyDaysBefore === value ? 'text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                  style={form.notifyDaysBefore === value ? { backgroundColor: form.color } : {}}
                  onClick={() => set('notifyDaysBefore', value)}
                >
                  {label}
                </button>
              ))}
            </div>
            {form.notifyDaysBefore > 0 &&
              typeof Notification !== 'undefined' &&
              Notification.permission === 'denied' && (
                <p className="text-xs text-amber-600 mt-1">
                  🔕 Notifications are blocked — enable in your device settings.
                </p>
              )}
          </div>

          {/* Card Background */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Card Background</label>
            <div className="flex flex-wrap gap-2">
              {/* None tile — always free, dashed border, ✕ glyph */}
              <button
                type="button"
                className={`w-14 h-14 rounded-xl border-2 border-dashed flex items-center justify-center transition-colors ${
                  !form.cardBackground ? 'ring-2 ring-offset-2 ring-gray-900' : ''
                }`}
                style={{
                  borderColor: !form.cardBackground ? form.color : '#E5E7EB',
                  backgroundColor: '#F9FAFB',
                }}
                onClick={() => set('cardBackground', null)}
              >
                <span
                  className="text-base font-semibold"
                  style={{ color: !form.cardBackground ? form.color : '#D1D5DB' }}
                >
                  ✕
                </span>
              </button>

              {/* Preset tiles */}
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`w-14 h-14 rounded-xl transition-transform active:scale-95 relative overflow-hidden ${
                    form.cardBackground === preset.id ? 'ring-2 ring-offset-2 ring-gray-900' : ''
                  }`}
                  style={{ background: preset.bg }}
                  onClick={() => set('cardBackground', preset.id)}
                >
                  <span
                    className="absolute bottom-0.5 left-0 right-0 text-center text-white font-semibold leading-none"
                    style={{ fontSize: 8 }}
                  >
                    {preset.label}
                  </span>
                </button>
              ))}

              {/* Upload tile */}
              <button
                type="button"
                className={`w-14 h-14 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-0.5 active:bg-gray-50 transition-colors ${
                  form.cardBackground?.startsWith('data:') ? 'ring-2 ring-offset-2 ring-gray-900 border-transparent' : 'border-gray-300'
                }`}
                style={
                  form.cardBackground?.startsWith('data:')
                    ? { backgroundImage: `url(${form.cardBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }
                    : {}
                }
                onClick={() => fileInputRef.current?.click()}
              >
                {!form.cardBackground?.startsWith('data:') && (
                  <>
                    <ImagePlus size={16} className="text-gray-400" />
                    <span className="text-gray-400 font-semibold leading-none" style={{ fontSize: 9 }}>Photo</span>
                  </>
                )}
              </button>

              {/* Hidden file input */}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                className="hidden"
                onChange={handleUpload}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className="px-6 py-4 border-t border-gray-100 flex gap-3"
          style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}
        >
          <button
            className="flex-1 px-4 py-3 bg-gray-100 text-gray-900 rounded-xl font-semibold text-base active:bg-gray-200 transition-colors"
            onClick={handleClose}
          >
            Cancel
          </button>
          <button
            className="flex-1 px-4 py-3 rounded-xl font-semibold text-base text-white transition-opacity"
            style={{
              backgroundColor: form.color,
              opacity: canSave ? 1 : 0.5,
              cursor: canSave ? 'pointer' : 'not-allowed',
            }}
            disabled={!canSave}
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>

    </>
  )
}
