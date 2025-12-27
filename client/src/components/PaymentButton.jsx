import { useState } from 'react'
import { CreditCard, ShieldCheck, Lock } from 'lucide-react'

function PaymentButton({
  plan,
  userEmail = '',
  onSuccess,
  onError,
  onCancel,
  disabled = false,
  loading = false,
  className = '',
  children
}) {
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = async () => {
    if (disabled || isProcessing) return

    setIsProcessing(true)

    try {
      // Dynamically import payment service to avoid loading Razorpay script until needed
      const { initiatePayment } = await import('../services/paymentService')

      await initiatePayment('premium', userEmail, {
        onSuccess: (paymentData) => {
          setIsProcessing(false)
          if (onSuccess) {
            onSuccess(paymentData)
          }
        },
        onError: (error) => {
          setIsProcessing(false)
          if (onError) {
            onError(error)
          }
        },
        onCancel: () => {
          setIsProcessing(false)
          if (onCancel) {
            onCancel()
          }
        }
      })
    } catch (error) {
      setIsProcessing(false)
      if (onError) {
        onError(error)
      }
    }
  }

  const formatPrice = (price, currency = 'INR') => {
    switch (currency) {
      case 'INR':
        return `₹${price}`
      case 'USD':
        return `$${price}`
      default:
        return `${currency} ${price}`
    }
  }

  const isLoading = loading || isProcessing
  const isDisabled = disabled || isLoading

  return (
    <div className="space-y-4">
      {/* Main Payment Button */}
      <button
        onClick={handlePayment}
        disabled={isDisabled}
        className={`
          w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700
          text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200
          flex items-center justify-center gap-3 text-lg shadow-lg hover:shadow-xl
          disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg
          ${className}
        `}
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Processing...</span>
          </>
        ) : (
          <>
            <CreditCard className="w-5 h-5" />
            {children || (
              <span>
                Pay {plan ? formatPrice(plan.price, plan.currency) : '₹99'} with Razorpay
              </span>
            )}
          </>
        )}
      </button>

      {/* Security Information */}
      <div className="flex items-center justify-center gap-6 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <ShieldCheck className="w-4 h-4 text-green-600" />
          <span>Secure Payment</span>
        </div>
        <div className="flex items-center gap-1">
          <Lock className="w-4 h-4 text-gray-500" />
          <span>256-bit SSL</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-blue-600 font-medium">Razorpay</span>
        </div>
      </div>

      {/* Accepted Payment Methods */}
      <div className="text-center">
        <p className="text-xs text-gray-500 mb-2">Accepted payment methods:</p>
        <div className="flex items-center justify-center gap-2">
          <div className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded">
            💳 Cards
          </div>
          <div className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded">
            🏦 UPI
          </div>
          <div className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded">
            🌐 Net Banking
          </div>
          <div className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded">
            📱 Wallets
          </div>
        </div>
      </div>

      {/* Money Back Guarantee */}
      <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
        <p className="text-sm text-green-800">
          <strong>💯 30-day money-back guarantee</strong>
        </p>
        <p className="text-xs text-green-600 mt-1">
          Not satisfied? Get a full refund within 30 days
        </p>
      </div>

      {/* Instant Access Note */}
      <div className="text-center text-xs text-gray-500">
        After payment, you'll get instant access to all premium features.
        No waiting, no setup required.
      </div>
    </div>
  )
}

export default PaymentButton