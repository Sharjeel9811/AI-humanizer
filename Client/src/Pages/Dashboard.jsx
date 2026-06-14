import axios from 'axios'
import { useEffect, useState, useCallback, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useSearchParams } from 'react-router-dom'
import { setUserData } from '../Redux/UserSlice'
import { Wand2, Copy, Check, Loader2, LogOut, ChevronDown, ExternalLink, MessageCircle, Mail, Menu, X } from 'lucide-react'
import { signOut } from 'firebase/auth'
import { auth } from '../lib/FirebaseAuth'
import { motion } from 'motion/react'
import { api } from '../lib/api'

const tones = [
  { key: 'balanced', label: 'Balanced' },
  { key: 'casual', label: 'Casual' },
  { key: 'formal', label: 'Formal' },
  { key: 'academic', label: 'Academic' },
];

const sampleText = `Furthermore, it is important to note that the utilization of artificial intelligence in various domains has significantly transformed the operational paradigms of numerous organizations. Moreover, the implementation of such technologies necessitates a comprehensive understanding of the underlying mechanisms. Additionally, organizations must leverage cutting-edge solutions to facilitate seamless integration and achieve optimal outcomes. In conclusion, the synergistic effect of these transformative technologies cannot be overstated.`;

const steps = [
  { num: '01', title: 'AI pattern detection', desc: 'Scans clichés, uniform lengths, low burstiness' },
  { num: '02', title: 'Burstiness injection', desc: 'Mixes short & long sentences for natural rhythm' },
  { num: '03', title: 'Vocabulary swap', desc: 'Replaces "utilize", "furthermore", "leverage"' },
  { num: '04', title: 'Voice & contractions', desc: 'Adds contractions and first-person fragments' },
  { num: '05', title: 'Score calculation', desc: 'Burstiness x lexical diversity x contraction rate' },
];

