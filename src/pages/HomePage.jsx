import React, {useEffect, useState} from 'react'
import { getProblems } from '../localDb'
import ProblemCard from '../components/ProblemCard'
import { useNavigate } from 'react-router-dom'

export default function HomePage(){
  const [problems, setProblems] = useState([])
  const [category, setCategory] = useState('All')
  const [urgency, setUrgency] = useState('All')
  const nav = useNavigate()

  useEffect(()=>{
    const data = getProblems()
    setProblems(data)
  },[])

  const filtered = problems.filter(p=> (category==='All' || p.category===category) && (urgency==='All' || p.urgency===urgency))

  const hasFilters = category !== 'All' || urgency !== 'All'

  return (
    <div className="container">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
        <h2>Problems</h2>
        <div style={{display:'flex',gap:8}}>
          <button className="btn" onClick={()=>nav('/post-problem')}>Add Problem</button>
        </div>
      </div>

      <div className="card">
        <div style={{marginBottom:12}}>
          <label style={{display:'block',marginBottom:6,fontSize:'14px',fontWeight:'600'}}>Filter by Category</label>
          <select value={category} onChange={e=>setCategory(e.target.value)}>
            <option>All</option>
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
        </div>
        <div style={{marginBottom:12}}>
          <label style={{display:'block',marginBottom:6,fontSize:'14px',fontWeight:'600'}}>Filter by Urgency</label>
          <select value={urgency} onChange={e=>setUrgency(e.target.value)}>
            <option>All</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
        {hasFilters && (
          <div style={{padding:'8px',background:'rgba(108,99,255,0.08)',borderRadius:'8px',marginBottom:12}}>
            <div style={{fontSize:'13px',color:'var(--muted)'}}>
              Active filters: 
              {category !== 'All' && <span style={{marginLeft:'6px',fontWeight:'600'}}>{category}</span>}
              {urgency !== 'All' && <span style={{marginLeft:'6px',fontWeight:'600'}}>{urgency}</span>}
            </div>
            <button className="btn ghost" onClick={()=>{setCategory('All');setUrgency('All')}} style={{marginTop:'8px',fontSize:'12px',padding:'4px 8px'}}>Clear filters</button>
          </div>
        )}
        <div style={{fontSize:'13px',color:'var(--muted)'}}>
          Showing {filtered.length} of {problems.length} problems
        </div>
      </div>

      <div className="list">
        {filtered.length === 0 ? (
          <div className="card" style={{gridColumn:'1/-1',textAlign:'center',color:'var(--muted)'}}>
            No problems found. Try adjusting your filters.
          </div>
        ) : (
          filtered.map(p=> <ProblemCard key={p.id} problem={p} />)
        )}
      </div>
    </div>
  )
}
