import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import { getClaimsByProblem, addClaim, updateClaim } from '../localDb'
import { useAuth } from '../contexts/LocalAuthProvider'

export default function ClaimsPage(){
  const {id} = useParams()
  const { user } = useAuth()
  const [claims, setClaims] = useState([])

  useEffect(()=>{
    const data = getClaimsByProblem(id)
    setClaims(data)
  },[id])

  const userHasClaimed = claims.some(c => c.userId === user?.uid)

  async function handleClaim(){
    if(!user) return alert('Login to claim')
    if(userHasClaimed) return alert('You have already claimed this problem')
    addClaim(id, user.uid, 'Researching')
    setClaims(getClaimsByProblem(id))
  }

  function updateStatus(claimId, status){
    updateClaim(claimId, status)
    setClaims(getClaimsByProblem(id))
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Claims</h2>
        <p>{claims.length} users claimed</p>
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          {claims.map(c=> (
            <div key={c.id} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div>
                <div><strong>{user?.uid === c.userId ? 'You' : c.userId.slice(0,8)}</strong></div>
                <div className="meta" style={{fontSize:'12px'}}>{c.status}</div>
              </div>
              <div style={{display:'flex',gap:6}}>
                <button className="btn" onClick={()=>updateStatus(c.id,'Researching')}>Researching</button>
                <button className="btn" onClick={()=>updateStatus(c.id,'Building')}>Building</button>
                <button className="btn ghost" onClick={()=>updateStatus(c.id,'Completed')}>Completed</button>
              </div>
            </div>
          ))}
        </div>
        <div style={{marginTop:12}}>
          {userHasClaimed ? (
            <div style={{color:'var(--muted)',fontSize:'14px'}}>✓ You have already claimed this problem</div>
          ) : (
            <button className="btn" onClick={handleClaim}>Claim this problem</button>
          )}
        </div>
      </div>
    </div>
  )
}
