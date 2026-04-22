// src/stores/useAttendeeStore.js
import { defineStore } from 'pinia'

const ATTENDEE_KEY = 'clinical_attendee_v1'

function loadAttendeeFromStorage() {
  const raw = localStorage.getItem(ATTENDEE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export const useAttendeeStore = defineStore('attendee', {
  state: () => ({
    id: null,
    name: '',
    specialty: '',
    country: '',
  }),
  actions: {
    initFromStorage() {
      const saved = loadAttendeeFromStorage()
      if (saved) {
        this.id = saved.id
        this.name = saved.name
        this.specialty = saved.specialty
        this.country = saved.country
      }
    },
    register(payload) {
      this.id = this.id ?? `attendee_${Date.now()}`
      this.name = payload.name
      this.specialty = payload.specialty
      this.country = payload.country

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
  },
})