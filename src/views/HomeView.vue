<!-- src/modules/attendee/views/HomeView.vue -->
<script setup>
import { useRouter } from 'vue-router'
import sessionQr from '@/assets/register_qr.png'

const router = useRouter()

const goToSession = () => {
  router.push({ name: 'register', params: { id: 1 } })
}
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center bg-light">
    <div class="container px-3">
      <div class="row justify-content-center">
        <div class="col-12 col-sm-10 col-md-8 col-lg-6">
          <div class="card shadow-lg border-0 rounded-4">
            <div class="card-body p-4 p-md-5 text-center">
              <!-- Title -->
              <h1 class="h3 fw-bold mb-2">
                Clinical Case Challenge
              </h1>
              <p class="text-muted mb-3">
                Join an interactive clinical case and see how other doctors think in real time.
              </p>

              <!-- Divider -->
              <div
                class="mx-auto mb-4"
                style="
                  width: 70px;
                  height: 3px;
                  border-radius: 999px;
                  background: linear-gradient(90deg, #0d6efd, #20c997);
                "
              ></div>

              <!-- QR section -->
              <section class="mb-3">
                <p class="text-uppercase small fw-semibold text-secondary mb-2">
                  Scan to join
                </p>

                <div class="d-inline-block p-2 rounded-4 border bg-light mb-2">
                  <img
                    :src="sessionQr"
                    alt="QR code for Session 1"
                    class="img-fluid"
                    style="max-width: 170px;"
                  />
                </div>

                <p class="small text-muted mb-0">
                  Open your camera and scan the QR code<br />
                  or use the button below.
                </p>
              </section>

              <!-- OR separator -->
              <div class="d-flex align-items-center justify-content-center my-3">
                <span class="flex-grow-1 border-top" />
                <span class="mx-2 text-uppercase small text-muted">or</span>
                <span class="flex-grow-1 border-top" />
              </div>

              <!-- Button -->
              <button
                type="button"
                class="btn btn-primary btn-lg w-100 text-uppercase fw-semibold"
                @click="goToSession"
              >
                Join Session 1
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
</style>