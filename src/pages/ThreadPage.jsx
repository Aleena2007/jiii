import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import { getCommentsByProblem, addComment } from '../localDb'
import { useAuth } from '../contexts/LocalAuthProvider'

export default function ThreadPage(){
  const {id} = useParams()
  const { user } = useAuth()
  const [comments, setComments] = useState([])
  const [text, setText] = useState('')

  useEffect(()=>{
    const data = getCommentsByProblem(id)
    setComments(data)
  },[id])

  async function post(){
    if(!user) return alert('Login to comment')
    addComment(id, user.uid, text)
    setComments(getCommentsByProblem(id))
    setText('')
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Discussion</h2>
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          {comments.map(c=> (
            <div key={c.id} className="card">
              <div className="meta">{user?.uid === c.userId ? 'You' : c.userId.slice(0,8)} • {new Date(c.timestamp).toLocaleString()}</div>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
        <div style={{marginTop:12}}>
          <textarea className="textarea" value={text} onChange={e=>setText(e.target.value)} placeholder="Write message..." />
          <button className="btn" onClick={post}>Post</button>
        </div>
      </div>
    </div>
  )
}
