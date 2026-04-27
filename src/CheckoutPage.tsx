import { useState } from 'react'
import Planet9Logo from './Planet9Logo'
import { MastercardIcon, VisaIcon } from './CardIcons'

interface CheckoutPageProps {
  onNext: () => void
}

const AMOUNT = 1600
const PLANET9_INSTALLMENTS = 3

export default function CheckoutPage({ onNext }: CheckoutPageProps) {
  const [selected, setSelected] = useState<'card' | 'planet9'>('planet9')
  const monthly = (AMOUNT / PLANET9_INSTALLMENTS).toFixed(2)

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      {/* Browser bar */}
      <div className="shrink-0 flex items-center gap-2 px-3 py-2 bg-gray-100 border-b border-gray-200">
        <span className="text-[11px] text-gray-500 font-medium">AA</span>
        <div className="flex-1 flex items-center gap-1.5 bg-white rounded-md px-2.5 py-1">
          <svg className="w-2.5 h-2.5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span className="text-[11px] text-gray-600">demostore.com</span>
        </div>
        <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </div>

      {/* Store header */}
      <div className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <button className="p-1">
          <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <span className="text-sm font-bold text-gray-800">DemoStore</span>
        <button className="relative p-1">
          <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-white text-[9px] font-bold flex items-center justify-center" style={{ backgroundColor: '#232A36' }}>1</span>
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 pt-5 pb-3 bg-[#F4F5F7]">
        {/* Order summary — paper receipt */}
        <div
          className="relative bg-white mb-6 px-5 pt-5 pb-7 shadow-[0_4px_16px_rgba(35,42,54,0.10)]"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle at 6px 0, transparent 5px, black 5.5px), radial-gradient(circle at 6px 100%, transparent 5px, black 5.5px)',
            maskImage:
              'radial-gradient(circle at 6px 0, transparent 5px, black 5.5px), radial-gradient(circle at 6px 100%, transparent 5px, black 5.5px)',
            WebkitMaskSize: '12px 51%, 12px 51%',
            maskSize: '12px 51%, 12px 51%',
            WebkitMaskPosition: '0 0, 0 100%',
            maskPosition: '0 0, 0 100%',
            WebkitMaskRepeat: 'repeat-x',
            maskRepeat: 'repeat-x',
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-dashed border-gray-300">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Receipt</p>
              <p className="text-sm font-bold text-gray-800 mt-0.5">DemoStore #4271</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400">Today</p>
              <p className="text-[11px] font-semibold text-gray-600">14:32</p>
            </div>
          </div>

          {/* Items */}
          <div className="flex flex-col gap-2.5 text-xs mb-3">
            {[
              { name: 'USB-ключ ЭЦП', qty: 1, price: '900.00' },
              { name: 'Оплата госпошлины', qty: 1, price: '250.00' },
              { name: 'Загранпаспорт (оформление)', qty: 1, price: '420.00' },
            ].map((item) => (
              <div key={item.name} className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <p className="text-gray-800 font-medium leading-tight">{item.name}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Qty {item.qty}</p>
                </div>
                <span className="font-semibold text-gray-700 tabular-nums">{item.price}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-dashed border-gray-300 pt-3 flex flex-col gap-1.5 text-[11px]">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span className="tabular-nums">1,570.00</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Delivery</span>
              <span className="tabular-nums">30.00</span>
            </div>
          </div>

          {/* Total */}
          <div className="mt-3 pt-3 border-t-2 border-dotted border-gray-400 flex items-baseline justify-between">
            <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">Total</span>
            <div className="flex items-baseline gap-1">
              <span className="text-[10px] font-bold text-gray-400">TJS</span>
              <span className="text-xl font-extrabold text-gray-900 tabular-nums">{AMOUNT.toLocaleString()}.00</span>
            </div>
          </div>
        </div>

        <h2 className="text-sm font-semibold text-gray-800 mb-3">Choose a payment method</h2>

        {/* Card option */}
        <div
          className={`p-4 rounded-2xl border-2 mb-3 cursor-pointer transition-all bg-white shadow-[0_2px_8px_rgba(35,42,54,0.06)] ${
            selected === 'card' ? 'border-gray-400' : 'border-gray-200'
          }`}
          onClick={() => setSelected('card')}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${selected === 'card' ? 'border-gray-600' : 'border-gray-300'}`}>
                {selected === 'card' && <div className="w-2 h-2 rounded-full bg-gray-600" />}
              </div>
              <span className="text-sm font-semibold text-gray-700">Debit / Credit card</span>
            </div>
            <div className="flex gap-1.5 items-center">
              <MastercardIcon />
              <VisaIcon />
            </div>
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 pl-7">
            <span className="text-xs text-gray-400">Pay in full today</span>
            <span className="text-sm font-bold text-gray-900">TJS {AMOUNT.toLocaleString()}</span>
          </div>
        </div>

        {/* Planet9 option */}
        <div
          className={`p-4 rounded-2xl border-2 cursor-pointer transition-all bg-white shadow-[0_2px_8px_rgba(35,42,54,0.06)] ${
            selected === 'planet9' ? 'border-[#232A36]' : 'border-gray-200'
          }`}
          onClick={() => setSelected('planet9')}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${selected === 'planet9' ? 'border-[#232A36]' : 'border-gray-300'}`}>
                {selected === 'planet9' && <div className="w-2 h-2 rounded-full bg-[#232A36]" />}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700">Pay later with Planet9</p>
                <p className="text-xs text-gray-400 mt-0.5">No fees. Pay with any card.</p>
              </div>
            </div>
            <Planet9Logo />
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 pl-7">
            <span className="text-xs text-gray-400">{PLANET9_INSTALLMENTS} payments of</span>
            <span className="text-sm font-bold text-gray-900">TJS {monthly}/mo</span>
          </div>
        </div>
      </div>

      {/* CTA — pinned to bottom */}
      <div className="shrink-0 px-4 py-4">
        <button
          onClick={onNext}
          className="w-full py-3.5 rounded-2xl text-sm font-bold text-white transition-all active:scale-95"
          style={{ backgroundColor: '#232A36' }}
        >
          Continue
        </button>
      </div>
    </div>
  )
}
