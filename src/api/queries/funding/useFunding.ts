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
  }
}

export default useFunding
