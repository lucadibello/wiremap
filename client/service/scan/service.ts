import { Host } from '../host/service'

export type Scan = {
  id: number
  filename: string
  fileSize: number
  totalHosts: number
  totalPackets: number
  hosts: Host[]

  // timestamps
  createdAt: Date
  updatedAt: Date
  deletedAt: Date
}

export type ApiResponse<T> = {
  success: boolean
  data: T
  errors: string[]
}

export type FileUploadApiResponse = ApiResponse<{
  file_id: string
}>
