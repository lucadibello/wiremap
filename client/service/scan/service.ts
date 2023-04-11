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
