<template>
  <div class="h-screen flex bg-gray-50 dark:bg-gray-950 overflow-hidden">
    <!-- Sidebar: always visible on desktop, shown/hidden on mobile -->
    <div :class="[
      'flex flex-col border-r border-gray-200 dark:border-gray-800 transition-all duration-300',
      'w-full md:w-80 lg:w-96 shrink-0',
      isMobile && activeChatId ? 'hidden' : 'flex'
    ]">
      <ChatSidebar @select="selectChat" />
    </div>

    <!-- Main area -->
    <div :class="[
      'flex-1 flex flex-col min-w-0',
      isMobile && !activeChatId ? 'hidden md:flex' : 'flex'
    ]">
      <ChatWindow
        v-if="activeChatId && activeUser"
        :user="activeUser"
        :show-back="isMobile"
        @back="activeChatId = null"
      />
      <EmptyState v-else />
    </div>

    <ToastContainer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import ChatSidebar from '../components/ChatSidebar.vue'
import ChatWindow from '../components/ChatWindow.vue'
import EmptyState from '../components/EmptyState.vue'
import ToastContainer from '../components/ToastContainer.vue'
import { useChatStore } from '../stores/chat.js'
import { useChatSimulation } from '../composables/useChatSimulation.js'

const chatStore = useChatStore()
const { startSimulation, stopSimulation } = useChatSimulation()

const activeChatId = ref(null)
const windowWidth = ref(window.innerWidth)

const isMobile = computed(() => windowWidth.value < 768)

const activeUser = computed(() => chatStore.users.find(u => u.id === activeChatId.value))

function selectChat(userId) {
  activeChatId.value = userId
  chatStore.setActiveChat(userId)
}

function handleResize() {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
  startSimulation()
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  stopSimulation()
})
</script>
