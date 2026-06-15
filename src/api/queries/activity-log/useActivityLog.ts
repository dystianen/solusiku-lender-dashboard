import { useMutation } from '@tanstack/vue-query'
import { activityLogServices } from './activity-log-service'

const useActivityLog = {
  getActivityLog() {
    return useMutation({
      mutationFn: activityLogServices.activityLog
    })
  }
}

export default useActivityLog
