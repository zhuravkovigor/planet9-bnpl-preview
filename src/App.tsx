import { useState } from 'react'
import CheckoutPage from './CheckoutPage'
import PaymentPage from './PaymentPage'
import { StatusBar, HomeIndicator } from './PhoneChrome'

function App() {
  const [page, setPage] = useState<'checkout' | 'payment'>('checkout')

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 relative"
      style={{
        backgroundColor: '#EAECF0',
        backgroundImage: 'radial-gradient(#cbd0d8 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* Phone frame */}
      <div
        className="relative w-93.75 h-190 rounded-[44px] overflow-hidden border-8 border-[#1a1a1a]"
        style={{ boxShadow: '0 40px 80px rgba(0,0,0,0.35), inset 0 0 0 2px #2a2a2a' }}
      >
        {/* Screen */}
        <div className="h-full flex flex-col bg-white">
          <StatusBar />
          <div className="flex-1 min-h-0 flex flex-col">
            {page === 'checkout' ? (
              <CheckoutPage onNext={() => setPage('payment')} />
            ) : (
              <PaymentPage onBack={() => setPage('checkout')} />
            )}
          </div>
          <HomeIndicator />
        </div>
      </div>
    </div>
  )
}

export default App
