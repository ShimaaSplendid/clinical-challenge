import { defineStore } from 'pinia'

const ATTENDEE_KEY = 'quiz-attendee'

function generateId() {
  return `att_${Date.now()}_${Math.random().toString(16).slice(2)}`
}

export const useAttendeeStore = defineStore('attendee', {
  state: () => ({
    id: null,
    name: '',
    specialty: '',
    country: '',
  }),
  actions: {
    loadFromLocalStorage() {
      const raw = localStorage.getItem(ATTENDEE_KEY)
      if (!raw) return
      const data = JSON.parse(raw)
      this.id = data.id
      this.name = data.name
      this.specialty = data.specialty
      this.country = data.country
    },
    saveToLocalStorage() {
      localStorage.setItem(
        ATTENDEE_KEY,
        JSON.stringify({
          id: this.id,
          name: this.name,
          specialty: this.specialty,
          country: this.country,
        }),
      )
    },

    registerOnce({ name, specialty, country }) {
      if (this.id) {
        return
      }

      this.id = generateId()
      this.name = name
      this.specialty = specialty
      this.country = country
      this.saveToLocalStorage()
    },
  },
})