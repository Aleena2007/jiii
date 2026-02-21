// Local database using localStorage (replaces Firestore)

function loadCollection(collectionName) {
  const stored = localStorage.getItem(`app_${collectionName}`)
  return stored ? JSON.parse(stored) : []
}

function saveCollection(collectionName, data) {
  localStorage.setItem(`app_${collectionName}`, JSON.stringify(data))
}

// Problems
export function addProblem(data) {
  const problems = loadCollection('problems')
  const problem = {
    id: Date.now().toString(),
    ...data,
    createdAt: new Date().toISOString()
  }
  problems.push(problem)
  saveCollection('problems', problems)
  return problem
}

export function getProblems() {
  return loadCollection('problems').sort((a, b) => 
    new Date(b.createdAt) - new Date(a.createdAt)
  )
}

export function getProblem(id) {
  const problems = loadCollection('problems')
  return problems.find(p => p.id === id)
}

// Claims
export function addClaim(problemId, userId, status = 'Researching') {
  const claims = loadCollection('claims')
  const claim = {
    id: Date.now().toString(),
    problemId,
    userId,
    status
  }
  claims.push(claim)
  saveCollection('claims', claims)
  return claim
}

export function getClaimsByProblem(problemId) {
  return loadCollection('claims').filter(c => c.problemId === problemId)
}

export function updateClaim(claimId, status) {
  const claims = loadCollection('claims')
  const idx = claims.findIndex(c => c.id === claimId)
  if (idx >= 0) {
    claims[idx].status = status
    saveCollection('claims', claims)
  }
}

// Comments
export function addComment(problemId, userId, text) {
  const comments = loadCollection('comments')
  const comment = {
    id: Date.now().toString(),
    problemId,
    userId,
    text,
    timestamp: new Date().toISOString()
  }
  comments.push(comment)
  saveCollection('comments', comments)
  return comment
}

export function getCommentsByProblem(problemId) {
  return loadCollection('comments')
    .filter(c => c.problemId === problemId)
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
}

// Surveys
export function addSurvey(problemId, question, options) {
  const surveys = loadCollection('surveys')
  const survey = {
    id: Date.now().toString(),
    problemId,
    question,
    options: options.map(o => ({ text: o, votes: 0 }))
  }
  surveys.push(survey)
  saveCollection('surveys', surveys)
  return survey
}

export function getSurveyByProblem(problemId) {
  const surveys = loadCollection('surveys')
  return surveys.find(s => s.problemId === problemId)
}

export function voteSurvey(surveyId, optionIndex) {
  const surveys = loadCollection('surveys')
  const idx = surveys.findIndex(s => s.id === surveyId)
  if (idx >= 0) {
    surveys[idx].options[optionIndex].votes += 1
    saveCollection('surveys', surveys)
  }
}

// Users
export function addUser(id, name, email) {
  const users = loadCollection('users')
  if (!users.find(u => u.id === id)) {
    users.push({ id, name, email })
    saveCollection('users', users)
  }
}

export function getUser(id) {
  const users = loadCollection('users')
  return users.find(u => u.id === id)
}

// Export/Import for testing
export function exportToJSON() {
  return {
    problems: loadCollection('problems'),
    claims: loadCollection('claims'),
    comments: loadCollection('comments'),
    surveys: loadCollection('surveys'),
    users: loadCollection('users')
  }
}

export function importFromJSON(data) {
  if (data.problems) saveCollection('problems', data.problems)
  if (data.claims) saveCollection('claims', data.claims)
  if (data.comments) saveCollection('comments', data.comments)
  if (data.surveys) saveCollection('surveys', data.surveys)
  if (data.users) saveCollection('users', data.users)
}

export function clearAllData() {
  saveCollection('problems', [])
  saveCollection('claims', [])
  saveCollection('comments', [])
  saveCollection('surveys', [])
  saveCollection('users', [])
}
