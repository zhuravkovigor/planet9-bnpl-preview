import { useRef, useState } from 'react'
import Planet9Logo from './Planet9Logo'

interface PaymentPageProps {
  onBack: () => void
}

const INSTALLMENTS = [1, 2, 3]
const AMOUNT = 1600

export default function PaymentPage({ onBack }: PaymentPageProps) {
  const [installments, setInstallments] = useState(3)

  const monthly = (AMOUNT / installments).toFixed(2)
  const idx = INSTALLMENTS.indexOf(installments)
  const progress = (idx / (INSTALLMENTS.length - 1)) * 100
  const trackRef = useRef<HTMLDivElement>(null)

  const updateFromPointer = (clientX: number) => {
    const track = trackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    const nearestIdx = Math.round(ratio * (INSTALLMENTS.length - 1))
    setInstallments(INSTALLMENTS[nearestIdx])
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    updateFromPointer(e.clientX)
  }
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      updateFromPointer(e.clientX)
    }
  }

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      {/* Header */}
      <div className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <button onClick={onBack} className="p-1">
          <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-sm font-bold text-gray-800">DemoStore</span>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-[11px] text-gray-400">Pay with</span>
            <Planet9Logo small />
          </div>
        </div>
        <button className="text-xs font-semibold" style={{ color: '#232A36' }}>العربية</button>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 pt-8 pb-4 flex flex-col gap-3">

        {/* Amount */}
        <div className="text-center mb-4">
          <p className="text-xs text-gray-400 mb-3 tracking-wide">Choose how to pay</p>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">TJS {AMOUNT.toLocaleString()}</h1>
        </div>

        {/* Installment selector card */}
        <div className="rounded-2xl border-2 border-[#232A36] p-4 bg-white shadow-[0_4px_14px_rgba(35,42,54,0.10)]">
          <div className="flex items-center justify-between mb-0.5">
            <span className="text-sm font-bold text-gray-800">{installments} payments</span>
            <span className="text-sm font-bold text-gray-800">TJS {monthly}/mo</span>
          </div>
          <p className="text-xs font-semibold mb-4 text-emerald-500">
            No interest. No fees.
          </p>

          {/* Step labels aligned with thumb positions */}
          <div className="relative h-5 mx-2.5 mb-1">
            {INSTALLMENTS.map((n, i) => {
              const pct = (i / (INSTALLMENTS.length - 1)) * 100
              return (
                <button
                  key={n}
                  onClick={() => setInstallments(n)}
                  className={`absolute top-0 -translate-x-1/2 text-xs font-bold transition-colors ${n === installments ? 'text-[#232A36]' : 'text-gray-300'}`}
                  style={{ left: `${pct}%` }}
                >
                  {n}
                </button>
              )
            })}
          </div>

          {/* Track (draggable) */}
          <div
            className="relative py-3 mx-2.5 cursor-pointer touch-none select-none"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
          >
            <div ref={trackRef} className="relative h-1.5 rounded-full bg-gray-200">
              <div
                className="absolute left-0 top-0 h-full rounded-full transition-all duration-150"
                style={{ backgroundColor: '#232A36', width: `${progress}%` }}
              />
              <div
                className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-2 shadow-md transition-all duration-150"
                style={{ borderColor: '#232A36', left: `calc(${progress}% - 10px)` }}
              />
            </div>
          </div>

        </div>

        {/* Payment schedule */}
        <div className="rounded-2xl bg-gray-50 p-4">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Payment schedule</p>
          {Array.from({ length: installments }).map((_, i) => {
            const date = new Date()
            date.setMonth(date.getMonth() + i)
            return (
              <div key={i} className="flex justify-between items-center py-1.5 border-b border-gray-100 last:border-0">
                <span className="text-xs text-gray-500">
                  {i === 0 ? 'Today' : date.toLocaleDateString('en-AE', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="text-xs font-bold text-gray-800">TJS {monthly}</span>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-1">
          <button
            className="w-full py-3.5 rounded-2xl text-sm font-bold text-white transition-all active:scale-95 mb-2"
            style={{ backgroundColor: '#232A36' }}
          >
            Continue with Planet9
          </button>
          <p className="text-center text-[11px] text-gray-400">
            By continuing you agree to Planet9's{' '}
            <span className="underline cursor-pointer font-semibold" style={{ color: '#232A36' }}>Terms of Service</span>
          </p>
        </div>
      </div>
    </div>
  )
}
