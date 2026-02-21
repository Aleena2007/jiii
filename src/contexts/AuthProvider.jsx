import React, { createContext, useContext, useEffect, useState } from 'react'
import { auth, db } from '../firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'

const AuthContext = createContext()
export function useAuth(){ return useContext(AuthContext) }

export default function AuthProvider({children}){
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, async (u)=>{
      if(u){
        try{
          const ref = doc(db,'users',u.uid)
          const snap = await getDoc(ref)
          if(!snap.exists()){
            await setDoc(ref, { id: u.uid, name: u.displayName || '', email: u.email })
          }
        }catch(e){
          console.error('Error ensuring user doc', e)
        }
        setUser(u)
      } else {
        setUser(null)
      }
      setLoading(false)
    })
    return ()=>unsub()
  },[])

  return (
    <AuthContext.Provider value={{user, loading}}>
      {children}
    </AuthContext.Provider>
  )
}
