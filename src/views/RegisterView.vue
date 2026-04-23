<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAttendeeStore } from '../stores/useAttendeeStore'

const route = useRoute()
const router = useRouter()
const attendeeStore = useAttendeeStore()

const form = ref({
  name: '',
  specialty: '',
  country: '',
})

const onSubmit = () => {
  // register the attendee (only once, if not already registered)
  attendeeStore.registerOnce({
    name: form.value.name,
    specialty: form.value.specialty,
    country: form.value.country,
  })

  router.push({ name: 'play', params: { id: route.params.id } })
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center bg-light">
    <div class="container px-3">
      <div class="row justify-content-center">
        <div class="col-12 col-sm-10 col-md-7 col-lg-5">
          <div class="card shadow-lg border-0 rounded-4">
            <div class="card-body p-4 p-md-5">
              <!-- Header -->
              <p class="text-uppercase small text-secondary mb-1">
                Session {{ route.params.id }}
              </p>
              <h2 class="h5 fw-bold mb-1">
                Tell us a bit about you
              </h2>
              <p class="text-muted small mb-4">
                This helps us understand responses by specialty and country. Your name is optional.
              </p>

              <!-- Form -->
              <form @submit.prevent="onSubmit" class="d-flex flex-column gap-3">
                <!-- Name -->
                <div>
                  <label for="name" class="form-label small fw-semibold">
                    Name (optional)
                  </label>
                  <input
                    id="name"
                    v-model="form.name"
                    type="text"
                    class="form-control"
                    placeholder="Dr. Smith"
                  />
                </div>

                <!-- Specialty -->
                <div>
                  <label for="specialty" class="form-label small fw-semibold">
                    Specialty
                  </label>
                  <input
                    id="specialty"
                    v-model="form.specialty"
                    type="text"
                    class="form-control"
                    required
                    placeholder="Cardiology, Internal Medicine..."
                  />
                </div>

                <!-- Country -->
                <div>
                  <label for="country" class="form-label small fw-semibold">
                    Country
                  </label>
                  <input
                    id="country"
                    v-model="form.country"
                    type="text"
                    class="form-control"
                    required
                    placeholder="Egypt, Saudi Arabia, UAE..."
                  />
                </div>

                <button
                  type="submit"
                  class="btn btn-primary w-100 text-uppercase fw-semibold mt-2"
                >
                  Start Challenge
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
</style>