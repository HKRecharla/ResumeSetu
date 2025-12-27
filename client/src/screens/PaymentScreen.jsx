import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { useTranslation } from '../hooks/useTranslation'
import {
  ArrowLeft, CheckCircle, X, Crown, Download,
  FileText, CreditCard, Shield
} from 'lucide-react'
import PlanCard from '../components/PlanCard'
import PaymentButton from '../components/PaymentButton'
import usePremiumStatus from '../hooks/usePremiumStatus'

function PaymentScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { upgradeToPremium } = useUser()
  const { t } = useTranslation()
  const { setPremiumStatus, getSuggestedPlan } = usePremiumStatus()

  const [selectedPlan, setSelectedPlan] = useState(null)
  const [userEmail, setUserEmail] = useState('')
  const [paymentStatus, setPaymentStatus] = useState('pending') // pending, processing, success, error
  const [paymentError, setPaymentError] = useState(null)

  // Get upgrade reason from navigation state
  const upgradeReason = location.state?.reason || 'general'
  const blockedFeature = location.state?.feature || 'premium features'

  useEffect(() => {
    // Get plan details and set as selected
    const plan = getSuggestedPlan()
    setSelectedPlan(plan)

    // Try to get user email from context or localStorage
    const savedEmail = localStorage.getItem('userEmail') || ''
    setUserEmail(savedEmail)
  }, [getSuggestedPlan])

  const handlePaymentSuccess = (paymentData) => {
    setPaymentStatus('success')

    // Update premium status in both hooks
    setPremiumStatus(true)
    upgradeToPremium()

    // Save payment info
    localStorage.setItem('paymentData', JSON.stringify({
      ...paymentData,
      purchaseDate: new Date().toISOString()
    }))

    // Navigate back with success
    setTimeout(() => {
      navigate(-1, {
        state: {
          paymentSuccess: true,
          plan: selectedPlan?.name
        }
      })
    }, 3000)
  }

  const handlePaymentError = (error) => {
    setPaymentStatus('error')
    setPaymentError(error.message || 'Payment failed. Please try again.')
  }

  const handlePaymentCancel = () => {
    setPaymentStatus('pending')
    setPaymentError(null)
  }

  const handleBack = () => {
    navigate(-1)
  }

  const handleEmailChange = (e) => {
    const email = e.target.value
    setUserEmail(email)
    localStorage.setItem('userEmail', email)
  }

  // Render success state
  if (paymentStatus === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md mx-auto text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Payment Successful! 🎉
          </h1>

          <p className="text-gray-600 mb-4">
            Welcome to ResumeSetu Premium! You now have lifetime access to all premium features.
          </p>

          <div className="bg-white rounded-lg border p-4 mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Crown className="w-5 h-5 text-yellow-500" />
              <span className="font-medium">Premium Activated</span>
            </div>
            <p className="text-sm text-gray-600">
              All premium features are now unlocked in your account.
            </p>
          </div>

          <div className="text-sm text-gray-500">
            Redirecting you back in a few seconds...
          </div>
        </div>
      </div>
    )
  }

  // Get upgrade message based on reason
  const getUpgradeMessage = () => {
    switch (upgradeReason) {
      case 'download_limit':
        return {
          title: 'Download Limit Reached',
          message: `You've used all 5 free downloads. Upgrade to get unlimited downloads and other premium features.`,
          icon: Download
        }
      case 'suggestions_limit':
        return {
          title: 'Full Analysis Available',
          message: `See all improvement suggestions and get complete resume analysis with Premium.`,
          icon: FileText
        }
      case 'premium_template':
        return {
          title: 'Premium Template Access',
          message: `This template is part of our premium collection. Upgrade to access all premium templates.`,
          icon: CreditCard
        }
      case 'format_conversion':
        return {
          title: 'Format Conversion',
          message: `Convert your resume between Word and PDF formats with Premium.`,
          icon: FileText
        }
      default:
        return {
          title: 'Upgrade to Premium',
          message: `Get unlimited access to all ResumeSetu features with a one-time payment.`,
          icon: Crown
        }
    }
  }

  const upgradeInfo = getUpgradeMessage()
  const UpgradeIcon = upgradeInfo.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-800 py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-white/80 hover:text-white mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('back')}
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Crown className="w-8 h-8 text-amber-300" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            {upgradeInfo.title}
          </h1>
          <p className="text-white/80">
            {upgradeInfo.message}
          </p>
        </div>

        {/* Feature Comparison Card */}
        <div className="bg-white rounded-2xl p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <UpgradeIcon className="w-5 h-5 text-blue-600" />
            What You Get with Premium
          </h3>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-medium text-gray-500 mb-2">Free</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4 text-red-500" />
                    <span className="text-gray-600">5 downloads only</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4 text-red-500" />
                    <span className="text-gray-600">3 suggestions only</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4 text-red-500" />
                    <span className="text-gray-600">Basic templates</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-yellow-600 mb-2 flex items-center gap-1">
                  <Crown className="w-4 h-4" />
                  Premium
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-gray-600">Unlimited downloads</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-gray-600">All suggestions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-gray-600">Premium templates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Email Input */}
        <div className="bg-white rounded-xl p-4 mb-6">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            value={userEmail}
            onChange={handleEmailChange}
            placeholder="your.email@example.com"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Plan Details */}
        {selectedPlan && (
          <div className="bg-white rounded-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">{selectedPlan.name}</h3>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">₹{selectedPlan.price}</div>
                <div className="text-sm text-gray-500">one-time</div>
              </div>
            </div>
            <p className="text-sm text-gray-600">{selectedPlan.description}</p>
          </div>
        )}

        {/* Payment Button */}
        <div className="bg-white rounded-xl p-6 mb-6">
          <PaymentButton
            plan={selectedPlan}
            userEmail={userEmail}
            onSuccess={handlePaymentSuccess}
            onError={handlePaymentError}
            onCancel={handlePaymentCancel}
            disabled={!userEmail.trim() || !userEmail.includes('@')}
            className="mb-4"
          />

          {paymentError && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{paymentError}</p>
            </div>
          )}
        </div>

        {/* Security Note */}
        <div className="flex items-center justify-center gap-2 text-white/60 text-sm mb-4">
          <Shield className="w-4 h-4" />
          <span>Secure payment via Razorpay</span>
        </div>

        {/* Money Back Guarantee */}
        <p className="text-center text-white/60 text-xs">
          30-day money-back guarantee. No questions asked.
        </p>
      </div>
    </div>
  )
}

export default PaymentScreen