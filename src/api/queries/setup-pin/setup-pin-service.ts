import { LENDER_API } from '@/api/BaseApiUrl'
import { api } from '@/config/axios'

export const setupPinServices = {
  async createPin(payload: any): Promise<any> {
    const { data: document } = await api.post(
      `${LENDER_API}/pin/new`,
      payload
    )
    return document.data ?? {}
  },
  async updatePin(payload: any): Promise<any> {
    const { data: document } = await api.post(
      `${LENDER_API}/pin/update`,
      payload
    )
    return document.data ?? {}
  }

}