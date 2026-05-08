import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { DUMMY_USERS } from '../data/users.js'

export const useChatStore = defineStore('chat', () => {
  const users = ref(DUMMY_USERS.map(u => ({ ...u, lastSeen: new Date() })))
  const messages = ref({}) // { userId: [{ id, content, from, timestamp, read, type }] }
  const activeChat = ref(null)
  const typingUsers = ref(new Set())
  const unreadCounts = ref({})

  const activeUser = computed(() => users.value.find(u => u.id === activeChat.value))

  const sortedUsers = computed(() => {
    return [...users.value].sort((a, b) => {
      const lastA = getLastMessage(a.id)
      const lastB = getLastMessage(b.id)
      if (!lastA && !lastB) return 0
      if (!lastA) return 1
      if (!lastB) return -1
      return new Date(lastB.timestamp) - new Date(lastA.timestamp)
    })
  })

  function getMessages(userId) {
    return messages.value[userId] || []
  }

  function getLastMessage(userId) {
    const msgs = messages.value[userId]
    return msgs && msgs.length ? msgs[msgs.length - 1] : null
  }

  function getUnread(userId) {
    return unreadCounts.value[userId] || 0
  }

  function setActiveChat(userId) {
    activeChat.value = userId
    unreadCounts.value[userId] = 0
    // Mark messages as read
    if (messages.value[userId]) {
      messages.value[userId] = messages.value[userId].map(m => ({ ...m, read: true }))
    }
  }

  function sendMessage(userId, content, currentUserId) {
    if (!messages.value[userId]) messages.value[userId] = []
    const msg = {
      id: Date.now() + Math.random(),
      content,
      from: currentUserId,
      timestamp: new Date(),
      read: false,
      type: 'text'
    }
    messages.value[userId] = [...messages.value[userId], msg]
    return msg
  }

  function receiveMessage(userId, content) {
    if (!messages.value[userId]) messages.value[userId] = []
    const msg = {
      id: Date.now() + Math.random(),
      content,
      from: userId,
      timestamp: new Date(),
      read: activeChat.value === userId,
      type: 'text'
    }
    messages.value[userId] = [...messages.value[userId], msg]
    if (activeChat.value !== userId) {
      unreadCounts.value[userId] = (unreadCounts.value[userId] || 0) + 1
    }
    return msg
  }

  function setTyping(userId, isTyping) {
    if (isTyping) {
      typingUsers.value = new Set([...typingUsers.value, userId])
    } else {
      const next = new Set(typingUsers.value)
      next.delete(userId)
      typingUsers.value = next
    }
  }

  function isTyping(userId) {
    return typingUsers.value.has(userId)
  }

  function updateUserStatus(userId, status) {
    const idx = users.value.findIndex(u => u.id === userId)
    if (idx !== -1) {
      users.value[idx] = { ...users.value[idx], status, lastSeen: new Date() }
    }
  }

  function addInitialMessages() {
    users.value.forEach(user => {
      if (Math.random() > 0.3) {
        const msgs = [
          { id: Date.now() + Math.random(), content: `Hey! I'm ${user.name}. Let's collaborate on something cool! 🚀`, from: user.id, timestamp: new Date(Date.now() - 3600000), read: true, type: 'text' },
          { id: Date.now() + Math.random(), content: 'Working on a Vue 3 project right now', from: user.id, timestamp: new Date(Date.now() - 1800000), read: true, type: 'text' },
        ]
        messages.value[user.id] = msgs
      }
    })
  }

  return {
    users, messages, activeChat, typingUsers, unreadCounts, activeUser, sortedUsers,
    getMessages, getLastMessage, getUnread, setActiveChat, sendMessage, receiveMessage,
    setTyping, isTyping, updateUserStatus, addInitialMessages
  }
})
