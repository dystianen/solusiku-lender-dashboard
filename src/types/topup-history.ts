import type { GeneralResponse } from './general'

export interface TTopupHistory {
  id: string
  createdOn: Date
  modifiedOn: Date
  createdBy: string
  modifiedBy: string
  idSeq: number
  externalId: string
  amount: string
  transactionTimestamp: Date
  created: Date
  updated: Date
  escrowExternalVirtualAccountId: string
  bankCode: string
  accountNumber: string
  merchantCode: string
  paymentType: string
  customerId: string
  status: string
  notifySubmitted: boolean
  userId: string
}

export type TResTopupHistory = GeneralResponse<TTopupHistory[]>
