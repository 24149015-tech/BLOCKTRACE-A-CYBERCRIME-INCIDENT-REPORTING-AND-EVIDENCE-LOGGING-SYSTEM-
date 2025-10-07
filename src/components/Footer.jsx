import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-slate-100 text-slate-700">
      <div className="container mx-auto px-4 py-6 text-center text-sm">
        <div>BLOCKTRACE — Secure Cybercrime Reporting</div>
        <div className="opacity-75">&copy; {new Date().getFullYear()} BLOCKTRACE. All rights reserved.</div>
      </div>
    </footer>
  )
}
