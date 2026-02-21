import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { addProblem } from '../localDb'
import { useAuth } from '../contexts/LocalAuthProvider'

export default function PostProblem(){
  const nav = useNavigate()
  const { user } = useAuth()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Other')
  const [urgency, setUrgency] = useState('Low')
  const [location, setLocation] = useState('')
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e){
    e.preventDefault()
    setLoading(true)
    try{
      const mediaUrls = []
      for(const f of files){
        // Convert file to data URL for storage
        const reader = new FileReader()
        await new Promise((resolve) => {
          reader.onload = (event) => {
            mediaUrls.push(event.target.result)
            resolve()
          }
          reader.readAsDataURL(f)
        })
      }

      addProblem({
        title,
        description,
        mediaUrls,
        location,
        category,
        urgency,
        createdBy: user?.uid || 'anonymous'
      })
      nav('/home')
    }catch(err){
      console.error(err)
      alert('Error posting problem')
    }finally{setLoading(false)}
  }

  return (
    <div className="container" style={{maxWidth:760}}>
      <div className="card">
        <h2>Post a Problem</h2>
        <form className="form" onSubmit={handleSubmit}>
          <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
          <textarea className="textarea" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} required />
          <input className="input" placeholder="Location" value={location} onChange={e=>setLocation(e.target.value)} />
          <select value={category} onChange={e=>setCategory(e.target.value)}>
            <option>Infrastructure</option>
            <option>Environment</option>
            <option>Education</option>
            <option>Healthcare</option>
            <option>Safety</option>
            <option>Technology</option>
            <option>Urban Development</option>
            <option>Agriculture</option>
            <option>Water</option>
            <option>Energy</option>
            <option>Other</option>
          </select>
          <select value={urgency} onChange={e=>setUrgency(e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <input type="file" multiple onChange={e=>setFiles([...e.target.files])} />
          <div style={{display:'flex',gap:8}}>
            <button className="btn" type="submit" disabled={loading}>{loading? 'Posting...' : 'Submit'}</button>
            <button type="button" className="btn ghost" onClick={()=>nav('/home')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
