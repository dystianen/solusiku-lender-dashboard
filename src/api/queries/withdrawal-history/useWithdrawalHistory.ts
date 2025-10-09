import { useMutation } from '@tanstack/vue-query'
import { withdrawalHistoryServices } from './withdrawal-history-service'

const useWithdrawalHistory = {
  getWithdrawalHistory() {
    return useMutation({
      mutationFn: withdrawalHistoryServices.withdrawalHistory
    })
  },
  getWithdrawalHTransactions() {
    return useMutation({
      mutationFn: withdrawalHistoryServices.withdrawalTransactions
    })
  }
}

export default useWithdrawalHistory
