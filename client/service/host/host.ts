export type Host = {
  id: number
  ip: string
  isIpv4: boolean
  mac: string
  packetsSent: number
}

export type ApiResponse<T> = {
  success: boolean
  data: T
  errors: string[]
}

export type FileUploadApiResponse = ApiResponse<{
  file_id: string
}>
