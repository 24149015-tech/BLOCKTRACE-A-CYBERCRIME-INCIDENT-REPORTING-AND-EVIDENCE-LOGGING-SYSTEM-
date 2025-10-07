import axios from 'axios'

const client = axios.create({
  baseURL: '', // set when integrating with backend
  headers: {
    'Accept': 'application/json'
  }
})

export async function submitComplaint(data, files){
  // data: object fields, files: FileList or array of File
  const form = new FormData()
  Object.entries(data).forEach(([k,v]) => form.append(k, v))
  if(files && files.length){
    Array.from(files).forEach((f, idx) => form.append('files', f))
  }

  // Include Authorization header if token exists
  const token = localStorage.getItem('bt_token')
  const headers = token ? { Authorization: `Bearer ${token}` } : {}

  // For now, mock behavior: return a resolved promise simulating server response
  // but also show how to call real endpoint
  try{
    // Uncomment to call real endpoint (ensure baseURL configured)
    // const res = await client.post('/api/complaints', form, { headers: { ...headers, 'Content-Type': 'multipart/form-data' } })
    // return res.data

    // Mock response
    await new Promise(r => setTimeout(r, 1200))
    return {
      success: true,
      complaintId: 'BT-' + Math.floor(100000 + Math.random()*900000),
      data: { ...data }
    }
  }catch(err){
    throw err
  }
}

export async function fetchComplaints(){
  // Mock fetch for previously submitted complaints
  await new Promise(r => setTimeout(r, 600))
  return [
    { id: 'BT-100001', title: 'Phishing email', date: '2025-09-20', status: 'Pending', short: 'Received phishing link' },
    { id: 'BT-100002', title: 'Unauthorized access', date: '2025-08-05', status: 'Verified', short: 'Account accessed without consent' }
  ]
}
