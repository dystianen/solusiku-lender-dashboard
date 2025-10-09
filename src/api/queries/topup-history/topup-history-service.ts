import { LENDER_API } from '@/api/BaseApiUrl'
import { api } from '@/config/axios'
import type { TReqFilter } from '@/types/general'
import type { TResTopupHistory } from '@/types/topup-history'

export const topupHistoryServices = {
  async topupHistory(params?: TReqFilter) {
    const { data: topupHistory } = await api.get<TResTopupHistory>(`${LENDER_API}/topup`, {
      params
    })
    return {
      data: topupHistory.data,
      totalCount: Number(topupHistory.totalCount)
    }
  }
}
