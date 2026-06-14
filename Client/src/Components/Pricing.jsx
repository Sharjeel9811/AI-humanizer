import { motion } from 'motion/react'
import PricingCard from './PricingCard'

const Pricing = () => {
  const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
  const stripeConfigured = Boolean(stripePublishableKey)

  const plans = [
    {
      title: 'Starter',
      price: '$0',
      description: 'Try the humanizer flow with the essentials included.',
      features: ['1,000 credits included', 'Basic AI detection', 'Standard tone modes'],
      ctaLabel: 'Start Free',
      highlighted: false,
      ctaTo: '/login',
      isCheckoutPlan: false,
    },
    {
      title: 'Pro',
      price: '$19',
      description: 'For creators who want faster output and more control.',
      features: ['5,000 credits included', '100 credits per tool use', 'Priority processing'],
      ctaLabel: 'Buy Pro',
      highlighted: true,
      planKey: 'pro',
      isCheckoutPlan: true,
    },
    {
      title: 'Team',
      price: '$49',
      description: 'Built for teams that need shared access and consistency.',
      features: ['Shared workspace', 'Team analytics', '10,000 credits included'],
      ctaLabel: 'Buy Team',
      highlighted: false,
      planKey: 'team',
      isCheckoutPlan: true,
    },
  ]

  return (
    <section className='px-4 py-16 sm:py-20' id='pricing'>
      <div className='mx-auto flex max-w-6xl flex-col items-center text-center'>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className='inline-flex items-center gap-2 rounded-full border border-green-400/25 bg-green-400/10 px-4 py-2 text-sm font-medium text-green-300'
        >
          <span className='h-2 w-2 rounded-full bg-green-400' />
          Pricing
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className='mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl'
        >
          Choose a plan that fits your workflow
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className='mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base'
        >
          {stripeConfigured
            ? 'Stripe is connected from your environment and the pricing flow is ready for checkout integration.'
            : 'Stripe is not connected yet. Add your publishable key to the .env file and restart the dev server.'}
        </motion.p>

        <div className='mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-300'>
          <span className={`h-2 w-2 rounded-full ${stripeConfigured ? 'bg-green-400' : 'bg-yellow-400'}`} />
          {stripeConfigured ? 'Stripe configured' : 'Stripe not configured'}
        </div>

        <div className='mt-12 grid w-full gap-6 lg:grid-cols-3'>
          {plans.map((plan) => (
            <PricingCard key={plan.title} {...plan} />
          ))}
        </div>



      </div>
    </section>
  )
}

export default Pricing
