import { LENDER_API } from '@/api/BaseApiUrl'
import { api } from '@/config/axios'
import type { TResFundingHistory, TResFundingHistorySummary } from '@/types/funding'
import type { TReqFilter } from '@/types/general'

const fundingServices = {
  async fundingHistory(params?: TReqFilter) {
    const { data: funding } = await api.get<TResFundingHistory>(`${LENDER_API}/funding`, {
      params
    })
    return {
      data: funding.data,
      totalCount: Number(funding.totalCount)
    }
  },
  async summaryFundingHistory() {
    const { data: funding } = await api.get<TResFundingHistorySummary>(
      `${LENDER_API}/funding/summary`
    )
    return funding.data
  }
}

export default fundingServices
