// ─── Auth Types ───────────────────────────────────────────────
export interface User {
  id: string
  name: string
  email: string
  role: 'user' | 'admin'
  createdAt: string
  votedPolls?: string[]
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  token: string
}

// ─── Poll Types ────────────────────────────────────────────────
export type PollStatus = 'draft' | 'active' | 'ended' | 'paused'

export interface PollOption {
  id: string
  pollId: string
  text: string
  voteCount: number
}

export interface Poll {
  id: string
  title: string
  description: string
  startDate: string
  endDate: string
  status: PollStatus
  options: PollOption[]
  totalVotes: number
  createdBy: string
  createdAt: string
}

export interface CreatePollPayload {
  title: string
  description: string
  startDate: string
  endDate: string
  options: string[]
}

export interface UpdatePollPayload extends Partial<CreatePollPayload> {
  status?: PollStatus
}

// ─── Vote Types ────────────────────────────────────────────────
export interface Vote {
  id: string
  userId: string
  pollId: string
  optionId: string
  createdAt: string
}

export interface CastVotePayload {
  pollId: string
  optionId: string
}

export interface VoteResult {
  optionId: string
  optionText: string
  voteCount: number
  percentage: number
}

export interface PollResults {
  pollId: string
  pollTitle: string
  totalVotes: number
  results: VoteResult[]
  hasVoted: boolean
  userVote?: string
}

// ─── Admin Stats ───────────────────────────────────────────────
export interface AdminStats {
  totalPolls: number
  activePolls: number
  totalUsers: number
  totalVotes: number
  recentActivity: ActivityItem[]
}

export interface ActivityItem {
  id: string
  type: 'vote' | 'poll_created' | 'user_registered'
  description: string
  timestamp: string
}

// ─── API Response ──────────────────────────────────────────────
export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}
