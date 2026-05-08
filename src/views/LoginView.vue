<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-teal-950 flex items-center justify-center p-4">
    <!-- Background decoration -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
    </div>

    <div class="w-full max-w-md slide-up">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-emerald-500 rounded-2xl mb-4 shadow-lg shadow-emerald-500/30">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
        <h1 class="text-3xl font-bold text-white font-sans">Kigali ChatHub</h1>
        <p class="text-emerald-400 text-sm mt-1">Connect with Kigali's dev community</p>
      </div>

      <!-- Card -->
      <div class="bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8 shadow-2xl">
        <h2 class="text-xl font-semibold text-white mb-6">Welcome back 👋</h2>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-400 mb-1.5">Email</label>
            <input
              v-model="email"
              type="email"
              placeholder="akima@dev.rw"
              required
              class="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-400 mb-1.5">Password</label>
            <div class="relative">
              <input
                v-model="password"
                :type="showPass ? 'text' : 'password'"
                placeholder="••••••••"
                required
                class="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
              />
              <button type="button" @click="showPass = !showPass" class="absolute right-3 top-3.5 text-gray-400 hover:text-gray-200 transition-colors">
                <svg v-if="!showPass" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Error -->
          <div v-if="authStore.error" class="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 text-red-400 text-sm">
            {{ authStore.error }}
          </div>

          <button
            type="submit"
            :disabled="authStore.isLoading"
            class="w-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-500/50 text-white font-semibold py-3 rounded-xl transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-emerald-500/20"
          >
            <span v-if="authStore.isLoading" class="flex items-center justify-center gap-2">
              <svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
              Signing in...
            </span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <!-- Preset hints -->
        <div class="mt-6 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
          <p class="text-xs text-emerald-400 font-medium mb-2">🔑 Demo credentials:</p>
          <div class="space-y-1 font-mono text-xs text-gray-400">
            <div @click="fillDemo('akima@dev.rw')" class="cursor-pointer hover:text-emerald-400 transition-colors">akima@dev.rw / pass123</div>
            <div @click="fillDemo('karim@dev.rw')" class="cursor-pointer hover:text-emerald-400 transition-colors">karim@dev.rw / pass123</div>
            <div @click="fillDemo('amara@dev.rw')" class="cursor-pointer hover:text-emerald-400 transition-colors">amara@dev.rw / pass123</div>
          </div>
        </div>

        <p class="text-center text-gray-500 text-sm mt-6">
          New developer?
          <RouterLink to="/register" class="text-emerald-400 hover:text-emerald-300 font-medium ml-1 transition-colors">Create account</RouterLink>
        </p>
      </div>

      <p class="text-center text-gray-600 text-xs mt-6">Made with 💚 in Kigali, Rwanda 🇷🇼</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const showPass = ref(false)

function fillDemo(mail) {
  email.value = mail
  password.value = 'pass123'
}

async function handleLogin() {
  try {
    await authStore.login(email.value, password.value)
    router.push('/chat')
  } catch (e) {}
}
</script>
