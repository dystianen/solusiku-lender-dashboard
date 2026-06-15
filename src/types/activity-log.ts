import type { GeneralResponse } from './general'

export interface TActivityLog {
  id: string
  idSeq: number
  createdBy: string
  createdOn: string | Date
  modifiedBy: string
  modifiedOn: string | Date
  ipAddress: string
  name: string
  userId: string
  sessionId: string
  message: string
}

export type TResActivityLog = GeneralResponse<TActivityLog[]>
