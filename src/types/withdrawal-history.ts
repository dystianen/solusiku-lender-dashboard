import type { GeneralResponse } from './general'

export interface TWithdrawalHistory {
  id: string
  idSeq: number
  idUid: string
  createdOn: Date
  modifiedOn: Date
  statusId: string
  status: string
  amount: number
  pgVendorId: string
  vendorName: string
  bankId: string
  bankName: string
  bankAccountNumber: string
  withdrawalOn: Date
  internalId: string
  externalId: string
  userId: string
}

export type TResWithdrawalHistory = GeneralResponse<TWithdrawalHistory[]>

export interface TWithdrawalDetail {
  id: string
  createdOn: string
  modifiedOn: string
  idSeq: number
  name: string
  transactionDate: string
  typeId: string
  accountId: string
  loanId: string
  loanIdSeq: number
  paymentId: string
  cashflowId: string
  amount: number
  transactionAccountName: string
  withdrawalId: string
  statusId: string
  status: string
}
export type TResWithdrawalDetail = GeneralResponse<TWithdrawalDetail[]>
