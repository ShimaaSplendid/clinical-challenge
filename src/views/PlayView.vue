<script setup>
import { onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSessionStore } from '../stores/useSessionStore'
import { useAttendeeStore } from '../stores/useAttendeeStore'

const route = useRoute()
const router = useRouter()
const sessionStore = useSessionStore()
const attendeeStore = useAttendeeStore()

const sessionId = computed(() => route.params.id)

//reset session state and load questions when component mounts
onMounted(() => {
  // 1) retrieve attendee info from localStorage (to know the current user)
  attendeeStore.loadFromLocalStorage()

  // 2) retrieve session state from localStorage (in case user refreshed the page or came back to it after leaving)
  sessionStore.loadFromLocalStorage()

  // select the current session in the store 
  sessionStore.currentSessionId = Number(sessionId.value)

  // 3) if the current user has already completed this session, redirect to results page
  if (sessionStore.isCurrentUserCompleted) {
    router.push({ name: 'result', params: { id: sessionId.value } })
    return
  }

  // 4)if there are no questions loaded for the current session, load them from the "API" (or localStorage if already loaded before)
  sessionStore.loadSession(sessionId.value)
})

const currentQuestion = computed(() => sessionStore.currentQuestion)

// display percentage of doctors who chose each option after answering
const getOptionPercentage = (optionId) => {
  if (!sessionStore.currentDistribution) return null
  const fraction = sessionStore.currentDistribution[optionId]
  if (fraction == null) return 0
  return Math.round(fraction * 100)
}

const onSelectOption = (optionId) => {
  if (sessionStore.hasAnsweredCurrent) return
  sessionStore.submitAnswer(optionId)
}

const onNext = () => {
  if (sessionStore.currentQuestionIndex >= sessionStore.questions.length - 1) {
    //last question, mark session as completed for current user
    sessionStore.markCurrentUserCompleted()
    router.push({ name: 'result', params: { id: sessionId.value } })
  } else {
    sessionStore.goToNextQuestion()
  }
}
</script>
<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center bg-light">
    <div class="container px-3">
      <div class="row justify-content-center">
        <div class="col-12 col-lg-8">
          <div class="card shadow-lg border-0 rounded-4">
            <div class="card-body p-4 p-md-5">
              <!-- Loading state -->
              <div v-if="sessionStore.isLoading" class="text-center text-muted">
                Loading case...
              </div>

              <!-- No questions -->
              <div v-else-if="!currentQuestion" class="text-center text-muted">
                <p class="mb-0">No questions available.</p>
              </div>

              <!-- Main content -->
              <div v-else class="d-flex flex-column gap-4">
                <!-- Header -->
                <header>
                  <p class="text-uppercase small text-secondary mb-1">
                    Session {{ sessionId }}
                  </p>
                  <h2 class="h5 fw-bold mb-0">
                    Case {{ sessionStore.currentQuestionIndex + 1 }}
                    <span class="text-muted fw-normal">
                      of {{ sessionStore.questions.length }}
                    </span>
                  </h2>
                </header>

                <!-- Scenario -->
                <section class="border rounded-3 bg-light p-3">
                  <h3 class="text-uppercase small text-secondary mb-2">
                    Clinical Scenario
                  </h3>
                  <p class="mb-0">
                    {{ currentQuestion.scenarioText }}
                  </p>
                </section>

                <!-- Question & options -->
                <section class="border rounded-3 bg-light p-3">
                  <h3 class="text-uppercase small text-secondary mb-2">
                    Question
                  </h3>
                  <p class="mb-3 fw-semibold">
                    {{ currentQuestion.questionText }}
                  </p>

                  <ul class="list-unstyled d-flex flex-column gap-3 mb-0">
                    <li
                      v-for="option in currentQuestion.options"
                      :key="option.id"
                    >
                      <button
                        type="button"
                        class="w-100 btn text-start d-flex align-items-start gap-2 border rounded-3 bg-white"
                        :class="{
                          'btn-outline-secondary': !sessionStore.hasAnsweredCurrent,
                          'btn-light': sessionStore.hasAnsweredCurrent,
                        }"
                        :disabled="sessionStore.hasAnsweredCurrent"
                        @click="onSelectOption(option.id)"
                      >
                        <span class="fw-bold text-primary">
                          {{ option.id.toUpperCase() }}.
                        </span>
                        <span>
                          {{ option.text }}
                        </span>
                      </button>

                      <!-- Percentage bar -->
                      <div
                        v-if="
                          sessionStore.hasAnsweredCurrent &&
                          getOptionPercentage(option.id) !== null
                        "
                        class="mt-1 position-relative rounded-pill bg-secondary bg-opacity-25"
                        style="height: 22px; overflow: hidden;"
                      >
                        <div
                          class="position-absolute top-0 bottom-0 start-0 rounded-pill"
                          :style="{
                            width: getOptionPercentage(option.id) + '%',
                            background:
                              'linear-gradient(90deg, #0d6efd, #20c997)',
                            transition: 'width 0.25s ease-out',
                          }"
                        ></div>
                        <span
                          class="position-relative d-block text-center text-white small fw-semibold"
                          style="z-index: 1;"
                        >
                          {{ getOptionPercentage(option.id) }}% of doctors chose this
                        </span>
                      </div>
                    </li>
                  </ul>
                </section>

                <!-- Next button -->
                <div
                  v-if="sessionStore.hasAnsweredCurrent"
                  class="d-flex justify-content-end"
                >
                  <button
                    type="button"
                    class="btn btn-primary text-uppercase fw-semibold px-4"
                    @click="onNext"
                  >
                    {{
                      sessionStore.currentQuestionIndex >=
                      sessionStore.questions.length - 1
                        ? 'Finish'
                        : 'Next Question'
                    }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
button.btn:hover {
  background-color: #e7f1ff !important; 
  border-color: #0d6efd !important;
  color: #0d6efd !important;
}
</style>