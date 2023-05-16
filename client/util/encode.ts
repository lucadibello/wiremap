const base64Encode = (str: string) => {
  const base64 = Buffer.from(str).toString('base64')
  return base64
}

export default base64Encode