const defaultAnalysis = {
  metrics: { humanization: 0, burstiness: 0, lexicalDiversity: 0, contractionRate: 0 },
  aiLikelihood: 0, wordCount: 0, sentenceCount: 0, clicheCount: 0
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const Dashboard = () => {
  const user = useSelector((state) => state.userData.user)
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const [syncingPayment, setSyncingPayment] = useState(false)
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [selectedTone, setSelectedTone] = useState('balanced')
  const [loading, setLoading] = useState(false)
  const [detecting, setDetecting] = useState(false)
  const [copied, setCopied] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [analysis, setAnalysis] = useState(defaultAnalysis)
  const [outputAnalysis, setOutputAnalysis] = useState(defaultAnalysis)
  const menuRef = useRef(null)
  const detectTimer = useRef(null)

  const firstName = (user?.name || user?.displayName || user?.email || 'User').split(' ')[0]

  useEffect(() => {
    if (detectTimer.current) clearTimeout(detectTimer.current)
    if (!inputText || inputText.trim().length < 10) {
      setAnalysis(defaultAnalysis)
      return
    }
    setDetecting(true)
    detectTimer.current = setTimeout(async () => {
      try {
        const res = await axios.post(api.url('/api/detect'), { text: inputText }, { timeout: 10000 })
        setAnalysis(res.data)
      } catch {
        setAnalysis(defaultAnalysis)
      } finally {
        setDetecting(false)
      }
    }, 600)
    return () => { if (detectTimer.current) clearTimeout(detectTimer.current) }
  }, [inputText])

  useEffect(() => {
    if (!outputText) {
      setOutputAnalysis(defaultAnalysis)
      return
    }
    axios.post(api.url('/api/detect'), { text: outputText }, { timeout: 10000 })
      .then(res => setOutputAnalysis(res.data))
      .catch(() => {})
  }, [outputText])

  useEffect(() => {
    const sessionId = searchParams.get('session_id')
    if (!sessionId || !user?.email) return
    let cancelled = false
    const verifyPayment = async () => {
      setSyncingPayment(true)
      try {
        const response = await axios.get(api.url('/api/payments/verify-session'), {
          params: { sessionId, email: user.email },
          withCredentials: true,
        })
        if (!cancelled) dispatch(setUserData(response.data.user))
      } catch (error) {
        console.error(error)
      } finally {
        if (!cancelled) setSyncingPayment(false)
      }
    }
    verifyPayment()
    return () => { cancelled = true }
  }, [dispatch, searchParams, user?.email])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setUserMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleHumanize = useCallback(async () => {
    if (!inputText || inputText.trim().length < 10) return
    setLoading(true)
    setOutputText('')
    lastInputRef.current = inputText
    try {
      const response = await axios.post(api.url('/api/humanize'), {
        text: inputText,
        tone: selectedTone,
      }, { timeout: 30000 })
      setOutputText(response.data.humanized.text)
      hasOutputRef.current = true
    } catch (error) {
      console.error(error)
      setOutputText('Error: Failed to humanize text. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [inputText, selectedTone])

  const hasOutputRef = useRef(false)
  const lastInputRef = useRef('')

  useEffect(() => {
    if (hasOutputRef.current && lastInputRef.current && !loading) {
      setLoading(true)
      setOutputText('')
      axios.post(api.url('/api/humanize'), {
        text: lastInputRef.current,
        tone: selectedTone,
      }, { timeout: 30000 }).then(res => {
        setOutputText(res.data.humanized.text)
        setLoading(false)
      }).catch(err => {
        console.error(err)
        setOutputText('Error: Failed to humanize text. Please try again.')
        setLoading(false)
      })
    }
  }, [selectedTone])

  const handleCopy = async () => {
    if (!outputText) return
    try {
      await navigator.clipboard.writeText(outputText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  const handleLogout = () => {
    signOut(auth).catch(() => {})
    dispatch(setUserData(null))
    window.location.href = '/'
  }

  const aiColor = analysis.aiLikelihood > 60 ? '#ff5555' : analysis.aiLikelihood > 30 ? '#ffb347' : '#4fffb0'

  return (
    <motion.div initial="hidden" animate="visible" className="min-h-screen" style={{ background: '#0b0b10' }}>
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(circle at 50% -20%, rgba(79,255,176,0.04) 0%, transparent 50%)'
      }} />

      <motion.nav variants={itemVariants} className="relative z-10 flex items-center justify-between px-4 sm:px-6 h-[52px] border-b border-white/[0.07]" style={{ background: 'rgba(11,11,16,0.92)' }}>
        <Link to="/" className="flex items-center gap-1.5 shrink-0">
          <motion.div whileHover={{ scale: 1.1 }} className="w-[7px] h-[7px] rounded-full" style={{ background: '#4fffb0' }} />
          <span className="text-sm font-medium" style={{ color: '#f0f0f5' }}>HumanizeAI</span>
        </Link>
          <div className="hidden sm:flex items-center gap-6 text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>
            <motion.a whileHover={{ color: '#4fffb0' }} className="cursor-pointer" onClick={() => window.location.href = '/'}>Features</motion.a>
            <motion.a whileHover={{ color: '#4fffb0' }} className="cursor-pointer" onClick={() => window.location.href = '/'}>Pricing</motion.a>
            <motion.a whileHover={{ color: '#4fffb0' }} className="cursor-pointer" onClick={() => window.location.href = '/'}>Docs</motion.a>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-1.5 rounded-lg"
            style={{ color: 'rgba(255,255,255,0.5)' }}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </motion.button>
        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <div className="relative" ref={menuRef}>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-colors" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)', color: '#f0f0f5' }}>
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-medium" style={{ background: 'rgba(79,255,176,0.15)', color: '#4fffb0' }}>
                  {firstName[0]}
                </div>
                <span>{firstName}</span>
                <ChevronDown size={12} />
              </motion.button>
              {userMenuOpen && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="absolute right-0 top-full mt-1 w-48 rounded-xl p-1.5 border shadow-2xl" style={{ background: '#16161f', borderColor: 'rgba(255,255,255,0.08)' }}>
                  <div className="px-3 py-2 text-xs border-b border-white/[0.06]" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    <p className="text-sm font-medium" style={{ color: '#f0f0f5' }}>{user.name || user.displayName}</p>
                    <p className="mt-0.5">{user.email}</p>
                    <p className="mt-1" style={{ color: '#4fffb0' }}>{user.plan || 'Free'} plan</p>
                  </div>
                  <button onClick={handleLogout} className="flex items-center gap-2 w-full mt-1 px-3 py-2 rounded-lg text-xs transition-colors hover:bg-white/5" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    <LogOut size={12} /> Sign out
                  </button>
                </motion.div>
              )}
            </div>
          ) : (
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link to="/login" className="px-4 py-1.5 rounded-lg text-xs font-semibold inline-block" style={{ background: '#4fffb0', color: '#0b0b10' }}>
                Sign in
              </Link>
            </motion.div>
          )}
          {user?.plan !== 'Free' && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-[10px] px-2 py-0.5 rounded-full border" style={{ borderColor: 'rgba(79,255,176,0.25)', color: '#4fffb0', background: 'rgba(79,255,176,0.07)' }}>
              {user.plan}
            </motion.span>
          )}
        </div>
      </motion.nav>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="sm:hidden overflow-hidden border-b"
          style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(11,11,16,0.98)' }}
        >
          <div className="flex flex-col px-4 py-3 gap-3 text-sm">
            {['Features', 'Pricing', 'Docs'].map(item => (
              <motion.a
                key={item}
                whileTap={{ scale: 0.97 }}
                className="cursor-pointer py-1.5"
                style={{ color: 'rgba(255,255,255,0.55)' }}
                onClick={() => { window.location.href = '/'; setMobileMenuOpen(false) }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      )}

      {syncingPayment && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 flex items-center justify-center gap-2 py-2 text-xs" style={{ background: 'rgba(79,255,176,0.06)', color: '#4fffb0' }}>
          <Loader2 size={12} className="animate-spin" /> Syncing your payment...
        </motion.div>
      )}

      <motion.section variants={containerVariants} className="relative z-10 px-4 sm:px-6 pt-10 sm:pt-12 pb-6 sm:pb-8 text-center">
        <motion.div variants={itemVariants} className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-wider px-3 py-1 rounded-full mb-4 sm:mb-5" style={{ border: '1px solid rgba(79,255,176,0.18)', color: '#4fffb0', background: 'rgba(79,255,176,0.06)' }}>
          <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="w-1.5 h-1.5 rounded-full" style={{ background: '#4fffb0' }} />
          AI Text Humanizer
        </motion.div>
        <motion.h1 variants={itemVariants} className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-3 px-2" style={{ color: '#f0f0f5' }}>
          Make AI text sound <motion.em whileHover={{ scale: 1.02 }} className="not-italic inline-block" style={{ color: '#4fffb0' }}>genuinely</motion.em> human
        </motion.h1>
        <motion.p variants={itemVariants} className="text-xs sm:text-sm max-w-md mx-auto leading-relaxed mb-6 px-2" style={{ color: 'rgba(255,255,255,0.45)' }}>
          Paste any AI-generated paragraph. Detect robotic patterns, rewrite with natural rhythm, and score exactly how human it sounds.
        </motion.p>
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-6 sm:gap-8 flex-wrap">
          {[
            { num: '98%', label: 'Detection rate' },
            { num: '4 modes', label: 'Tone styles' },
            { num: '<3s', label: 'Avg response' },
          ].map((s, i) => (
            <motion.div key={i} whileHover={{ y: -3 }} className="text-center min-w-[80px]">
              <div className="text-lg sm:text-xl font-semibold" style={{ color: '#f0f0f5' }}>{s.num}</div>
              <div className="text-[10px] sm:text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <motion.section variants={containerVariants} className="relative z-10 px-4 sm:px-5 pb-6">
        <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-[11px]" style={{ color: 'rgba(255,255,255,0.35)' }}>Tone:</span>
          <div className="flex gap-1 flex-wrap">
            {tones.map(t => (
              <motion.button
                key={t.key}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedTone(t.key)}
                className="text-[11px] px-2.5 sm:px-3 py-1.5 rounded-lg transition-all"
                style={{
                  border: `0.5px solid ${selectedTone === t.key ? 'rgba(79,255,176,0.35)' : 'rgba(255,255,255,0.1)'}`,
                  background: selectedTone === t.key ? 'rgba(79,255,176,0.12)' : 'rgba(255,255,255,0.03)',
                  color: selectedTone === t.key ? '#4fffb0' : 'rgba(255,255,255,0.4)',
                }}
              >
                {t.label}
              </motion.button>
            ))}
          </div>
          <div className="hidden sm:block flex-1" />
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleHumanize}
            disabled={loading || inputText.trim().length < 10}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all disabled:opacity-40 w-full sm:w-auto justify-center"
            style={{ background: '#4fffb0', color: '#0b0b10' }}
          >
            {loading ? <Loader2 size={14} className="animate-spin" /> : <Wand2 size={14} />}
            {loading ? 'Humanizing...' : 'Humanize'}
          </motion.button>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
          <motion.div whileHover={{ y: -2 }} className="rounded-xl overflow-hidden" style={{ border: '0.5px solid rgba(255,255,255,0.09)', background: 'rgba(255,255,255,0.03)' }}>
            <div className="flex items-center justify-between px-3.5 py-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}>
              <span className="text-[10px] uppercase tracking-wider font-medium" style={{ color: 'rgba(255,255,255,0.3)' }}>AI-generated text</span>
              <div className="flex gap-1">
                <motion.button whileHover={{ scale: 1.05 }} onClick={() => setInputText(sampleText)} className="text-[10px] px-2 py-0.5 rounded-full" style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.3)' }}>Sample</motion.button>
                <motion.button whileHover={{ scale: 1.05 }} onClick={() => { setInputText(''); setOutputText(''); hasOutputRef.current = false; lastInputRef.current = '' }} className="text-[10px] px-2 py-0.5 rounded-full" style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.3)' }}>Clear</motion.button>
              </div>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste your AI-generated text here..."
              className="w-full min-h-[140px] p-3.5 text-xs leading-relaxed outline-none resize-y placeholder:text-white/15"
              style={{ color: 'rgba(255,255,255,0.55)', background: 'transparent' }}
            />
            <div className="flex items-center justify-between px-3.5 py-1.5 border-t" style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}>
              <span className="text-[10px]" style={{ color: 'rgba(255,255,255,0.25)' }}>{analysis.wordCount} words</span>
              {inputText.length > 10 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1 text-[10px]" style={{ color: aiColor }}>
                  {detecting ? (
                    <Loader2 size={10} className="animate-spin" />
                  ) : (
                    <div className="w-1 h-1 rounded-full" style={{ background: aiColor }} />
                  )}
                  AI likelihood: {analysis.aiLikelihood}%
                </motion.div>
              )}
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -2 }} className="rounded-xl overflow-hidden" style={{ border: '0.5px solid rgba(255,255,255,0.09)', background: 'rgba(255,255,255,0.03)' }}>
            <div className="flex items-center justify-between px-3.5 py-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}>
              <span className="text-[10px] uppercase tracking-wider font-medium" style={{ color: 'rgba(255,255,255,0.3)' }}>Humanized output</span>
              {outputText && (
                <motion.button whileHover={{ scale: 1.05 }} onClick={handleCopy} className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full" style={{ border: '1px solid rgba(79,255,176,0.25)', color: 'rgba(79,255,176,0.7)' }}>
                  {copied ? <Check size={10} /> : <Copy size={10} />}
                  {copied ? 'Copied' : 'Copy'}
                </motion.button>
              )}
            </div>
            <motion.div layout className="min-h-[140px] p-3.5 text-xs leading-relaxed" style={{ color: outputText ? '#b8f5dd' : 'rgba(255,255,255,0.18)' }}>
              {loading ? (
                <div className="flex items-center justify-center h-full py-8">
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                    <Loader2 size={20} style={{ color: '#4fffb0' }} />
                  </motion.div>
                </div>
              ) : outputText || 'Humanized text will appear here...'}
            </motion.div>
            <div className="flex items-center justify-between px-3.5 py-1.5 border-t" style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}>
              <span className="text-[10px]" style={{ color: 'rgba(255,255,255,0.25)' }}>{outputAnalysis.wordCount} words</span>
              {outputText && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1 text-[10px]" style={{ color: '#4fffb0' }}>
                  <div className="w-1 h-1 rounded-full" style={{ background: '#4fffb0' }} />
                  Human score: {outputAnalysis.metrics?.humanization || 0}%
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section variants={containerVariants} className="relative z-10 px-4 sm:px-5 pb-2">
        <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-1.5 sm:gap-2">
          {[
            { label: 'Humanization', value: outputText ? outputAnalysis.metrics?.humanization ?? analysis.metrics.humanization : analysis.metrics.humanization, suffix: '%', sub: 'overall score', barColor: '#4fffb0' },
            { label: 'Burstiness', value: outputText ? outputAnalysis.metrics?.burstiness ?? analysis.metrics.burstiness : analysis.metrics.burstiness, suffix: '%', sub: 'sentence variety', barColor: '#5dcaa5' },
            { label: 'Lexical diversity', value: outputText ? outputAnalysis.metrics?.lexicalDiversity ?? analysis.metrics.lexicalDiversity : analysis.metrics.lexicalDiversity, suffix: '%', sub: 'vocabulary range', barColor: '#378add' },
            { label: 'Contraction rate', value: outputText ? outputAnalysis.metrics?.contractionRate ?? analysis.metrics.contractionRate : analysis.metrics.contractionRate, suffix: '%', sub: 'natural flow', barColor: '#7f77dd' },
          ].map((m, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -3, scale: 1.01 }}
              className="relative rounded-lg overflow-hidden p-3"
              style={{ border: '0.5px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}
            >
              <div className="text-[10px] mb-1" style={{ color: 'rgba(255,255,255,0.3)' }}>{m.label}</div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                key={m.value}
                className="text-xl font-semibold leading-none"
                style={{ color: m.barColor }}
              >
                {m.value}{m.suffix}
              </motion.div>
              <div className="text-[10px] mt-1" style={{ color: 'rgba(255,255,255,0.25)' }}>{m.sub}</div>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(m.value, 100)}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="absolute bottom-0 left-0 h-0.5 rounded-r-full"
                style={{ background: m.barColor }}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <motion.section variants={containerVariants} className="relative z-10 px-4 sm:px-5 py-6 mt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <motion.div variants={itemVariants} className="flex items-center gap-2 mb-4">
          <span className="text-[10px] uppercase tracking-wider font-medium" style={{ color: 'rgba(255,255,255,0.25)' }}>How it works</span>
          <div className="flex-1 h-[0.5px]" style={{ background: 'rgba(255,255,255,0.06)' }} />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-1.5">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -4, scale: 1.02 }}
              className="rounded-lg p-3"
              style={{ border: '0.5px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.025)' }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-[10px] font-semibold mb-1.5"
                style={{ color: '#4fffb0' }}
              >
                {s.num}
              </motion.div>
              <div className="text-[11px] font-medium mb-1" style={{ color: '#f0f0f5' }}>{s.title}</div>
              <div className="text-[10px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.35)' }}>{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="relative z-10 border-t px-4 sm:px-6 py-8 mt-4"
        style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(11,11,16,0.95)' }}
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-1.5 mb-3">
              <div className="w-[7px] h-[7px] rounded-full" style={{ background: '#4fffb0' }} />
              <span className="text-sm font-medium" style={{ color: '#f0f0f5' }}>HumanizeAI</span>
            </div>
            <p className="text-[11px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.35)' }}>
              Making AI text sound genuinely human. Powered by advanced AI with real-time detection and natural rewriting.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-wider font-medium mb-3" style={{ color: 'rgba(255,255,255,0.35)' }}>Product</h4>
            <ul className="space-y-2">
              {['Features', 'Pricing', 'API', 'Changelog'].map(item => (
                <li key={item}>
                  <motion.a whileHover={{ x: 2, color: '#4fffb0' }} href="#" className="text-[11px] transition-colors" style={{ color: 'rgba(255,255,255,0.4)' }}>{item}</motion.a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-wider font-medium mb-3" style={{ color: 'rgba(255,255,255,0.35)' }}>Company</h4>
            <ul className="space-y-2">
              {['About', 'Blog', 'Careers', 'Contact'].map(item => (
                <li key={item}>
                  <motion.a whileHover={{ x: 2, color: '#4fffb0' }} href="#" className="text-[11px] transition-colors" style={{ color: 'rgba(255,255,255,0.4)' }}>{item}</motion.a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-wider font-medium mb-3" style={{ color: 'rgba(255,255,255,0.35)' }}>Legal</h4>
            <ul className="space-y-2">
              {['Privacy', 'Terms', 'Security', 'Cookies'].map(item => (
                <li key={item}>
                  <motion.a whileHover={{ x: 2, color: '#4fffb0' }} href="#" className="text-[11px] transition-colors" style={{ color: 'rgba(255,255,255,0.4)' }}>{item}</motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-6 pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.2)' }}>2025 HumanizeAI. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {[ExternalLink, MessageCircle, Mail].map((Icon, i) => (
              <motion.a
                key={i}
                whileHover={{ y: -2, color: '#4fffb0' }}
                href="#"
                className="transition-colors"
                style={{ color: 'rgba(255,255,255,0.25)' }}
              >
                <Icon size={14} />
              </motion.a>
            ))}
          </div>
        </div>
      </motion.footer>
    </motion.div>
  )
}

export default Dashboard
