import type { ChatRoom, ChatUser, VoiceMessage } from '@/types/voice-chat'

/**
 * Modo demo: una sesión local, sin backend, para recorrer la app por dentro
 * (portafolio y grabación de video). Todos los datos de este archivo son
 * inventados y se presentan como tales en la interfaz.
 */
const DEMO_FLAG_KEY = 'lingoquesto_demo'

export const DEMO_USER_ID = 'demo-teacher'

export const DEMO_PROFILE = {
  id: DEMO_USER_ID,
  email: 'demo@lingoquesto.app',
  full_name: 'Profesora Demo',
  avatar_url: null,
  role: 'teacher' as const,
  created_at: '2025-08-01T00:00:00.000Z',
  updated_at: '2025-08-01T00:00:00.000Z',
}

export function isDemoMode(): boolean {
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(DEMO_FLAG_KEY) === '1'
  } catch {
    return false
  }
}

export function setDemoMode(on: boolean) {
  try {
    if (on) localStorage.setItem(DEMO_FLAG_KEY, '1')
    else localStorage.removeItem(DEMO_FLAG_KEY)
  } catch {
    // Sin almacenamiento (modo privado estricto): el demo dura lo que dure la pestaña.
  }
}

const now = Date.now()
const minutesAgo = (m: number) => now - m * 60_000

export const DEMO_ROOMS: ChatRoom[] = [
  {
    id: 'demo-room-b1',
    name: 'Conversación B1 · Viajes',
    created_at: new Date(minutesAgo(90)).toISOString(),
    updated_at: new Date(minutesAgo(5)).toISOString(),
    max_participants: 10,
    is_active: true,
  },
  {
    id: 'demo-room-a2',
    name: 'Pronunciación A2 · Sonidos /th/',
    created_at: new Date(minutesAgo(240)).toISOString(),
    updated_at: new Date(minutesAgo(30)).toISOString(),
    max_participants: 8,
    is_active: true,
  },
]

const ana: ChatUser = { id: 'demo-ana', name: 'Ana (ejemplo)', role: 'student' }
const tomas: ChatUser = { id: 'demo-tomas', name: 'Tomás (ejemplo)', role: 'student' }
const teacher: ChatUser = { id: DEMO_USER_ID, name: DEMO_PROFILE.full_name, role: 'teacher' }

export const DEMO_PARTICIPANTS: ChatUser[] = [teacher, ana, tomas]

export function demoMessages(): VoiceMessage[] {
  return [
    {
      id: 'demo-msg-1',
      user: teacher,
      text: 'Tell me about your last trip. Where did you go?',
      audioUrl: null,
      reactions: [],
      timestamp: minutesAgo(12),
    },
    {
      id: 'demo-msg-2',
      user: ana,
      text: 'Last summer I went to Lisbon with my family. We walked a lot!',
      audioUrl: null,
      reactions: [
        {
          emoji: 'celebrate',
          userId: DEMO_USER_ID,
          username: teacher.name,
          timestamp: minutesAgo(10),
        },
      ],
      timestamp: minutesAgo(11),
    },
    {
      id: 'demo-msg-3',
      user: tomas,
      text: 'I have never been to Portugal. Was the food good?',
      audioUrl: null,
      reactions: [],
      timestamp: minutesAgo(8),
    },
  ]
}
