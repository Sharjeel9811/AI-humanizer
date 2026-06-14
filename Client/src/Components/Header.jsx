import { Sparkle } from 'lucide-react'
import { motion } from 'motion/react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { auth } from '../lib/FirebaseAuth'

const Header = () => {
  const navigate = useNavigate()
  const user = useSelector((state) => state.userData.user)
  const isLoggedIn = Boolean(user?.email || auth.currentUser?.email)
  const firstName = user?.displayName ? user.displayName.split(' ')[0] : user?.email?.split('@')[0] || 'Guest'

  return (
    <div className='flex flex-col items-center gap-6 px-4 py-20 text-center text-white sm:py-24 lg:py-28'>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='mb-2 flex items-center gap-2 rounded-full border border-green-300 bg-transparent px-5 py-2 text-sm font-medium text-green-300'
      >
        <Sparkle className='text-green-500 animate-pulse' size={18} />
        Powered By AI

      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='mt-2 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl'
      >
        Make AI text sound <br className='hidden sm:block' />
        <span className='inline-block bg-linear-to-r from-green-400 to-green-700 bg-clip-text text-transparent'>genuinely</span>{' '}
        human

      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='mx-auto max-w-2xl text-sm leading-7 text-gray-400 sm:text-base'
      >
        Paste any AI-generated paragraph. We detect robotic patterns, rewrite with natural rhythm, and score exactly how human the output sounds - in under 3 seconds.
      </motion.p>

      <div className='mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4'>
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className='rounded-lg bg-green-500 px-6 py-3 font-semibold text-black transition-colors duration-300 hover:bg-green-600'
          onClick={() => navigate(isLoggedIn ? '/dashboard' : '/login')}
        >
        {isLoggedIn ? 'View dashboard' : 'Get Started'}
        </motion.button>
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className='rounded-lg border border-white/10 bg-gray-800 px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-gray-700'
        >
        Learn More
        </motion.button>
      </div>

      <div className='mt-12 w-full max-w-5xl border-y border-white/10 py-6'>
        <div className='grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:divide-x sm:divide-white/10'>
          <div className='text-center sm:px-4'>
            <h4 className='text-3xl font-semibold tracking-tight text-white'>98%</h4>
            <p className='mt-2 text-xs font-medium uppercase tracking-[0.24em] text-gray-400'>
              Detection Accuracy
            </p>
          </div>

          <div className='text-center sm:px-4'>
            <h4 className='text-3xl font-semibold tracking-tight text-white'>4</h4>
            <p className='mt-2 text-xs font-medium uppercase tracking-[0.24em] text-gray-400'>
              Tone Nodes
            </p>
          </div>

          <div className='text-center sm:px-4'>
            <h4 className='text-3xl font-semibold tracking-tight text-white'>{'<'}3s</h4>
            <p className='mt-2 text-xs font-medium uppercase tracking-[0.24em] text-gray-400'>
              Average Response
            </p>
          </div>

          <div className='text-center sm:px-4'>
            <h4 className='text-3xl font-semibold tracking-tight text-white'>Free</h4>
            <p className='mt-2 text-xs font-medium uppercase tracking-[0.24em] text-gray-400'>
              To Start
            </p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Header

