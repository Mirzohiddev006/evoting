import type { LoginPayload, RegisterPayload, AuthResponse } from '@/types'
import { MOCK_USERS } from '@/lib/mockData'

// Simulated delay
const delay = (ms: number) => new Promise(r => setTimeout(r, ms))

export const authApi = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    await delay(800)
    const user = MOCK_USERS.find(u => u.email === payload.email)
    if (!user || payload.password.length < 6) {
      throw new Error('Invalid email or password')
    }
    const token = btoa(JSON.stringify({ userId: user.id, exp: Date.now() + 86400000 }))
    return { user, token }
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    await delay(1000)
    if (MOCK_USERS.some(u => u.email === payload.email)) {
      throw new Error('Email already registered')
    }
    const newUser = {
      id: `u${Date.now()}`,
      name: payload.name,
      email: payload.email,
      role: 'user' as const,
      createdAt: new Date().toISOString(),
      votedPolls: [],
    }
    MOCK_USERS.push(newUser)
    const token = btoa(JSON.stringify({ userId: newUser.id, exp: Date.now() + 86400000 }))
    return { user: newUser, token }
  },

  async getMe(token: string) {
    await delay(300)
    const decoded = JSON.parse(atob(token))
    const user = MOCK_USERS.find(u => u.id === decoded.userId)
    if (!user) throw new Error('User not found')
    return user
  },
}
