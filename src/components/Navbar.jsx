import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Navbar(){
  const nav = useNavigate()
  return (
    <nav className="nav container">
      <div className="brand" onClick={()=>nav('/home')} style={{cursor:'pointer'}}>
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#6C63FF"/></svg>
        <h1>Think Tank</h1>
      </div>
      <div className="actions">
        <button className="btn ghost" onClick={()=>nav('/post-problem')}>Add Problem</button>
        <button className="btn" onClick={()=>nav('/profile')}>Profile</button>
      </div>
    </nav>
  )
}
