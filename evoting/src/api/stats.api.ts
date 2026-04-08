import { apiClient } from './client'
import type { PollStats } from '@/types'

export const statsApi = {
  async getSystemStats(): Promise<unknown> {
    const { data } = await apiClient.get('/stats')
    return data
  },

  async getPollStats(pollId: number): Promise<PollStats> {
    const { data } = await apiClient.get<PollStats>(`/stats/${pollId}`)
    return data
  },
}
