import axios from 'axios'
import { motion } from 'motion/react'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { auth } from '../lib/FirebaseAuth'
import { api } from '../lib/api'

const PricingCard = ({ title, price, description, features, highlighted = false, ctaLabel, ctaTo = '/login', isCheckoutPlan = false, planKey }) => {
  const navigate = useNavigate()
  const user = useSelector((state) => state.userData.user)
  const isLoggedIn = Boolean(user?.email || auth.currentUser?.email)
  const [loading, setLoading] = useState(false)

  const handleAction = async () => {
    if (!isCheckoutPlan) {
      if (ctaTo.startsWith('mailto:')) {
        window.location.href = ctaTo
        return
      }

      if (isLoggedIn) {
        navigate('/dashboard')
        return
      }

      navigate(ctaTo)
      return
    }

    if (!isLoggedIn) {
      navigate('/login')
      return
    }

    setLoading(true)

    try {
      const response = await axios.post(api.url('/api/payments/checkout-session'), {
        planKey,
        email: user?.email || auth.currentUser?.email,
      }, {
        timeout: 10000,
      })

      if (!response.data?.url) {
        throw new Error('Checkout URL was not returned by the server')
      }

      window.location.href = response.data.url
    } catch (error) {
      console.error(error)
      alert(error.response?.data?.message || error.message || 'Unable to start checkout right now')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className={`relative overflow-hidden rounded-3xl border p-6 text-left backdrop-blur-md transition-all duration-300 ${
        highlighted
          ? 'border-green-400/30 bg-white/8 shadow-[0_18px_50px_rgba(34,197,94,0.15)]'
          : 'border-white/10 bg-white/5 shadow-[0_12px_40px_rgba(0,0,0,0.22)]'
      }`}
    >
      {highlighted && (
        <div className='absolute right-4 top-4 rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-green-300'>
          Popular
        </div>
      )}

      <div className='relative flex h-full flex-col'>
        <p className='text-sm font-semibold uppercase tracking-[0.24em] text-green-300'>{title}</p>
        <div className='mt-4 flex items-end gap-1'>
          <span className='text-4xl font-bold tracking-tight text-white'>{price}</span>
          <span className='pb-1 text-sm text-gray-400'>/month</span>
        </div>
        <p className='mt-4 text-sm leading-7 text-gray-400'>{description}</p>

        <ul className='mt-6 space-y-3 text-sm text-gray-300'>
          {features.map((feature) => (
            <li key={feature} className='flex items-start gap-3'>
              <span className='mt-1 h-2 w-2 rounded-full bg-green-400' />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <button
          type='button'
          onClick={handleAction}
          disabled={loading}
          className={`mt-8 rounded-2xl px-5 py-3 text-sm font-semibold transition-colors duration-300 ${
            highlighted
              ? 'bg-green-500 text-black hover:bg-green-400'
              : 'border border-white/10 bg-white/5 text-white hover:bg-white/10'
          }`}
        >
          {loading ? 'Redirecting...' : ctaLabel}
        </button>
      </div>
    </motion.div>
  )
}

export default PricingCard
