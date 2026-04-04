import type { User, Poll, Vote, AdminStats } from '@/types'

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alice Johnson', email: 'alice@example.com', role: 'admin', createdAt: '2024-01-15T10:00:00Z', votedPolls: ['p1'] },
  { id: 'u2', name: 'Bob Smith', email: 'bob@example.com', role: 'user', createdAt: '2024-02-20T14:00:00Z', votedPolls: ['p1', 'p2'] },
  { id: 'u3', name: 'Carol Davis', email: 'carol@example.com', role: 'user', createdAt: '2024-03-10T09:00:00Z', votedPolls: [] },
  { id: 'u4', name: 'David Lee', email: 'david@example.com', role: 'user', createdAt: '2024-03-15T16:00:00Z', votedPolls: ['p2'] },
  { id: 'u5', name: 'Eva Martinez', email: 'eva@example.com', role: 'user', createdAt: '2024-04-01T11:00:00Z', votedPolls: [] },
]

export const MOCK_POLLS: Poll[] = [
  {
    id: 'p1',
    title: 'Best Programming Language 2025',
    description: 'Vote for the programming language you consider the most important and productive for modern development.',
    startDate: '2025-01-01T00:00:00Z',
    endDate: '2026-12-31T23:59:59Z',
    status: 'active',
    totalVotes: 847,
    createdBy: 'u1',
    createdAt: '2024-12-20T10:00:00Z',
    options: [
      { id: 'o1', pollId: 'p1', text: 'TypeScript', voteCount: 312 },
      { id: 'o2', pollId: 'p1', text: 'Python', voteCount: 254 },
      { id: 'o3', pollId: 'p1', text: 'Rust', voteCount: 187 },
      { id: 'o4', pollId: 'p1', text: 'Go', voteCount: 94 },
    ],
  },
  {
    id: 'p2',
    title: 'Preferred Work Style',
    description: 'How do you prefer to work? Share your ideal working environment.',
    startDate: '2025-02-01T00:00:00Z',
    endDate: '2026-10-31T23:59:59Z',
    status: 'active',
    totalVotes: 523,
    createdBy: 'u1',
    createdAt: '2025-01-25T08:00:00Z',
    options: [
      { id: 'o5', pollId: 'p2', text: 'Fully Remote', voteCount: 231 },
      { id: 'o6', pollId: 'p2', text: 'Hybrid (3 days office)', voteCount: 178 },
      { id: 'o7', pollId: 'p2', text: 'Fully In-office', voteCount: 114 },
    ],
  },
  {
    id: 'p3',
    title: 'University Campus Improvements',
    description: 'What area of campus improvement should be prioritized this academic year?',
    startDate: '2026-04-01T00:00:00Z',
    endDate: '2026-06-30T23:59:59Z',
    status: 'draft',
    totalVotes: 0,
    createdBy: 'u1',
    createdAt: '2026-03-20T12:00:00Z',
    options: [
      { id: 'o8', pollId: 'p3', text: 'Library Resources', voteCount: 0 },
      { id: 'o9', pollId: 'p3', text: 'Sports Facilities', voteCount: 0 },
      { id: 'o10', pollId: 'p3', text: 'Student Cafeteria', voteCount: 0 },
      { id: 'o11', pollId: 'p3', text: 'Tech Lab Equipment', voteCount: 0 },
    ],
  },
  {
    id: 'p4',
    title: 'Frontend Framework Choice',
    description: 'Which frontend framework should the company adopt as the primary stack?',
    startDate: '2024-06-01T00:00:00Z',
    endDate: '2025-01-01T00:00:00Z',
    status: 'ended',
    totalVotes: 1204,
    createdBy: 'u1',
    createdAt: '2024-05-20T09:00:00Z',
    options: [
      { id: 'o12', pollId: 'p4', text: 'React', voteCount: 601 },
      { id: 'o13', pollId: 'p4', text: 'Vue.js', voteCount: 362 },
      { id: 'o14', pollId: 'p4', text: 'Angular', voteCount: 181 },
      { id: 'o15', pollId: 'p4', text: 'Svelte', voteCount: 60 },
    ],
  },
]

export const MOCK_VOTES: Vote[] = [
  { id: 'v1', userId: 'u1', pollId: 'p1', optionId: 'o1', createdAt: '2025-01-10T12:00:00Z' },
  { id: 'v2', userId: 'u2', pollId: 'p1', optionId: 'o2', createdAt: '2025-01-11T09:00:00Z' },
  { id: 'v3', userId: 'u2', pollId: 'p2', optionId: 'o5', createdAt: '2025-02-03T14:00:00Z' },
  { id: 'v4', userId: 'u4', pollId: 'p2', optionId: 'o6', createdAt: '2025-02-05T10:00:00Z' },
]

export const MOCK_STATS: AdminStats = {
  totalPolls: 4,
  activePolls: 2,
  totalUsers: 5,
  totalVotes: 2574,
  recentActivity: [
    { id: 'a1', type: 'vote', description: 'Bob Smith voted in "Best Programming Language 2025"', timestamp: '2026-03-28T10:30:00Z' },
    { id: 'a2', type: 'poll_created', description: 'Admin created "University Campus Improvements"', timestamp: '2026-03-20T12:00:00Z' },
    { id: 'a3', type: 'user_registered', description: 'Eva Martinez registered', timestamp: '2026-03-15T16:00:00Z' },
    { id: 'a4', type: 'vote', description: 'David Lee voted in "Preferred Work Style"', timestamp: '2026-03-10T08:00:00Z' },
    { id: 'a5', type: 'vote', description: 'Carol Davis voted in "Best Programming Language 2025"', timestamp: '2026-03-08T11:00:00Z' },
  ],
}
