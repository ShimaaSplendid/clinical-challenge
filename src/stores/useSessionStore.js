// src/stores/useSessionStore.js
import { defineStore } from 'pinia'
import { getSessionQuestions } from '../api/mockSession'
import { saveResponseLocally, getQuestionDistribution } from '../api/localResponses'
import { useAttendeeStore } from './useAttendeeStore'

const STORAGE_KEY = 'quiz-session'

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

    
    completedByUser: {},
  }),
  getters: {
    currentQuestion(state) {
      return state.questions[state.currentQuestionIndex] || null
    },

    //current user completed the current session or not
    isCurrentUserCompleted(state) {
      const attendeeStore = useAttendeeStore()
      const attendeeId = attendeeStore.id
      if (!attendeeId || !state.currentSessionId) return false
      const userMap = state.completedByUser[attendeeId]
      return !!(userMap && userMap[state.currentSessionId])
    },
  },
  actions: {
    loadFromLocalStorage() {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const data = JSON.parse(raw)
      this.currentSessionId = data.currentSessionId ?? null
      this.questions = data.questions ?? []
      this.currentQuestionIndex = data.currentQuestionIndex ?? 0
      this.answers = data.answers ?? []
      this.hasAnsweredCurrent = data.hasAnsweredCurrent ?? false
      this.currentDistribution = data.currentDistribution ?? null
      this.currentSelectedOptionId = data.currentSelectedOptionId ?? null
      this.completedByUser = data.completedByUser ?? {}
    },

    saveToLocalStorage() {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentSessionId: this.currentSessionId,
          questions: this.questions,
          currentQuestionIndex: this.currentQuestionIndex,
          answers: this.answers,
          hasAnsweredCurrent: this.hasAnsweredCurrent,
          currentDistribution: this.currentDistribution,
          currentSelectedOptionId: this.currentSelectedOptionId,
          completedByUser: this.completedByUser,
        }),
      )
    },

    async loadSession(sessionId) {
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
        this.saveToLocalStorage()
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

      if (this.hasAnsweredCurrent) return

      this.answers.push({
        questionId: question.id,
        optionId,
        timeTaken,
      })

      this.currentSelectedOptionId = optionId
      this.hasAnsweredCurrent = true

      const attendeeStore = useAttendeeStore()
      // register user as temp if not registered
      const attendeeId = attendeeStore.id || `temp_${Date.now()}`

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

      const stats = getQuestionDistribution(question.id)
      this.currentDistribution = stats.distribution

      this.saveToLocalStorage()
    },

    goToNextQuestion() {
      if (this.currentQuestionIndex < this.questions.length - 1) {
        this.currentQuestionIndex += 1
        this.hasAnsweredCurrent = false
        this.currentDistribution = null
        this.currentSelectedOptionId = null
        this.startQuestionTimer()
        this.saveToLocalStorage()
      }
    },

    // mark the current session as completed for the current user
    markCurrentUserCompleted() {
      const attendeeStore = useAttendeeStore()
      const attendeeId = attendeeStore.id
      if (!attendeeId || !this.currentSessionId) return

      if (!this.completedByUser[attendeeId]) {
        this.completedByUser[attendeeId] = {}
      }
      this.completedByUser[attendeeId][this.currentSessionId] = true
      this.saveToLocalStorage()
    },
  },
})