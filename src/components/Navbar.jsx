import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar({user, onLogin, onLogout}){
  return (
    <nav className="bg-blue-800 text-white">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center font-bold">BT</div>
          <div>
            <Link to="/" className="text-lg font-semibold">BLOCKTRACE</Link>
            <div className="text-sm opacity-75">Official Cybercrime Reporting</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/submit" className="hover:underline">Submit Complaint</Link>
          <Link to="/complaints" className="hover:underline">My Complaints</Link>
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-sm">{user.name}</span>
              <button onClick={onLogout} className="bg-white text-blue-800 px-3 py-1 rounded">Logout</button>
            </div>
          ) : (
            <button onClick={onLogin} className="bg-white text-blue-800 px-3 py-1 rounded">Login (demo)</button>
          )}
        </div>
      </div>
    </nav>
  )
}
