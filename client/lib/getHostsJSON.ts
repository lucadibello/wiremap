// lib/getHostsJSON.ts

import { getHosts } from '@/service/host/host-service'
import { Host } from '@/service/host/service'

export const getHostsJSON = async (): Promise<string> => {
  const hosts: Host[] = await getHosts()
  const hostsJSON: string = JSON.stringify(hosts)
  return hostsJSON
}
