import React, { useEffect, useState } from 'react'
import { fetchComplaints } from '../api'

const statusColors = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Verified: 'bg-blue-100 text-blue-800',
  Closed: 'bg-green-100 text-green-800'
}

export default function ComplaintList(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    let mounted = true
    fetchComplaints().then(data => { if(mounted){ setItems(data); setLoading(false) } })
    return ()=> mounted = false
  }, [])

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold text-blue-800 mb-4">My Submitted Complaints</h2>
      {loading ? (
        <div className="p-6 bg-white rounded shadow text-center">Loading...</div>
      ) : (
        <div className="space-y-4">
          {items.map(it => (
            <div key={it.id} className="p-4 bg-white rounded shadow flex justify-between items-center">
              <div>
                <div className="font-medium">{it.title}</div>
                <div className="text-sm text-slate-600">{it.short}</div>
                <div className="text-xs text-slate-500 mt-1">ID: {it.id} • {it.date}</div>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm ${statusColors[it.status] || 'bg-gray-100 text-gray-800'}`}>{it.status}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
