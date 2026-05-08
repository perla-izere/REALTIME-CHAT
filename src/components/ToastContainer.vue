<template>
  <Teleport to="body">
    <div class="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <TransitionGroup name="toast">
        <div
          v-for="toast in toastStore.toasts"
          :key="toast.id"
          @click="toastStore.remove(toast.id)"
          :class="[
            'pointer-events-auto cursor-pointer flex items-start gap-3 px-4 py-3 rounded-xl shadow-xl border backdrop-blur-sm transition-all',
            toast.type === 'message'
              ? 'bg-gray-900/95 border-emerald-500/30 text-white'
              : toast.type === 'error'
              ? 'bg-red-900/95 border-red-500/30 text-white'
              : 'bg-gray-900/95 border-gray-700/50 text-white'
          ]"
        >
          <div :class="['shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm', toast.type === 'message' ? 'bg-emerald-500/20' : 'bg-gray-700']">
            {{ toast.type === 'message' ? '💬' : toast.type === 'error' ? '❌' : 'ℹ️' }}
          </div>
          <div class="flex-1 min-w-0">
            <p v-if="toast.type === 'message'" class="text-xs text-emerald-400 font-medium mb-0.5">New message</p>
            <p class="text-sm text-gray-100 leading-snug break-words">{{ toast.message }}</p>
          </div>
          <button class="shrink-0 text-gray-500 hover:text-gray-300 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup>
import { useToastStore } from '../stores/ui.js'
const toastStore = useToastStore()
</script>

<style scoped>
.toast-enter-active { animation: toastIn 0.3s ease-out; }
.toast-leave-active { animation: toastOut 0.25s ease-in; }
@keyframes toastIn { from { opacity: 0; transform: translateX(110%); } to { opacity: 1; transform: translateX(0); } }
@keyframes toastOut { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(110%); } }
</style>
