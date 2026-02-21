import React, {useEffect, useState} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProblem } from '../localDb'
import MediaGallery from '../components/MediaGallery'

export default function ProblemDetail(){
  const {id} = useParams()
  const nav = useNavigate()
  const [problem,setProblem] = useState(null)

  useEffect(()=>{
    const p = getProblem(id)
    setProblem(p)
  },[id])

  if(!problem) return <div className="container"><div className="card">Loading...</div></div>

  return (
    <div className="container">
      <div className="card">
        <h2>{problem.title}</h2>
        <div className="meta">{problem.category} • {problem.urgency} • {problem.location}</div>
        <p style={{marginTop:12}}>{problem.description}</p>
        <MediaGallery urls={problem.mediaUrls || []} />
        <div style={{display:'flex',gap:8,marginTop:12}}>
          <button className="btn" onClick={()=>nav(`/claims/${id}`)}>Claimed By</button>
          <button className="btn ghost" onClick={()=>nav(`/thread/${id}`)}>Discussion Thread</button>
          <button className="btn" onClick={()=>nav(`/survey/${id}`)}>Survey</button>
        </div>
      </div>
    </div>
  )
}
