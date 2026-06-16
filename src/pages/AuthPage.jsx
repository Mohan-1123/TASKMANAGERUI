import { useState } from 'react'
import LoginForm from '../components/LoginForm.jsx'
import SignupForm from '../components/SignupForm.jsx'

export default function AuthPage() {
  const [view, setView] = useState('login')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-12">
      {view === 'login' ? (
        <LoginForm onSwitch={() => setView('signup')} />
      ) : (
        <SignupForm onSwitch={() => setView('login')} />
      )}
    </div>
  )
}
