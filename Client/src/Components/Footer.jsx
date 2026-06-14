import { Sparkle } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='mt-8 border-t border-white/10 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.12),transparent_35%),linear-gradient(180deg,rgba(10,10,10,0.95),rgba(0,0,0,1))] px-4 py-12 sm:py-14'>
      <div className='mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:items-start'>
        <div>
          <div className='flex items-center gap-3 text-2xl font-bold text-white'>
            <div className='flex h-10 w-10 items-center justify-center rounded-2xl border border-green-400/20 bg-green-400/10 text-green-300'>
              <Sparkle size={20} />
            </div>
            Ai-Humanizer
          </div>
          <p className='mt-4 max-w-md text-sm leading-7 text-gray-400'>
            Humanize AI text with better rhythm, cleaner tone, and a fast workflow that fits the way you write.
          </p>
        </div>

        <div>
          <p className='text-sm font-semibold uppercase tracking-[0.2em] text-green-300'>Quick Links</p>
          <div className='mt-4 flex flex-col gap-3 text-sm text-gray-400'>
            <a className='transition-colors hover:text-white' href='#features'>Features</a>
            <a className='transition-colors hover:text-white' href='#how-it-works'>How it Works</a>
            <a className='transition-colors hover:text-white' href='#pricing'>Pricing</a>
            <a className='transition-colors hover:text-white' href='#faq'>FAQ</a>
          </div>
        </div>

        <div>
          <p className='text-sm font-semibold uppercase tracking-[0.2em] text-green-300'>Get Started</p>
          <p className='mt-4 text-sm leading-7 text-gray-400'>
            Start free, explore the plans, or sign in to continue your workflow.
          </p>
          <div className='mt-5 flex flex-wrap gap-3'>
            <Link to='/' className='rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10'>Home</Link>
            <Link to='/login' className='rounded-2xl bg-green-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-green-400'>Sign in</Link>
          </div>
        </div>
      </div>

      <div className='mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between'>
        <p>© 2026 Ai-Humanizer. All rights reserved.</p>
        <p>Built for faster, more natural writing.</p>
      </div>
    </footer>
  )
}

export default Footer
