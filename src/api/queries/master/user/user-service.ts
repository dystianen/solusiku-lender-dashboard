import { LENDER_API } from '@/api/BaseApiUrl'
import { api } from '@/config/axios'
import type { TResUserType } from '@/types/user'

export const userServices = {
  async userType() {
    const { data: userType } = await api.get<TResUserType>(`${LENDER_API}/data/userType`)
    return userType?.data ?? []
  },
  async profile() {
    try {
      const { data: profile } = await api.get(`${LENDER_API}/profile`)
      return profile?.data ?? {}
    } catch (error) {
      console.error('Fetch profile failed:', error)
      throw error
    }
  }
}
