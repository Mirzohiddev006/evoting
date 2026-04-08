import { apiClient } from './client'
import type {
  LoginPayload,
  RegisterPayload,
  TokenResponse,
  User,
  RefreshPayload,
} from '@/types'

export const authApi = {
  async login(payload: LoginPayload): Promise<TokenResponse> {
    const { data } = await apiClient.post<TokenResponse>('/auth/login', payload)
    return data
  },

  async register(payload: RegisterPayload, role: string = 'user'): Promise<TokenResponse> {
    const { data } = await apiClient.post<TokenResponse>(
      `/auth/register?role=${encodeURIComponent(role)}`,
      payload,
    )
    return data
  },

  async refresh(payload: RefreshPayload): Promise<TokenResponse> {
    const { data } = await apiClient.post<TokenResponse>('/auth/refresh', payload)
    return data
  },

  async getMe(): Promise<User> {
    const { data } = await apiClient.get<User>('/users/me')
    return data
  },
}
