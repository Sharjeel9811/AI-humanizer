import axios from 'axios'
import { signInWithPopup } from 'firebase/auth'
import { motion } from 'motion/react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { auth, provider } from '../lib/FirebaseAuth'
import { setUserData } from '../Redux/UserSlice'
import { api } from '../lib/api'

const cardVariants = {
	initial: { opacity: 0, scale: 0.98, y: 10 },
	animate: {
		opacity: 1,
		scale: 1,
		y: 0,
		transition: {
			duration: 0.45,
			staggerChildren: 0.08,
		},
	},
}

const itemVariants = {
	initial: { opacity: 0, y: 8 },
	animate: { opacity: 1, y: 0 },
}

const Login = () => {
	const [isSigningIn, setIsSigningIn] = useState(false)
	const [errorMsg, setErrorMsg] = useState('')
	const dispatch = useDispatch()
	const navigate = useNavigate()

	const handleGoogleSignIn = async () => {
		if (isSigningIn) return
		setErrorMsg('')
		setIsSigningIn(true)
		try {
			const data = await signInWithPopup(auth, provider)
			const payload = {
				name: data.user.displayName || 'Google User',
				email: data.user.email,
				uid: data.user.uid,
				photoURL: data.user.photoURL,
			}

			const response = await axios.post(api.url('/api/users/google'), payload, {
				withCredentials: true,
			})

			dispatch(setUserData(response.data.user))
			navigate('/')
		} catch (error) {
			console.error('Login error:', error)
			if (error.code === 'auth/popup-closed-by-user') {
				setErrorMsg('Popup was closed before completing sign-in. Please try again.')
			} else if (error.code === 'auth/popup-blocked') {
				setErrorMsg('Popup was blocked by your browser. Please allow popups for this site.')
			} else if (error.code === 'auth/unauthorized-domain') {
				setErrorMsg('This domain is not authorized for Firebase authentication. Go to Firebase Console > Authentication > Settings > Authorized domains and add this domain.')
			} else if (error.code === 'auth/cancelled-popup-request') {
				setErrorMsg('Only one popup request is allowed at a time.')
			} else if (error.message?.includes('Network Error') || error.code === 'ERR_NETWORK') {
				setErrorMsg('Cannot reach the server. Make sure the backend is running on http://localhost:5000.')
			} else if (error.response) {
				setErrorMsg(`Server error: ${error.response.data?.message || error.response.status}`)
			} else {
				setErrorMsg(error.message || 'An unexpected error occurred. Check the console for details.')
			}
		} finally {
			setIsSigningIn(false)
		}
	}
	return (
		<main className='relative flex min-h-screen items-center justify-center overflow-hidden bg-[#04110b] px-4 text-white'>
			<div className='absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(74,222,128,0.18),transparent_35%),linear-gradient(180deg,#04110b_0%,#020504_100%)]' />
			<div className='absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-size-[72px_72px] opacity-20' />

			<motion.section
				variants={cardVariants}
				initial='initial'
				animate='animate'
				className='relative z-10 w-full max-w-sm rounded-3xl border border-white/10 bg-white/5 px-6 py-7 shadow-[0_18px_70px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:px-7 sm:py-8'
			>
				{errorMsg && (
					<motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className='mb-4 rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-xs text-red-400 leading-relaxed'>
						{errorMsg}
					</motion.div>
				)}
				<motion.div variants={itemVariants} className='text-center'>
					<motion.div
						whileHover={{ scale: 1.06, rotate: 4 }}
						transition={{ type: 'spring', stiffness: 300, damping: 18 }}
						className='mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/15 ring-1 ring-emerald-400/20'
					>
						<span className='text-lg'>✨</span>
					</motion.div>
					<p className='mt-3 text-xs uppercase tracking-[0.35em] text-emerald-300'>Welcome</p>
					<h1 className='mt-2 text-2xl font-semibold tracking-tight sm:text-[2rem]'>Sign in</h1>
					<p className='mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-300'>Use your email and password, or continue with Google.</p>
				</motion.div>

				<motion.form variants={itemVariants} className='mt-7 space-y-3.5'>
					<motion.label whileHover={{ y: -1 }} className='block'>
						<span className='mb-2 block text-sm font-medium text-slate-200'>Email</span>
						<input
							type='email'
							placeholder='you@example.com'
							className='w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400 focus:bg-black/40 focus:ring-4 focus:ring-emerald-400/15'
						/>
					</motion.label>

					<motion.label whileHover={{ y: -1 }} className='block'>
						<span className='mb-2 block text-sm font-medium text-slate-200'>Password</span>
						<input
							type='password'
							placeholder='••••••••'
							className='w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400 focus:bg-black/40 focus:ring-4 focus:ring-emerald-400/15'
						/>
					</motion.label>

					<motion.div variants={itemVariants} className='relative py-1.5'>
						<div className='absolute inset-0 flex items-center'>
							<span className='w-full border-t border-white/10' />
						</div>
						<div className='relative mx-auto flex w-fit items-center justify-center rounded-full border border-white/10 bg-[#07150f] px-3 py-0.5 text-[10px] uppercase tracking-[0.32em] text-slate-400'>
							or
						</div>
					</motion.div>

					<motion.button onClick={handleGoogleSignIn}
						variants={itemVariants}
						whileHover={{ y: -2, scale: 1.01 }}
						whileTap={{ scale: 0.99 }}
						type='button'
						disabled={isSigningIn}
						className='flex w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-[0_10px_24px_rgba(255,255,255,0.08)] transition duration-300 hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-[0_14px_28px_rgba(255,255,255,0.12)] active:translate-y-0'
					>
						<svg viewBox='0 0 48 48' className='h-5 w-5' aria-hidden='true'>
							<path fill='#FFC107' d='M43.611 20.083H42V20H24v8h11.303C33.654 32.657 29.315 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.651-.389-3.917z' />
							<path fill='#FF3D00' d='M6.306 14.691l6.571 4.819C14.655 16.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4c-7.682 0-14.374 4.337-17.694 10.691z' />
							<path fill='#4CAF50' d='M24 44c5.176 0 9.891-1.98 13.454-5.194l-6.19-5.238C29.184 35.091 26.715 36 24 36c-5.294 0-9.618-3.317-11.287-7.946l-6.521 5.025C9.473 39.556 16.227 44 24 44z' />
							<path fill='#1976D2' d='M43.611 20.083H42V20H24v8h11.303a12.034 12.034 0 0 1-4.039 5.568l.003-.002 6.19 5.238C36.86 36.84 40 31.8 40 24c0-1.341-.138-2.651-.389-3.917z' />
						</svg>
						Sign in with Google
					</motion.button>
				</motion.form>
			</motion.section>
		</main>
	)
}

export default Login
