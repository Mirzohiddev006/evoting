import { apiClient } from './client'
import type {
  Poll,
  PollWithOptions,
  VoteCreate,
  VoteOut,
  PollResults,
} from '@/types'

export const pollsApi = {
  async getPolls(): Promise<Poll[]> {
    const { data } = await apiClient.get<Poll[]>('/polls')
    return data
  },

  async getPoll(id: number): Promise<PollWithOptions> {
    const { data } = await apiClient.get<PollWithOptions>(`/polls/${id}`)
    return data
  },

  async castVote(pollId: number, payload: VoteCreate): Promise<VoteOut> {
    const { data } = await apiClient.post<VoteOut>(`/polls/${pollId}/vote`, payload)
    return data
  },

  async getResults(pollId: number): Promise<PollResults> {
    const { data } = await apiClient.get<PollResults>(`/polls/${pollId}/results`)
    return data
  },
}
