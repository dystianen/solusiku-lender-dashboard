import { LENDER_API } from '@/api/BaseApiUrl'
import { api } from '@/config/axios'
import type { TReqFilter } from '@/types/general'
import type { TResActivityLog } from '@/types/activity-log'

export const activityLogServices = {
  async activityLog(params?: TReqFilter) {
    const { data: activityLog } = await api.get<TResActivityLog>(`${LENDER_API}/activity/log`, {
      params
    })
    return {
      data: activityLog.data,
      totalCount: Number(activityLog.totalCount)
    }
  }
}
