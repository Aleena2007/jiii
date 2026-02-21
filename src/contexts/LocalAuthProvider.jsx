import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()
export function useAuth() { return useContext(AuthContext) }

// Store auth accounts in localStorage as JSON (using different key than localDb users collection)
function loadUsers() {
  const stored = localStorage.getItem('app_accounts')
  return stored ? JSON.parse(stored) : {}
}

function saveUsers(users) {
  localStorage.setItem('app_accounts', JSON.stringify(users))
}

export default function LocalAuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('app_currentUser')
    if (stored) {
      setUser(JSON.parse(stored))
    }
    setLoading(false)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

// Auth functions
export async function signUp(email, password, name) {
  const users = loadUsers()
  if (users[email]) throw new Error('User already exists')
  users[email] = { id: Date.now().toString(), email, password, name }
  saveUsers(users)
  return { uid: users[email].id, email, displayName: name }
}

export async function logIn(email, password) {
  const users = loadUsers()
  const user = users[email]
  if (!user || user.password !== password) throw new Error('Invalid credentials')
  return { uid: user.id, email, displayName: user.name }
}

export async function logOut() {
  localStorage.removeItem('app_currentUser')
}

export function currentUser() {
  const stored = localStorage.getItem('app_currentUser')
  return stored ? JSON.parse(stored) : null
}
