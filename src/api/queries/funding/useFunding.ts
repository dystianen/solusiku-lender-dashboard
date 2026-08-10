import { useMutation, useQuery } from '@tanstack/vue-query'
import fundingServices from './funding-services'

const useFunding = {
  getFundingHistory() {
    return useMutation({
      mutationFn: fundingServices.fundingHistory
    })
  },
  getSummaryFundingHistory() {
    return useQuery({
      queryKey: ['SUMMARY_FUNDING_HISTORY'],
      queryFn: fundingServices.summaryFundingHistory
    })
  },
  getRestructuringLoans() {
    return useMutation({
      mutationFn: fundingServices.restructuringLoans
    })
  },
  postExport() {
    return useMutation({
      mutationFn: fundingServices.export
    })
  }
}

export default useFunding
