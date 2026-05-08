<template>
  <div class="flex flex-col h-full bg-gray-50 dark:bg-gray-950">
    <!-- Header -->
    <div class="flex items-center gap-3 px-4 py-3.5 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shrink-0 shadow-sm">
      <button v-if="showBack" @click="$emit('back')" class="mr-1 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
      </button>
      <div class="relative">
        <img :src="user.avatar" :alt="user.name" class="w-10 h-10 rounded-full object-cover ring-1 ring-gray-200 dark:ring-gray-700"/>
        <div :class="['absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-gray-900', user.status === 'online' ? 'bg-emerald-400' : 'bg-gray-400']"></div>
      </div>
      <div class="flex-1 min-w-0">
        <p class="font-semibold text-gray-900 dark:text-white text-sm">{{ user.name }}</p>
        <p class="text-xs" :class="user.status === 'online' ? 'text-emerald-500' : 'text-gray-400'">
          <span v-if="chatStore.isTyping(user.id)" class="text-emerald-500">typing...</span>
          <span v-else-if="user.status === 'online'">● Online · {{ user.role }}</span>
          <span v-else>Last seen {{ formatLastSeen(user.lastSeen) }}</span>
        </p>
      </div>
      <div class="flex items-center gap-1">
        <button class="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
          </svg>
        </button>
        <button class="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.069A1 1 0 0121 8.845v6.31a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Messages area -->
    <div ref="messagesEl" class="flex-1 overflow-y-auto px-4 py-4 space-y-1"
      style="background-image: radial-gradient(circle at 1px 1px, rgba(16,185,129,0.03) 1px, transparent 0); background-size: 24px 24px;">
      
      <!-- Date separators + messages -->
      <template v-for="(group, date) in groupedMessages" :key="date">
        <div class="flex items-center gap-3 my-4">
          <div class="flex-1 h-px bg-gray-200 dark:bg-gray-800"></div>
          <span class="text-xs text-gray-400 bg-gray-50 dark:bg-gray-950 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-800">{{ date }}</span>
          <div class="flex-1 h-px bg-gray-200 dark:bg-gray-800"></div>
        </div>
        
        <div v-for="msg in group" :key="msg.id" :class="['flex bubble-in', msg.from === authStore.currentUser?.id ? 'justify-end' : 'justify-start']">
          <div class="flex items-end gap-2 max-w-[75%]">
            <!-- Avatar for incoming -->
            <img v-if="msg.from !== authStore.currentUser?.id"
              :src="user.avatar" :alt="user.name"
              class="w-6 h-6 rounded-full object-cover shrink-0 mb-1 ring-1 ring-gray-200 dark:ring-gray-700" />
            
            <div :class="[
              'px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm',
              msg.from === authStore.currentUser?.id
                ? 'bg-emerald-500 text-white rounded-br-md'
                : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-md border border-gray-100 dark:border-gray-700'
            ]">
              <p class="break-words">{{ msg.content }}</p>
              <div :class="['flex items-center gap-1 mt-1', msg.from === authStore.currentUser?.id ? 'justify-end' : 'justify-start']">
                <span :class="['text-xs', msg.from === authStore.currentUser?.id ? 'text-emerald-100/80' : 'text-gray-400']">
                  {{ format(new Date(msg.timestamp), 'HH:mm') }}
                </span>
                <!-- Read receipts for outgoing -->
                <span v-if="msg.from === authStore.currentUser?.id" class="text-xs text-emerald-100/80">
                  {{ msg.read ? '✓✓' : '✓' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- Typing indicator -->
      <div v-if="chatStore.isTyping(user.id)" class="flex items-center gap-2 bubble-in">
        <img :src="user.avatar" class="w-6 h-6 rounded-full object-cover" />
        <div class="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-4 py-3 rounded-2xl rounded-bl-md shadow-sm flex items-center gap-1">
          <div class="typing-dot w-2 h-2 bg-gray-400 rounded-full"></div>
          <div class="typing-dot w-2 h-2 bg-gray-400 rounded-full"></div>
          <div class="typing-dot w-2 h-2 bg-gray-400 rounded-full"></div>
        </div>
      </div>

      <div ref="bottomEl"></div>
    </div>

    <!-- Input area -->
    <div class="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 px-4 py-3 shrink-0">
      <!-- Emoji picker -->
      <div v-if="showEmoji" class="mb-2 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-lg">
        <emoji-picker @emoji-click="onEmojiClick" class="w-full"></emoji-picker>
      </div>
      
      <div class="flex items-end gap-2">
        <button @click="showEmoji = !showEmoji"
          :class="['w-9 h-9 rounded-xl flex items-center justify-center transition-colors shrink-0', showEmoji ? 'bg-emerald-500 text-white' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800']">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
        </button>
        
        <div class="flex-1 bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-2.5 flex items-center">
          <textarea
            ref="inputEl"
            v-model="message"
            @keydown.enter.exact.prevent="handleSend"
            @keydown.enter.shift.exact="message += '\n'"
            placeholder="Type a message..."
            rows="1"
            class="flex-1 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 text-sm resize-none outline-none max-h-24 leading-relaxed"
            style="overflow-y: auto;"
          ></textarea>
        </div>
        
        <button @click="handleSend" :disabled="!message.trim()"
          :class="['w-9 h-9 rounded-xl flex items-center justify-center transition-all shrink-0', message.trim() ? 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/20 scale-100' : 'bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed']">
          <svg class="w-4 h-4 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
          </svg>
        </button>
      </div>
      <p class="text-xs text-gray-400 mt-1.5 text-center">Press Enter to send · Shift+Enter for new line</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import { useChatStore } from '../stores/chat.js'
import { useAuthStore } from '../stores/auth.js'
import { format, isToday, isYesterday } from 'date-fns'
import 'emoji-picker-element'

const props = defineProps({
  user: { type: Object, required: true },
  showBack: { type: Boolean, default: false }
})
const emit = defineEmits(['back'])

const chatStore = useChatStore()
const authStore = useAuthStore()
const message = ref('')
const showEmoji = ref(false)
const messagesEl = ref(null)
const bottomEl = ref(null)
const inputEl = ref(null)

const messages = computed(() => chatStore.getMessages(props.user.id))

const groupedMessages = computed(() => {
  const groups = {}
  messages.value.forEach(msg => {
    const d = new Date(msg.timestamp)
    let label = format(d, 'dd MMM yyyy')
    if (isToday(d)) label = 'Today'
    else if (isYesterday(d)) label = 'Yesterday'
    if (!groups[label]) groups[label] = []
    groups[label].push(msg)
  })
  return groups
})

function scrollToBottom(smooth = true) {
  nextTick(() => {
    bottomEl.value?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' })
  })
}

watch(messages, () => scrollToBottom(), { deep: true })
watch(() => chatStore.isTyping(props.user.id), () => scrollToBottom())

onMounted(() => {
  scrollToBottom(false)
  inputEl.value?.focus()
})

function handleSend() {
  const content = message.value.trim()
  if (!content) return
  chatStore.sendMessage(props.user.id, content, authStore.currentUser.id)
  message.value = ''
  showEmoji.value = false
  scrollToBottom()
}

function onEmojiClick(e) {
  message.value += e.detail.unicode
  inputEl.value?.focus()
}

function formatLastSeen(date) {
  if (!date) return 'a while ago'
  return format(new Date(date), 'HH:mm')
}
</script>
