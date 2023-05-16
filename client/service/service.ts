export type NodeResponse<T> = {
  node: T
}

export type ApiResponse<T> = {
  success: boolean
  data: T
  errors: string[]
}
