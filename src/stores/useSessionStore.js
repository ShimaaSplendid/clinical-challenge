// src/stores/useSessionStore.js
import { defineStore } from 'pinia'
import { getSessionQuestions } from '../api/mockSession'
import { saveResponseLocally, getQuestionDistribution } from '../api/localResponses'
import { useAttendeeStore } from './useAttendeeStore'

export const useSessionStore = defineStore('session', {
  state: () => ({
    currentSessionId: null,
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    isLoading: false,
    questionStartTime: null,

    hasAnsweredCurrent: false,
    currentDistribution: null,
    currentSelectedOptionId: null,
    currentIsCorrect: null,
  }),
  getters: {
    currentQuestion(state) {
      return state.questions[state.currentQuestionIndex] || null
    },
  },
  actions: {
    async loadSession(sessionId) {
      if (this.currentSessionId === sessionId && this.questions.length > 0) {
        return
      }
      this.isLoading = true
      this.currentSessionId = Number(sessionId)
      this.currentQuestionIndex = 0
      this.answers = []
      this.hasAnsweredCurrent = false
      this.currentDistribution = null
      this.currentSelectedOptionId = null
      this.currentIsCorrect = null

      try {
        const data = await getSessionQuestions(this.currentSessionId)
        this.questions = data
        this.startQuestionTimer()
      } finally {
        this.isLoading = false
      }
    },
    startQuestionTimer() {
      this.questionStartTime = Date.now()
    },
    stopQuestionTimer() {
      if (!this.questionStartTime) return 0
      const diff = Date.now() - this.questionStartTime
      this.questionStartTime = null
      return diff
    },
   submitAnswer(optionId) {
  const question = this.currentQuestion
  if (!question) return

  const timeTaken = this.stopQuestionTimer()

//   const correctOption = question.options.find((o) => o.isCorrect)
  // const isCorrect = !!(correctOption && correctOption.id === optionId)

  this.answers.push({
    questionId: question.id,
    optionId,
    // isCorrect,
    timeTaken,
  })

  this.currentSelectedOptionId = optionId
//   this.currentIsCorrect = isCorrect
  this.hasAnsweredCurrent = true

  const attendeeStore = useAttendeeStore()
  const attendeeId = attendeeStore.id || `temp_${Date.now()}`

  // 1) save locally with attendee info + answer details
  saveResponseLocally({
    attendeeId,
    attendeeName: attendeeStore.name,
    specialty: attendeeStore.specialty,
    country: attendeeStore.country,
    sessionId: this.currentSessionId,
    questionId: question.id,
    optionId,
    timeTakenMs: timeTaken,
  })

  // 2) update distribution for current question
  const stats = getQuestionDistribution(question.id)
  this.currentDistribution = stats.distribution
},
    goToNextQuestion() {
      if (this.currentQuestionIndex < this.questions.length - 1) {
        this.currentQuestionIndex += 1
        this.hasAnsweredCurrent = false
        this.currentDistribution = null
        this.currentSelectedOptionId = null
        // this.currentIsCorrect = null
        this.startQuestionTimer()
      }
    },
  },
})