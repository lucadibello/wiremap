const convertFileSize = (bytes: number): string => {
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
  if (bytes == 0) return '0 Byte'
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${Math.round(bytes / Math.pow(1024, i))} ${sizes[i]}`
}

const compactFilename = (filename: string): string => {
  const MAX_LENGTH = 20
  if (filename.length <= MAX_LENGTH) return filename
  const extension = filename.split('.').pop()
  const name = filename.split('.').slice(0, -1).join('.')
  return `${name.substring(0, MAX_LENGTH)}...${extension}`
}

export { convertFileSize, compactFilename }
