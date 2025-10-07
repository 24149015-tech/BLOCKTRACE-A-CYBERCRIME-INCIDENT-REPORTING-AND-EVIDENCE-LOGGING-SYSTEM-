import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { submitComplaint } from '../api'
import { useNavigate } from 'react-router-dom'

const crimeTypes = [
  'Phishing', 'Unauthorized Access', 'DDOS', 'Malware', 'Financial Fraud', 'Other'
]

export default function ComplaintForm({user}){
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const navigate = useNavigate()

  const onFileChange = (e) => {
    setFiles(e.target.files)
  }

  const onSubmit = async (data) => {
    setLoading(true)
    setMessage(null)
    try{
      const res = await submitComplaint(data, files)
      setMessage({ type: 'success', text: `Complaint submitted — ID ${res.complaintId}` })
      // optional: navigate to list after short delay
      setTimeout(()=> navigate('/complaints'), 1200)
    }catch(err){
      setMessage({ type: 'error', text: err?.message || 'Submission failed' })
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-semibold mb-2 text-blue-800">Submit a Cybercrime Complaint</h1>
      <p className="text-sm text-slate-600 mb-4">Please provide as much detail as possible. Your information is treated confidentially.</p>

      {message && (
        <div className={`p-3 rounded mb-4 ${message.type==='success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Full Name</label>
          <input {...register('fullName', { required: true })} className="w-full mt-1 p-2 border rounded" defaultValue={user?.name || ''} />
          {errors.fullName && <div className="text-red-600 text-sm">Full name is required</div>}
        </div>

        <div>
          <label className="block text-sm font-medium">Email / Contact</label>
          <input {...register('contact', { required: true, pattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$|^\+?[0-9\-\s]{6,}$/ })} className="w-full mt-1 p-2 border rounded" defaultValue={user?.email || ''} />
          {errors.contact && <div className="text-red-600 text-sm">Valid email or contact required</div>}
        </div>

        <div>
          <label className="block text-sm font-medium">Type of Crime</label>
          <select {...register('type', { required: true })} className="w-full mt-1 p-2 border rounded">
            <option value="">Select type</option>
            {crimeTypes.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.type && <div className="text-red-600 text-sm">Please select a type</div>}
        </div>

        <div>
          <label className="block text-sm font-medium">Date of Incident</label>
          <input type="date" {...register('date', { required: true })} className="w-full mt-1 p-2 border rounded" />
          {errors.date && <div className="text-red-600 text-sm">Please provide the date</div>}
        </div>

        <div>
          <label className="block text-sm font-medium">Description</label>
          <textarea {...register('description', { required: true, minLength: 10 })} className="w-full mt-1 p-2 border rounded h-32" />
          {errors.description && <div className="text-red-600 text-sm">Please enter a detailed description (min 10 chars)</div>}
        </div>

        <div>
          <label className="block text-sm font-medium">Upload Evidence (images, PDFs, logs)</label>
          <input type="file" multiple onChange={onFileChange} className="w-full mt-1" />
          <div className="text-xs text-slate-500 mt-1">You can upload multiple files. Max 10 MB per file recommended.</div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={loading} className="bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2">
            {loading ? (
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path></svg>
            ) : null}
            <span>{loading ? 'Submitting...' : 'Submit Complaint'}</span>
          </button>
          <button type="button" onClick={() => window.location.reload()} className="px-3 py-2 border rounded">Reset</button>
        </div>
      </form>
    </div>
  )
}
