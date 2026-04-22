// src/api/localResponses.js

const STORAGE_KEY = 'clinical_users_v1'

function loadUsersMap() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return {}
  try {
    return JSON.parse(raw)
  } catch {
    return {}
  }
}


function saveUsersMap(map) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
}


export function saveResponseLocally(payload) {
  // payload: { attendeeId, attendeeName, specialty, country, sessionId, questionId, optionId, timeTakenMs }
  const map = loadUsersMap()

  const {
    attendeeId,
    attendeeName,
    specialty,
    country,
    sessionId,
    questionId,
    optionId,
    timeTakenMs,
  } = payload

  if (!map[attendeeId]) {
    map[attendeeId] = {
      attendeeId,
      attendeeName,
      specialty,
      country,
      responses: [],
    }
  }

  map[attendeeId].responses.push({
    sessionId,
    questionId,
    optionId,
    timeTakenMs,
    createdAt: Date.now(),
  })

  saveUsersMap(map)
}


export function getAllUsersWithResponses() {
  const map = loadUsersMap()
  return Object.values(map)
}


export function getResponsesByAttendee(attendeeId) {
  const map = loadUsersMap()
  const user = map[attendeeId]
  if (!user) return []
  return user.responses || []
}

export function getQuestionDistribution(questionId) {
  const map = loadUsersMap()
  const allUsers = Object.values(map)

  const allResponses = allUsers.flatMap((user) => user.responses || [])

  const questionResponses = allResponses.filter(
    (r) => r.questionId === questionId
  )

  const total = questionResponses.length
  if (total === 0) {
    return {
      total: 0,
      distribution: {},
    }
  }

  const counts = {}
  questionResponses.forEach((r) => {
    counts[r.optionId] = (counts[r.optionId] || 0) + 1
  })

  const distribution = {}
  Object.keys(counts).forEach((optionId) => {
    distribution[optionId] = counts[optionId] / total
  })

  return {
    total,
    distribution,
  }
}