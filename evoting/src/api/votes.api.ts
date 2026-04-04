import type { CastVotePayload, PollResults, Vote } from '@/types'
import { MOCK_POLLS, MOCK_VOTES } from '@/lib/mockData'

const delay = (ms: number) => new Promise(r => setTimeout(r, ms))

export const votesApi = {
  async castVote(payload: CastVotePayload, userId: string): Promise<Vote> {
    await delay(700)
    const hasVoted = MOCK_VOTES.some(v => v.pollId === payload.pollId && v.userId === userId)
    if (hasVoted) throw new Error('You have already voted in this poll')

    const poll = MOCK_POLLS.find(p => p.id === payload.pollId)
    if (!poll) throw new Error('Poll not found')
    if (poll.status !== 'active') throw new Error('This poll is not active')

    const option = poll.options.find(o => o.id === payload.optionId)
    if (!option) throw new Error('Option not found')

    option.voteCount++
    poll.totalVotes++

    const vote: Vote = {
      id: `v${Date.now()}`,
      userId,
      pollId: payload.pollId,
      optionId: payload.optionId,
      createdAt: new Date().toISOString(),
    }
    MOCK_VOTES.push(vote)
    return vote
  },

  async getPollResults(pollId: string, userId?: string): Promise<PollResults> {
    await delay(500)
    const poll = MOCK_POLLS.find(p => p.id === pollId)
    if (!poll) throw new Error('Poll not found')

    const userVote = userId
      ? MOCK_VOTES.find(v => v.pollId === pollId && v.userId === userId)
      : undefined

    const results = poll.options.map(opt => ({
      optionId: opt.id,
      optionText: opt.text,
      voteCount: opt.voteCount,
      percentage: poll.totalVotes > 0 ? Math.round((opt.voteCount / poll.totalVotes) * 100) : 0,
    }))

    return {
      pollId,
      pollTitle: poll.title,
      totalVotes: poll.totalVotes,
      results,
      hasVoted: !!userVote,
      userVote: userVote?.optionId,
    }
  },

  async getUserVotes(userId: string): Promise<Vote[]> {
    await delay(400)
    return MOCK_VOTES.filter(v => v.userId === userId)
  },
}
