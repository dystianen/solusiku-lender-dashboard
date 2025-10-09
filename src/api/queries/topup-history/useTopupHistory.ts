import { useMutation } from '@tanstack/vue-query'
import { topupHistoryServices } from './topup-history-service'

const useTopupHistory = {
  getTopupHistory() {
    return useMutation({
      mutationFn: topupHistoryServices.topupHistory
    })
  }
}

export default useTopupHistory
