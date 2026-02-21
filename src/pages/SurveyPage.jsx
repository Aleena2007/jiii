import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import { getSurveyByProblem, addSurvey, voteSurvey } from '../localDb'
import { useAuth } from '../contexts/LocalAuthProvider'

export default function SurveyPage(){
  const {id} = useParams()
  const { user } = useAuth()
  const [survey, setSurvey] = useState(null)
  const [question, setQuestion] = useState('')
  const [optionsText, setOptionsText] = useState('')

  useEffect(()=>{
    const s = getSurveyByProblem(id)
    setSurvey(s || null)
  },[id])

  function create(){
    const options = optionsText.split('\n').filter(o => o.trim())
    if(!question || options.length === 0) return alert('Add question and options')
    addSurvey(id, question, options)
    const s = getSurveyByProblem(id)
    setSurvey(s)
    setQuestion('')
    setOptionsText('')
  }

  function vote(optionIndex){
    if(!user) return alert('Login to vote')
    voteSurvey(survey.id, optionIndex)
    const s = getSurveyByProblem(id)
    setSurvey(s)
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Survey</h2>
        {!survey && (
          <div>
            <p>Create a survey for this problem (one option per line)</p>
            <input className="input" placeholder="Question" value={question} onChange={e=>setQuestion(e.target.value)} />
            <textarea className="textarea" placeholder="Option per line" value={optionsText} onChange={e=>setOptionsText(e.target.value)} />
            <button className="btn" onClick={create}>Create Survey</button>
          </div>
        )}
        {survey && (
          <div>
            <h3>{survey.question}</h3>
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              {survey.options.map((o,i)=>{
                const total = survey.options.reduce((s,x)=>s+(x.votes||0),0)
                const pct = total? Math.round((o.votes/total)*100):0
                return (
                  <div key={i} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <div>{o.text}</div>
                    <div style={{display:'flex',gap:8,alignItems:'center'}}>
                      <div className="meta">{pct}%</div>
                      <button className="btn" onClick={()=>vote(i)}>Vote</button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
