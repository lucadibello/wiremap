import { Host } from '../host/service'
import { ApiResponse } from '../service'

export type Scan = {
  id: number
  filename: string
  fileSize: number
  totalHosts: number
  totalPackets: number

  // timestamps
  createdAt: Date
  updatedAt: Date
  deletedAt: Date
}

export type ScanWithHosts = Scan & {
  hosts: Host[]
}

export type FileUploadApiResponse = ApiResponse<{
  file_id: string
}>
