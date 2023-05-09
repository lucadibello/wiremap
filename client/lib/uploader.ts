export function uploadFile(
  url: string,
  accessToken: string,
  file: File,
  onProgress?: (_ev: ProgressEvent<EventTarget>) => void
): Promise<XMLHttpRequest> {
  return new Promise<EventTarget | null>((resolve, reject) => {
    // Create form for multipart
    const fileForm = new FormData()
    fileForm.append('file', file)

    // Create request
    const xhr = new XMLHttpRequest()

    // Set CORS
    xhr.open('POST', url)

    // Set headers
    xhr.setRequestHeader('Authorization', `Bearer ${accessToken}`)

    // After upload
    xhr.onload = e => resolve(e.currentTarget)

    // On error
    xhr.onerror = reject

    // On progress if upload
    if (xhr.upload && onProgress) xhr.upload.onprogress = onProgress

    // Send request
    xhr.send(fileForm)
  }) as Promise<XMLHttpRequest>
}
