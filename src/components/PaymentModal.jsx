import { useState } from 'react';

const PaymentModal = ({ isOpen, onClose, onPay, amount, loading }) => {
  const [method, setMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onPay(method);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white border border-[#D9CFC7] rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#8B7D6F] hover:text-[#2D2417]"
        >
          ✕
        </button>

        <h3 className="text-xl font-bold text-[#2D2417] mb-1">Complete Payment</h3>
        <p className="text-[#6B5D4F] text-sm mb-6">
          Amount: <span className="text-[#6B4C2A] font-semibold text-lg">₹{amount}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#4A3D30] mb-2">
              Payment Method
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: 'card', label: '💳 Card' },
                { value: 'upi', label: '📱 UPI' },
                { value: 'netbanking', label: '🏦 Net Banking' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setMethod(opt.value)}
                  className={`p-3 rounded-xl text-sm font-medium border transition-all ${
                    method === opt.value
                      ? 'bg-[#C9B59C]/15 border-[#C9B59C] text-[#6B4C2A]'
                      : 'bg-[#F9F8F6] border-[#D9CFC7] text-[#6B5D4F] hover:border-[#C9B59C]/50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {method === 'card' && (
            <div>
              <label className="block text-sm font-medium text-[#4A3D30] mb-1">
                Card Number
              </label>
              <input
                type="text"
                placeholder="4242 4242 4242 4242"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="w-full px-4 py-3 bg-[#F9F8F6] border border-[#D9CFC7] rounded-xl text-[#2D2417] placeholder-[#B0A89E] focus:outline-none focus:border-[#C9B59C] transition-colors"
                maxLength={19}
              />
              <p className="text-xs text-[#8B7D6F] mt-1">
                This is a mock payment — any value works
              </p>
            </div>
          )}

          <div className="bg-[#EFE9E3] border border-[#D9CFC7] rounded-xl p-3">
            <p className="text-xs text-[#6B5D4F]">
              ⚡ This is a simulated payment for demo purposes. No real charges will be made.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-[#C9B59C] to-[#B09A7E] text-white font-semibold rounded-xl hover:from-[#B09A7E] hover:to-[#9A8268] transition-all duration-200 shadow-lg shadow-[#C9B59C]/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Processing...
              </span>
            ) : (
              `Pay ₹${amount}`
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentModal;
