import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ComplaintForm from './pages/ComplaintForm'
import ComplaintList from './pages/ComplaintList'

export default function App(){
  const [user, setUser] = useState(null) // placeholder for JWT-auth user
  const navigate = useNavigate()

  useEffect(()=>{
    // TODO: check localStorage for token and load user
    const token = localStorage.getItem('bt_token')
    if(token){
      setUser({name: 'Demo User', email: 'user@example.com'})
    }
  }, [])

  const handleLoginDummy = () => {
    localStorage.setItem('bt_token', 'dummy.jwt.token')
    setUser({name: 'Demo User', email: 'user@example.com'})
    navigate('/complaints')
  }

  const handleLogout = () => {
    localStorage.removeItem('bt_token')
    setUser(null)
    navigate('/')
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-slate-50">
      <Navbar user={user} onLogin={handleLoginDummy} onLogout={handleLogout} />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Navigate to="/submit" replace />} />
          <Route path="/submit" element={<ComplaintForm user={user} />} />
          <Route path="/complaints" element={<ComplaintList user={user} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
