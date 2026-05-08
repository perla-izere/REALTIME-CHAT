<template>
  <div class="flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
    <!-- Header -->
    <div class="flex items-center justify-between px-4 py-4 border-b border-gray-200 dark:border-gray-800 shrink-0">
      <div class="flex items-center gap-3">
        <div class="relative">
          <img :src="authStore.currentUser?.avatar" :alt="authStore.currentUser?.name"
            class="w-9 h-9 rounded-full ring-2 ring-emerald-400/50 object-cover" />
          <div class="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white dark:border-gray-900"></div>
        </div>
        <div>
          <p class="font-semibold text-sm text-gray-900 dark:text-white leading-tight">{{ authStore.currentUser?.name }}</p>
          <p class="text-xs text-emerald-500">● Online</p>
        </div>
      </div>
      <div class="flex items-center gap-1">
        <button @click="themeStore.toggle()" class="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <svg v-if="!themeStore.isDark" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
          </svg>
          <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
          </svg>
        </button>
        <button @click="handleLogout" class="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-500 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Search -->
    <div class="px-4 py-3 shrink-0">
      <div class="relative">
        <svg class="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <input v-model="search" type="text" placeholder="Search chats..."
          class="w-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all" />
      </div>
    </div>

    <!-- Online count badge -->
    <div class="px-4 pb-2 shrink-0">
      <span class="text-xs font-medium text-gray-500 dark:text-gray-400">
        {{ onlineCount }} online · {{ chatStore.users.length }} developers
      </span>
    </div>

    <!-- Chat list -->
    <div class="flex-1 overflow-y-auto">
      <div v-if="filteredUsers.length === 0" class="p-6 text-center text-gray-400 text-sm">
        No chats found
      </div>
      <div
        v-for="user in filteredUsers"
        :key="user.id"
        @click="$emit('select', user.id)"
        :class="[
          'flex items-center gap-3 px-4 py-3 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-800/60',
          chatStore.activeChat === user.id ? 'bg-emerald-50 dark:bg-emerald-500/10 border-r-2 border-emerald-500' : ''
        ]"
      >
        <!-- Avatar -->
        <div class="relative shrink-0">
          <img :src="user.avatar" :alt="user.name" class="w-11 h-11 rounded-full object-cover ring-1 ring-gray-200 dark:ring-gray-700" />
          <div :class="['absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-gray-900', user.status === 'online' ? 'bg-emerald-400' : 'bg-gray-400']"></div>
        </div>

        <!-- Info -->
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between">
            <span class="font-medium text-sm text-gray-900 dark:text-white truncate">{{ user.name }}</span>
            <span v-if="lastMsg(user.id)" class="text-xs text-gray-400 shrink-0 ml-2">
              {{ formatTime(lastMsg(user.id).timestamp) }}
            </span>
          </div>
          <div class="flex items-center justify-between mt-0.5">
            <p class="text-xs text-gray-500 dark:text-gray-400 truncate flex-1">
              <span v-if="chatStore.isTyping(user.id)" class="text-emerald-500 font-medium">typing...</span>
              <span v-else-if="lastMsg(user.id)">{{ lastMsg(user.id).content }}</span>
              <span v-else class="italic">{{ user.role }}</span>
            </p>
            <span v-if="chatStore.getUnread(user.id) > 0"
              class="ml-2 shrink-0 min-w-[1.25rem] h-5 bg-emerald-500 text-white text-xs rounded-full flex items-center justify-center font-bold px-1">
              {{ chatStore.getUnread(user.id) }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useChatStore } from '../stores/chat.js'
import { useAuthStore } from '../stores/auth.js'
import { useThemeStore } from '../stores/ui.js'
import { format, isToday, isYesterday } from 'date-fns'

const emit = defineEmits(['select'])
const chatStore = useChatStore()
const authStore = useAuthStore()
const themeStore = useThemeStore()
const router = useRouter()
const search = ref('')

const filteredUsers = computed(() => {
  const q = search.value.toLowerCase()
  return chatStore.sortedUsers.filter(u =>
    u.name.toLowerCase().includes(q) || u.role.toLowerCase().includes(q)
  )
})

const onlineCount = computed(() => chatStore.users.filter(u => u.status === 'online').length)

function lastMsg(userId) {
  return chatStore.getLastMessage(userId)
}

function formatTime(date) {
  if (!date) return ''
  const d = new Date(date)
  if (isToday(d)) return format(d, 'HH:mm')
  if (isYesterday(d)) return 'Yesterday'
  return format(d, 'dd/MM')
}

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>
