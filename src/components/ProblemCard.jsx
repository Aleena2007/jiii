import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProblemCard({problem}){
  const nav = useNavigate()
  const preview = problem.description?.slice(0,120) + (problem.description?.length>120? '...':'')
  return (
    <div className="card" onClick={()=>nav(`/problem/${problem.id}`)} style={{cursor:'pointer'}}>
      <h3>{problem.title}</h3>
      <div className="meta">{problem.category} • {problem.urgency}</div>
      <p style={{marginTop:8}}>{preview}</p>
    </div>
  )
}
