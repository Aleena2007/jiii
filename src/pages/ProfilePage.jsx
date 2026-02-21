import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/LocalAuthProvider'
import { logOut } from '../contexts/LocalAuthProvider'

export default function ProfilePage(){
  const { user, setUser } = useAuth()
  const nav = useNavigate()

  async function handleSignOut(){
    await logOut()
    setUser(null)
    nav('/login')
  }

  return (
    <div className="container" style={{maxWidth:520}}>
      <div className="card">
        <h2>Profile</h2>
        <div className="meta">{user?.displayName || 'No name'}</div>
        <div style={{marginTop:8}}>{user?.email}</div>
        <div style={{marginTop:12,display:'flex',gap:8}}>
          <button className="btn" onClick={handleSignOut}>Sign out</button>
        </div>
      </div>
    </div>
  )
}
