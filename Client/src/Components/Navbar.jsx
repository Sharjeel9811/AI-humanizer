import { Menu, X } from 'lucide-react'
import { signOut } from 'firebase/auth'
import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from '../lib/FirebaseAuth'
import { setUserData } from '../Redux/UserSlice'

const Navbar = () => {
  const user = useSelector((s) => s.userData.user)
  const [open, setOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await signOut(auth)
    } catch (e) {
      console.error(e)
    }
    dispatch(setUserData(null))
    navigate('/login')
  }

  const firstName = (user?.name || user?.displayName || user?.email || 'User').split(' ')[0]
  const firstNameInitial = firstName.charAt(0).toUpperCase()
  const defaultCreditsByPlan = user?.plan === 'Pro' ? 5000 : user?.plan === 'Team' ? 10000 : 1000
  const displayCredits = (user?.credits ?? defaultCreditsByPlan) || defaultCreditsByPlan

  const containerRef = useRef(null)

  useEffect(() => {
    const onDocClick = (e) => {
      if (open && containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [open])

  const menuVariants = {
    hidden: { opacity: 0, y: -8, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.28, ease: 'easeOut' } },
  }

  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How it works' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#faq', label: 'FAQ' },
  ]

  return (
    <motion.div
      className='sticky top-0 z-10 border-b border-slate-600 bg-black/95 px-4 py-3 shadow-2xl backdrop-blur-md'
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className='mx-auto max-w-6xl flex items-center justify-between'>
        <h1 className='flex items-center gap-3 text-2xl font-bold text-white shrink-0'>
          <div className='h-4 w-4 rounded-full bg-green-500' />
          Ai-Humanizer
        </h1>

        {/* Desktop nav links */}
        <div className='hidden sm:flex items-center gap-x-4 gap-y-2 text-sm flex-wrap justify-center'>
          {navLinks.map(link => (
            <a key={link.href} className='cursor-pointer text-gray-400 transition-colors duration-300 hover:text-white' href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop auth section */}
        <div className='hidden sm:flex items-center'>
          {user ? (
            <div className='relative' ref={containerRef}>
              <button
                onClick={() => setOpen((v) => !v)}
                className='flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-sm font-semibold text-emerald-300'
                aria-label='User menu'
              >
                <span className='flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-black'>
                  {firstNameInitial}
                </span>
                <span className='flex items-center gap-2'>
                  <span>{firstName}</span>
                  <span className='rounded-full border border-emerald-400/20 bg-black/30 px-2 py-0.5 text-[10px] uppercase tracking-[0.22em] text-emerald-200'>
                    {user.plan || 'Free'}
                  </span>
                </span>
              </button>

              {open && (
                <motion.div
                  initial='hidden'
                  animate='visible'
                  variants={menuVariants}
                  className='absolute right-0 mt-2 w-64 rounded-xl border border-white/10 bg-linear-to-br from-black/60 to-white/5 p-3 text-sm text-white shadow-2xl backdrop-blur-md'
                >
                  <div className='flex items-center gap-3 border-b border-white/6 pb-3'>
                    <div className='flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-lg font-bold text-black'>
                      {firstNameInitial}
                    </div>
                    <div>
                      <div className='font-medium text-white'>{user.name || user.displayName || firstName}</div>
                      <div className='text-xs text-slate-300'>{user.email}</div>
                    </div>
                  </div>

                  <div className='mt-3'>
                    <div className='border-t border-white/6 pt-3'>
                      <div className='text-xs text-slate-400'>Plan</div>
                      <div className='mt-2 flex items-center gap-3'>
                        <span className='inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-300'>
                          <svg className='h-3 w-3 text-emerald-300' viewBox='0 0 24 24' fill='none'><path d='M12 2v6l4 2-4 2v6l-4-2v-6l4-2V2z' stroke='currentColor' strokeWidth='1' /></svg>
                          {user.plan || 'Free'}
                        </span>
                        <span className='text-xs text-slate-400'>Credits: {displayCredits}</span>
                      </div>
                    </div>
                  </div>

                  <div className='mt-3'>
                    <button onClick={handleLogout} className='w-full rounded-md bg-red-600/90 px-3 py-2 text-sm font-semibold text-white'>
                      Logout
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          ) : (
            <Link className='rounded-md border border-white/10 px-4 py-2 font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-300' to='/login'>
              Sign in
            </Link>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className='sm:hidden p-1.5 rounded-lg text-gray-400 hover:text-white'
          aria-label='Toggle menu'
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className='sm:hidden mt-3 border-t border-white/10 pt-3 flex flex-col gap-3'
        >
          {navLinks.map(link => (
            <a
              key={link.href}
              className='cursor-pointer text-gray-400 transition-colors duration-300 hover:text-white text-sm py-1'
              href={link.href}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className='pt-2 border-t border-white/10'>
            {user ? (
              <div className='flex flex-col gap-2'>
                <div className='flex items-center gap-3 text-sm text-gray-300'>
                  <span className='flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-black'>
                    {firstNameInitial}
                  </span>
                  <div>
                    <div className='font-medium text-white'>{user.name || user.displayName || firstName}</div>
                    <div className='text-xs text-gray-400'>{user.email}</div>
                  </div>
                </div>
                <button onClick={handleLogout} className='w-full rounded-md bg-red-600/90 px-3 py-2 text-sm font-semibold text-white mt-1'>
                  Logout
                </button>
              </div>
            ) : (
              <Link
                className='block w-full text-center rounded-md border border-white/10 px-4 py-2 font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-300'
                to='/login'
                onClick={() => setMobileOpen(false)}
              >
                Sign in
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default Navbar

