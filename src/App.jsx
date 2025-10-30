import React from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import HomePage from './components/HomePage'
import OnboardingSurvey from './components/OnboardingSurvey'
import LoginPage from './components/LoginPage'

export default function App() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen">
      <header className="py-4 px-6 bg-white/10 backdrop-blur-sm">
        <div className="max-w-8xl mx-auto flex justify-between items-center  "                
>
          <span className="text-2xl font-bold flex items-center gap-2" onClick={() => navigate('/')}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm4 0h-2v-6h2v6zm-2-8h-2V7h2v2z" />
            </svg>
            AutoInsta
          </span>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/login')}
              className="bg-primary text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all hover:bg-black/60"
            >
              Get Started Free →
            </button>
          </div>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<HomePage onGetStarted={() => navigate('/login')} />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/onboarding" element={<OnboardingSurvey />} />
      </Routes>
    </div>
  )
}
