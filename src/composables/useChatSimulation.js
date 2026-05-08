import { onUnmounted } from 'vue'
import { useChatStore } from '../stores/chat.js'
import { useToastStore } from '../stores/ui.js'
import { RANDOM_MESSAGES, TYPING_DELAY, MESSAGE_INTERVAL, STATUS_INTERVAL } from '../data/messages.js'

export function useChatSimulation() {
  const chatStore = useChatStore()
  const toastStore = useToastStore()
  const intervals = []
  const timeouts = []

  // Notification sound (using Web Audio API to avoid file deps)
  function playNotificationSound() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 880
      osc.type = 'sine'
      gain.gain.setValueAtTime(0.1, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.3)
    } catch (e) {}
  }

  function scheduleMessage(user) {
    const delay = MESSAGE_INTERVAL()
    const t = setTimeout(() => {
      const content = RANDOM_MESSAGES[Math.floor(Math.random() * RANDOM_MESSAGES.length)]
      
      // Show typing indicator first
      chatStore.setTyping(user.id, true)
      
      const typingDelay = TYPING_DELAY()
      const t2 = setTimeout(() => {
        chatStore.setTyping(user.id, false)
        const msg = chatStore.receiveMessage(user.id, content)
        
        if (chatStore.activeChat !== user.id) {
          playNotificationSound()
          toastStore.add(`${user.name}: ${content.slice(0, 40)}${content.length > 40 ? '...' : ''}`, 'message')
          
          // Browser notification
          if (Notification.permission === 'granted') {
            new Notification(`${user.name} - Kigali ChatHub`, {
              body: content,
              icon: user.avatar
            })
          }
        }
        
        // Schedule next message
        scheduleMessage(user)
      }, typingDelay)
      
      timeouts.push(t2)
    }, delay)
    
    timeouts.push(t)
  }

  function startSimulation() {
    // Initialize chat data
    chatStore.addInitialMessages()
    
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }

    // Start message simulation for each user with staggered start
    chatStore.users.forEach((user, i) => {
      const t = setTimeout(() => scheduleMessage(user), i * 2000 + Math.random() * 3000)
      timeouts.push(t)
    })

    // Status toggle simulation
    const statusInterval = setInterval(() => {
      const randomUser = chatStore.users[Math.floor(Math.random() * chatStore.users.length)]
      const newStatus = randomUser.status === 'online' ? 'offline' : 'online'
      chatStore.updateUserStatus(randomUser.id, newStatus)
    }, STATUS_INTERVAL())
    intervals.push(statusInterval)
  }

  function stopSimulation() {
    intervals.forEach(id => clearInterval(id))
    timeouts.forEach(id => clearTimeout(id))
  }

  onUnmounted(() => stopSimulation())

  return { startSimulation, stopSimulation }
}
