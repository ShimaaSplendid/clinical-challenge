<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSessionStore } from '../stores/useSessionStore'
import { useAttendeeStore } from '../stores/useAttendeeStore'

const route = useRoute()
const router = useRouter()
const sessionStore = useSessionStore()
const attendeeStore = useAttendeeStore()

const sessionId = computed(() => route.params.id)

onMounted(() => {
  if (!sessionStore.questions.length) {
    sessionStore.loadSession(sessionId.value)
  }
})

const totalQuestions = computed(() => sessionStore.questions.length)
const answeredQuestions = computed(() => sessionStore.answers.length)

const correctAnswersCount = computed(() =>
  sessionStore.answers.filter((a) => a.isCorrect).length
)

const onPlayAgain = () => {
  router.push({ name: 'play', params: { id: sessionId.value } })
}

const onBackHome = () => {
  router.push({ name: 'home' })
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center bg-light">
    <div class="container px-3">
      <div class="row justify-content-center">
        <div class="col-12 col-md-10 col-lg-8">
          <div class="card shadow-lg border-0 rounded-4">
            <div class="card-body p-4 p-md-5 d-flex flex-column gap-4">
              <!-- Header -->
              <header>
                <p class="text-uppercase small text-secondary mb-1">
                  Session {{ sessionId }}
                </p>
                <h2 class="h4 fw-bold mb-1">
                  Thank you for participating
                </h2>
                <p class="text-muted small mb-0">
                  Your responses help us understand real-world clinical decision-making.
                </p>
              </header>

              <!-- Participant info -->
              <section class="border rounded-3 bg-light p-3">
                <h3 class="text-uppercase small text-secondary mb-2">
                  Participant
                </h3>
                <p class="mb-0 fw-semibold">
                  {{ attendeeStore.name || 'Anonymous participant' }}
                </p>
                <p class="mb-0 mt-1 small text-muted">
                  {{ attendeeStore.specialty || 'Specialty not set' }}
                  ·
                  {{ attendeeStore.country || 'Country not set' }}
                </p>
              </section>

              <!-- Summary -->
              <section class="border rounded-3 bg-light p-3">
                <h3 class="text-uppercase small text-secondary mb-3">
                  Session summary
                </h3>

                <div class="row g-3 mb-2">
                  <div class="col-12 col-sm-6">
                    <div class="border rounded-3 bg-white p-3 h-100">
                      <p class="text-uppercase small text-muted mb-1">
                        Questions in this session
                      </p>
                      <p class="fs-4 fw-bold mb-0">
                        {{ totalQuestions }}
                      </p>
                    </div>
                  </div>

                  <div class="col-12 col-sm-6">
                    <div class="border rounded-3 bg-white p-3 h-100">
                      <p class="text-uppercase small text-muted mb-1">
                        Questions you answered
                      </p>
                      <p class="fs-4 fw-bold mb-0">
                        {{ answeredQuestions }}
                        <span
                          v-if="totalQuestions"
                          class="small fw-medium text-secondary ms-1"
                        >
                          / {{ totalQuestions }}
                        </span>
                      </p>
                    </div>
                  </div>

                  <!--
                  <div class="col-12 col-sm-6">
                    <div class="border rounded-3 bg-white p-3 h-100">
                      <p class="text-uppercase small text-muted mb-1">
                        Guideline-aligned answers
                      </p>
                      <p class="fs-4 fw-bold mb-0">
                        {{ correctAnswersCount }}
                        <span
                          v-if="answeredQuestions"
                          class="small fw-medium text-secondary ms-1"
                        >
                          / {{ answeredQuestions }}
                        </span>
                      </p>
                    </div>
                  </div>
                  -->
                </div>

                <p class="small text-muted mb-0">
                  Aggregated responses from all participants are stored locally on this
                  device, and may be used to show how doctors answered each case.
                </p>
              </section>

              <!-- Actions -->
              <section
                class="d-flex flex-wrap gap-2 justify-content-end pt-2"
              >
                <button
                  type="button"
                  class="btn btn-primary text-uppercase fw-semibold px-4"
                  @click="onPlayAgain"
                >
                  Play this session again
                </button>
                <button
                  type="button"
                  class="btn btn-outline-secondary text-uppercase fw-semibold px-4"
                  @click="onBackHome"
                >
                  Back to home
                </button>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
</style>