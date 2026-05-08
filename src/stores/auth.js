import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { PRESET_USERS } from '../data/users.js'

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref(JSON.parse(localStorage.getItem('kigali_user') || 'null'))
  const isLoading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => !!currentUser.value)

  function login(email, password) {
    isLoading.value = true
    error.value = null
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = PRESET_USERS.find(u => u.email === email && u.password === password)
        if (user) {
          const { password: _, ...safeUser } = user
          currentUser.value = safeUser
          localStorage.setItem('kigali_user', JSON.stringify(safeUser))
          isLoading.value = false
          resolve(safeUser)
        } else {
          isLoading.value = false
          error.value = 'Invalid email or password'
          reject(new Error('Invalid credentials'))
        }
      }, 800)
    })
  }

  function register(name, email, password) {
    isLoading.value = true
    error.value = null
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const exists = PRESET_USERS.find(u => u.email === email)
        if (exists) {
          isLoading.value = false
          error.value = 'Email already registered. Try logging in.'
          reject(new Error('Email exists'))
          return
        }
        const newUser = {
          id: 'u_' + Date.now(),
          name,
          email,
          avatar: `https://i.pravatar.cc/40?u=${Date.now()}`,
          role: 'New Developer'
        }
        currentUser.value = newUser
        localStorage.setItem('kigali_user', JSON.stringify(newUser))
        isLoading.value = false
        resolve(newUser)
      }, 1000)
    })
  }

  function logout() {
    currentUser.value = null
    localStorage.removeItem('kigali_user')
  }

  return { currentUser, isAuthenticated, isLoading, error, login, register, logout }
})
