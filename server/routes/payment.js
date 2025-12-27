import express from 'express'
import crypto from 'crypto'

const router = express.Router()

// Mock Razorpay configuration (replace with actual keys)
const RAZORPAY_KEY_ID = 'rzp_test_1234567890'
const RAZORPAY_KEY_SECRET = 'test_secret_key_1234567890'

// Plan configurations
const PLANS = {
  premium: {
    name: 'ResumeSetu Premium',
    amount: 9900, // Amount in paise (₹99.00)
    currency: 'INR',
    description: 'One-time payment for lifetime access'
  }
}

/**
 * Create payment order
 * POST /api/create-order
 */
router.post('/create-order', (req, res) => {
  try {
    const { plan = 'premium', userEmail = '' } = req.body

    // Validate plan
    const planConfig = PLANS[plan]
    if (!planConfig) {
      return res.status(400).json({
        error: 'Invalid plan type',
        message: 'Please select a valid plan'
      })
    }

    // Generate unique order ID
    const orderId = `order_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`

    // In production, this would create an actual Razorpay order
    // const razorpay = new Razorpay({
    //   key_id: RAZORPAY_KEY_ID,
    //   key_secret: RAZORPAY_KEY_SECRET
    // })

    // const options = {
    //   amount: planConfig.amount,
    //   currency: planConfig.currency,
    //   receipt: orderId,
    //   notes: {
    //     plan: plan,
    //     userEmail: userEmail
    //   }
    // }

    // const order = await razorpay.orders.create(options)

    // Mock order response for development
    const mockOrder = {
      id: orderId,
      amount: planConfig.amount,
      currency: planConfig.currency,
      receipt: orderId,
      status: 'created',
      created_at: Math.floor(Date.now() / 1000),
      notes: {
        plan: plan,
        userEmail: userEmail
      }
    }

    // Log for debugging
    console.log(`📦 Order created: ${orderId} for ${userEmail} - Plan: ${plan}`)

    res.json({
      success: true,
      order: mockOrder,
      plan: planConfig
    })

  } catch (error) {
    console.error('Error creating payment order:', error)
    res.status(500).json({
      error: 'Failed to create payment order',
      message: 'Please try again later'
    })
  }
})

/**
 * Verify payment
 * POST /api/verify-payment
 */
router.post('/verify-payment', (req, res) => {
  try {
    const { orderId, paymentId, signature } = req.body

    if (!orderId || !paymentId || !signature) {
      return res.status(400).json({
        error: 'Missing payment verification data',
        message: 'Please provide order ID, payment ID, and signature'
      })
    }

    // In production, verify the payment signature with Razorpay
    // const body = orderId + '|' + paymentId
    // const expectedSignature = crypto
    //   .createHmac('sha256', RAZORPAY_KEY_SECRET)
    //   .update(body.toString())
    //   .digest('hex')

    // const isValidSignature = expectedSignature === signature

    // For development, always return success
    const isValidSignature = true

    if (isValidSignature) {
      // Log successful payment
      console.log(`✅ Payment verified: ${paymentId} for order: ${orderId}`)

      // In production, you would:
      // 1. Update user's premium status in database
      // 2. Send confirmation email
      // 3. Log payment details
      // 4. Update analytics

      res.json({
        success: true,
        verified: true,
        message: 'Payment verified successfully',
        paymentData: {
          orderId,
          paymentId,
          verifiedAt: new Date().toISOString()
        }
      })
    } else {
      console.log(`❌ Payment verification failed: ${paymentId}`)

      res.status(400).json({
        error: 'Payment verification failed',
        message: 'Invalid payment signature'
      })
    }

  } catch (error) {
    console.error('Error verifying payment:', error)
    res.status(500).json({
      error: 'Payment verification error',
      message: 'Please contact support if payment was successful'
    })
  }
})

/**
 * Get payment status
 * GET /api/payment-status/:orderId
 */
router.get('/payment-status/:orderId', (req, res) => {
  try {
    const { orderId } = req.params

    // In production, fetch from Razorpay or database
    // const razorpay = new Razorpay({
    //   key_id: RAZORPAY_KEY_ID,
    //   key_secret: RAZORPAY_KEY_SECRET
    // })
    // const order = await razorpay.orders.fetch(orderId)

    // Mock response for development
    const mockStatus = {
      orderId,
      status: 'created', // created, attempted, paid
      amount: 9900,
      currency: 'INR',
      createdAt: new Date().toISOString()
    }

    res.json({
      success: true,
      status: mockStatus
    })

  } catch (error) {
    console.error('Error fetching payment status:', error)
    res.status(500).json({
      error: 'Failed to fetch payment status',
      message: 'Please try again later'
    })
  }
})

/**
 * Webhook endpoint for Razorpay
 * POST /api/payment-webhook
 */
router.post('/payment-webhook', (req, res) => {
  try {
    const signature = req.headers['x-razorpay-signature']
    const body = JSON.stringify(req.body)

    // In production, verify webhook signature
    // const expectedSignature = crypto
    //   .createHmac('sha256', WEBHOOK_SECRET)
    //   .update(body)
    //   .digest('hex')

    // if (signature !== expectedSignature) {
    //   return res.status(400).json({ error: 'Invalid signature' })
    // }

    const event = req.body

    console.log(`🔔 Webhook received: ${event.event}`)

    // Handle different webhook events
    switch (event.event) {
      case 'payment.captured':
        console.log(`💰 Payment captured: ${event.payload.payment.entity.id}`)
        // Update user premium status
        // Send confirmation email
        break

      case 'payment.failed':
        console.log(`❌ Payment failed: ${event.payload.payment.entity.id}`)
        // Handle failed payment
        break

      case 'order.paid':
        console.log(`✅ Order paid: ${event.payload.order.entity.id}`)
        // Handle successful order
        break
    }

    res.json({ success: true })

  } catch (error) {
    console.error('Webhook error:', error)
    res.status(500).json({ error: 'Webhook processing failed' })
  }
})

/**
 * Get available plans
 * GET /api/plans
 */
router.get('/plans', (req, res) => {
  try {
    const plans = Object.entries(PLANS).map(([key, plan]) => ({
      id: key,
      ...plan,
      amountDisplay: `₹${(plan.amount / 100).toFixed(0)}` // Convert paise to rupees
    }))

    res.json({
      success: true,
      plans
    })

  } catch (error) {
    console.error('Error fetching plans:', error)
    res.status(500).json({
      error: 'Failed to fetch plans',
      message: 'Please try again later'
    })
  }
})

export default router