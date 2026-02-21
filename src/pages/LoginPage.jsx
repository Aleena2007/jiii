import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { signUp, logIn } from '../contexts/LocalAuthProvider'
import { useAuth } from '../contexts/LocalAuthProvider'
import { addUser } from '../localDb'

export default function LoginPage(){
  const nav = useNavigate()
  const { setUser } = useAuth()
  const [isSignup, setIsSignup] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState(null)

  async function handleSubmit(e){
    e.preventDefault()
    setError(null)
    try{
      let user
      if(isSignup){
        user = await signUp(email, password, name)
        addUser(user.uid, name, email)
      } else {
        user = await logIn(email, password)
      }
      localStorage.setItem('app_currentUser', JSON.stringify(user))
      setUser(user)
      nav('/home')
    }catch(err){
      setError(err.message)
    }
  }

  return (
    <div className="container" style={{maxWidth:520}}>
      <div className="card">
        <h2>{isSignup? 'Sign Up' : 'Login'}</h2>
        <form className="form" onSubmit={handleSubmit}>
          {isSignup && <input className="input" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />}
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          {error && <div style={{color:'var(--danger)'}}>{error}</div>}
          <div style={{display:'flex',gap:8}}>
            <button className="btn" type="submit">{isSignup? 'Create account' : 'Login'}</button>
            <button type="button" className="btn ghost" onClick={()=>setIsSignup(!isSignup)}>{isSignup? 'Have an account? Login' : 'Create an account'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
