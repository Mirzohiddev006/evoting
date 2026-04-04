import type { User, AdminStats } from '@/types'
import { MOCK_USERS, MOCK_STATS } from '@/lib/mockData'

const delay = (ms: number) => new Promise(r => setTimeout(r, ms))

export const usersApi = {
  async getUsers(): Promise<User[]> {
    await delay(600)
    return [...MOCK_USERS]
  },

  async getUser(id: string): Promise<User> {
    await delay(300)
    const user = MOCK_USERS.find(u => u.id === id)
    if (!user) throw new Error('User not found')
    return user
  },

  async updateUserRole(id: string, role: 'user' | 'admin'): Promise<User> {
    await delay(500)
    const user = MOCK_USERS.find(u => u.id === id)
    if (!user) throw new Error('User not found')
    user.role = role
    return user
  },

  async deleteUser(id: string): Promise<void> {
    await delay(500)
    const idx = MOCK_USERS.findIndex(u => u.id === id)
    if (idx !== -1) MOCK_USERS.splice(idx, 1)
  },

  async getAdminStats(): Promise<AdminStats> {
    await delay(600)
    return { ...MOCK_STATS }
  },
}
