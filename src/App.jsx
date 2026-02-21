import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import PostProblem from './pages/PostProblem'
import ProblemDetail from './pages/ProblemDetail'
import ClaimsPage from './pages/ClaimsPage'
import ThreadPage from './pages/ThreadPage'
import SurveyPage from './pages/SurveyPage'
import Navbar from './components/Navbar'
import ProfilePage from './pages/ProfilePage'
import { useAuth } from './contexts/LocalAuthProvider'

export default function App() {
  function Protected({children}){
    const {user, loading} = useAuth()
    if(loading) return <div className="container"><div className="card">Loading...</div></div>
    return user ? children : <Navigate to="/login" replace />
  }

  return (
    <div className="app-root">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/profile" element={<Protected><ProfilePage/></Protected>} />
          <Route path="/home" element={<Protected><HomePage /></Protected>} />
          <Route path="/post-problem" element={<Protected><PostProblem /></Protected>} />
          <Route path="/problem/:id" element={<Protected><ProblemDetail /></Protected>} />
          <Route path="/claims/:id" element={<Protected><ClaimsPage /></Protected>} />
          <Route path="/thread/:id" element={<Protected><ThreadPage /></Protected>} />
          <Route path="/survey/:id" element={<Protected><SurveyPage /></Protected>} />
        </Routes>
      </main>
    </div>
  )
}
