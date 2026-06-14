import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import axios from 'axios'
import { onAuthStateChanged } from 'firebase/auth'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { auth } from './lib/FirebaseAuth'
import { setUserData } from './Redux/UserSlice'
import { api } from './lib/api'
import Dashboard from './Pages/Dashboard'
import Home from './Pages/Home'
import Login from './Pages/Login'



const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser?.email) {
        dispatch(setUserData(null))
        return
      }

      try {
        const response = await axios.get(api.url('/api/users/me'), {
          params: { email: firebaseUser.email },
          withCredentials: true,
        })

        dispatch(setUserData(response.data.user))
      } catch (error) {
        dispatch(
          setUserData({
            name: firebaseUser.displayName,
            email: firebaseUser.email,
            photoURL: firebaseUser.photoURL,
          }),
        )
      }
    })

    return () => unsubscribe()
  }, [dispatch])

  return (
    <div className='min-h-screen bg-black text-white scroll-smooth'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/login' element={<Login />} />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App

