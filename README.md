# Kigali ChatHub

A modern real-time chat simulation for Kigali's developer community built with Vue 3, Pinia, Tailwind CSS, and Vite.

## Installation

```bash
npm install
npm run dev       # Development (http://localhost:5173)
npm run build     # Production build
npm run preview   # Preview build
```

## Demo Credentials

| Email | Password |
|-------|----------|
| akima@dev.rw | pass123 |
| karim@dev.rw | pass123 |
| amara@dev.rw | pass123 |

## Features

- Fake auth with localStorage persistence + Pinia store
- 10 dummy users with online/offline status
- Auto-incoming messages (5-20s), typing indicators (2-5s)
- Unread badge counts, last message previews
- Dark/light mode toggle (Tailwind dark: classes)
- Emoji picker (emoji-picker-element)
- Read receipts, timestamps (date-fns)
- Toast + browser notifications for new messages
- Responsive: mobile sidebar toggle + desktop split view
- Navigation guards for protected routes

## Tech Stack

Vue 3 + Composition API | Pinia | Vue Router 4 | Tailwind CSS 3 | Vite | date-fns | emoji-picker-element

## Architecture

- `src/stores/` - auth, chat, ui (theme+toast) Pinia stores
- `src/composables/useChatSimulation.js` - simulation with cleanup
- `src/data/` - users.js and messages.js
- `src/views/` - Login, Register, Chat
- `src/components/` - ChatSidebar, ChatWindow, ToastContainer

## Challenges

- Interval cleanup in composables (onUnmounted tracking)
- Pinia array reactivity (replace vs mutate)
- Web Component emoji picker integration
- Mobile-first responsive layout without JS frameworks

Made with love in Kigali, Rwanda
