import type { Poll, CreatePollPayload, UpdatePollPayload } from '@/types'
import { MOCK_POLLS } from '@/lib/mockData'

const delay = (ms: number) => new Promise(r => setTimeout(r, ms))

export const pollsApi = {
  async getPolls(filters?: { status?: string; search?: string }): Promise<Poll[]> {
    await delay(600)
    let polls = [...MOCK_POLLS]
    if (filters?.status && filters.status !== 'all') {
      polls = polls.filter(p => p.status === filters.status)
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase()
      polls = polls.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      )
    }
    return polls
  },

  async getPoll(id: string): Promise<Poll> {
    await delay(400)
    const poll = MOCK_POLLS.find(p => p.id === id)
    if (!poll) throw new Error('Poll not found')
    return poll
  },

  async createPoll(payload: CreatePollPayload): Promise<Poll> {
    await delay(800)
    const newPoll: Poll = {
      id: `p${Date.now()}`,
      title: payload.title,
      description: payload.description,
      startDate: payload.startDate,
      endDate: payload.endDate,
      status: 'draft',
      totalVotes: 0,
      createdBy: 'u1',
      createdAt: new Date().toISOString(),
      options: payload.options.map((text, i) => ({
        id: `o${Date.now()}_${i}`,
        pollId: `p${Date.now()}`,
        text,
        voteCount: 0,
      })),
    }
    MOCK_POLLS.push(newPoll)
    return newPoll
  },

  async updatePoll(id: string, payload: UpdatePollPayload): Promise<Poll> {
    await delay(600)
    const idx = MOCK_POLLS.findIndex(p => p.id === id)
    if (idx === -1) throw new Error('Poll not found')
    const existing = MOCK_POLLS[idx]
    const updated: Poll = {
      ...existing,
      ...(payload.title && { title: payload.title }),
      ...(payload.description && { description: payload.description }),
      ...(payload.startDate && { startDate: payload.startDate }),
      ...(payload.endDate && { endDate: payload.endDate }),
      ...(payload.status && { status: payload.status }),
      ...(payload.options && {
        options: payload.options.map((text, i) => ({
          id: existing.options[i]?.id ?? `o${Date.now()}_${i}`,
          pollId: id,
          text,
          voteCount: existing.options[i]?.voteCount ?? 0,
        })),
      }),
    }
    MOCK_POLLS[idx] = updated
    return updated
  },

  async deletePoll(id: string): Promise<void> {
    await delay(500)
    const idx = MOCK_POLLS.findIndex(p => p.id === id)
    if (idx !== -1) MOCK_POLLS.splice(idx, 1)
  },

  async togglePollStatus(id: string): Promise<Poll> {
    await delay(400)
    const poll = MOCK_POLLS.find(p => p.id === id)
    if (!poll) throw new Error('Poll not found')
    poll.status = poll.status === 'active' ? 'paused' : 'active'
    return poll
  },
}
