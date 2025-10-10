import { useMutation, useQuery } from '@tanstack/vue-query'
import { setupPinServices } from '@/api/queries/setup-pin/setup-pin-service'

const useSetupPin = {
  postCreatePin() {
    return useMutation({
      mutationFn: setupPinServices.createPin
    })
  },
  postUpdatePin() {
    return useMutation({
      mutationFn: setupPinServices.updatePin
    })
  }
}

export default useSetupPin