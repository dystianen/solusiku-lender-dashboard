import { LENDER_API } from '@/api/BaseApiUrl'
import { api } from '@/config/axios'
import type { TReqFilter } from '@/types/general'
import type { TResWithdrawalDetail, TResWithdrawalHistory } from '@/types/withdrawal-history'

export const withdrawalHistoryServices = {
  async withdrawalHistory(params?: TReqFilter) {
    const { data: withdrawalHistory } = await api.get<TResWithdrawalHistory>(
      `${LENDER_API}/withdrawal`,
      {
        params
      }
    )
    return {
      data: withdrawalHistory.data,
      totalCount: Number(withdrawalHistory.totalCount)
    }
  },
  async withdrawalTransactions(id: string) {
    const { data: withdrawalHistory } = await api.get<TResWithdrawalDetail>(
      `${LENDER_API}/withdrawal/${id}`
    )
    return {
      data: withdrawalHistory.data,
      totalCount: Number(withdrawalHistory.totalCount)
    }
  }
}
