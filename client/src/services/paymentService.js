/**
 * Payment Service for Razorpay Integration
 * Handles payment initiation, verification, and status management
 */

const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_1234567890' // Replace with actual test/live key
const SERVER_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

class PaymentService {
  constructor() {
    this.loadRazorpayScript()
  }

  // Load Razorpay script dynamically
  async loadRazorpayScript() {
    return new Promise((resolve) => {
      // Check if Razorpay is already loaded
      if (window.Razorpay) {
        resolve(true)
        return
      }

      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => {
        resolve(true)
      }
      script.onerror = () => {
        resolve(false)
      }
      document.body.appendChild(script)
    })
  }

  // Create payment order on server
  async createOrder(planType = 'premium', userEmail = '') {
    try {
      const response = await fetch(`${SERVER_BASE_URL}/api/create-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          plan: planType,
          userEmail: userEmail
        })
      })

      if (!response.ok) {
        throw new Error('Failed to create payment order')
      }

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || 'Failed to create order')
      }

      return result.order
    } catch (error) {
      console.error('Error creating payment order:', error)
      throw error
    }
  }

  // Verify payment on server
  async verifyPayment(paymentData) {
    try {
      const response = await fetch(`${SERVER_BASE_URL}/api/verify-payment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(paymentData)
      })

      if (!response.ok) {
        throw new Error('Payment verification failed')
      }

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || 'Payment verification failed')
      }

      return result.verified
    } catch (error) {
      console.error('Error verifying payment:', error)
      throw error
    }
  }

  // Initiate Razorpay payment
  async initiatePayment(planType = 'premium', userEmail = '', options = {}) {
    try {
      // Ensure Razorpay script is loaded
      const scriptLoaded = await this.loadRazorpayScript()
      if (!scriptLoaded) {
        throw new Error('Payment gateway failed to load. Please try again.')
      }

      // Create order on server
      const order = await this.createOrder(planType, userEmail)

      // Prepare Razorpay options
      const razorpayOptions = {
        key: RAZORPAY_KEY,
        amount: order.amount,
        currency: order.currency || 'INR',
        name: 'ResumeSetu',
        description: 'Premium Plan - Lifetime Access',
        order_id: order.id,
        image: '/logo.png', // Add your logo here
        prefill: {
          email: userEmail,
          contact: options.phone || ''
        },
        notes: {
          plan: planType,
          email: userEmail
        },
        theme: {
          color: '#2563eb' // Blue color matching your theme
        },
        modal: {
          ondismiss: () => {
            if (options.onCancel) {
              options.onCancel()
            }
          }
        },
        handler: async (response) => {
          try {
            // Verify payment on server
            const verified = await this.verifyPayment({
              orderId: order.id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature
            })

            if (verified) {
              if (options.onSuccess) {
                options.onSuccess({
                  orderId: order.id,
                  paymentId: response.razorpay_payment_id,
                  plan: planType,
                  amount: order.amount
                })
              }
            } else {
              throw new Error('Payment verification failed')
            }
          } catch (error) {
            if (options.onError) {
              options.onError(error)
            }
          }
        }
      }

      // Open Razorpay checkout
      const razorpay = new window.Razorpay(razorpayOptions)

      razorpay.on('payment.failed', (response) => {
        const error = new Error(response.error.description || 'Payment failed')
        error.code = response.error.code
        error.source = response.error.source
        error.step = response.error.step

        if (options.onError) {
          options.onError(error)
        }
      })

      razorpay.open()

      return {
        success: true,
        orderId: order.id
      }
    } catch (error) {
      console.error('Error initiating payment:', error)

      if (options.onError) {
        options.onError(error)
      }

      throw error
    }
  }

  // Get plan details
  getPlanDetails(planType = 'premium') {
    const plans = {
      premium: {
        name: 'ResumeSetu Premium',
        price: 99,
        currency: 'INR',
        description: 'One-time payment, lifetime access',
        features: [
          'Unlimited resume downloads',
          'No watermark on PDFs',
          'Complete resume analysis',
          'All suggestion types revealed',
          'Format conversion (Word ↔ PDF)',
          'Access to premium templates',
          'Priority customer support',
          'Future feature updates included'
        ],
        popular: true
      }
    }

    return plans[planType] || plans.premium
  }

  // Format currency for display
  formatCurrency(amount, currency = 'INR') {
    const formatters = {
      'INR': (amt) => `₹${amt}`,
      'USD': (amt) => `$${amt}`,
      'EUR': (amt) => `€${amt}`
    }

    const formatter = formatters[currency] || formatters.INR
    return formatter(amount)
  }

  // Get payment history (mock for now)
  async getPaymentHistory(userEmail) {
    try {
      // In a real app, this would fetch from server
      const mockHistory = [
        {
          id: 'pay_123456789',
          orderId: 'order_123456789',
          amount: 99,
          currency: 'INR',
          plan: 'premium',
          status: 'success',
          createdAt: new Date().toISOString(),
          method: 'card'
        }
      ]

      return mockHistory
    } catch (error) {
      console.error('Error fetching payment history:', error)
      return []
    }
  }

  // Cancel payment (for ongoing payments)
  cancelPayment() {
    // This would typically close any open payment modals
    console.log('Payment cancelled by user')
  }
}

// Create singleton instance
const paymentService = new PaymentService()

// Export convenience functions
export const initiatePayment = (planType, userEmail, options) =>
  paymentService.initiatePayment(planType, userEmail, options)

export const getPlanDetails = (planType) =>
  paymentService.getPlanDetails(planType)

export const formatCurrency = (amount, currency) =>
  paymentService.formatCurrency(amount, currency)

export const getPaymentHistory = (userEmail) =>
  paymentService.getPaymentHistory(userEmail)

export default paymentService