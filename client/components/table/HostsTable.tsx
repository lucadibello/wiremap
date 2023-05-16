import { createColumnHelper, DeepKeys } from '@tanstack/react-table'
import { DataTable } from "./DataTable"
import { Host } from "@/service/host/service"

export type HostTableAvailableColumns = Array<keyof Host>
interface IHostsTableProps {
  hosts: Host[]
  columns: HostTableAvailableColumns
}

const columnHelper = createColumnHelper<Host>();

export const defaultColumns: DeepKeys<Host>[] = [
  "id",
  "ip",
  "mac",
  "packetsSent",
]

const generateColumns = (columns: DeepKeys<Host>[]) => {
  return columns.map(column => {
    if (column === "packetsSent") {
      return columnHelper.accessor(column, {
        cell: (row) => row.getValue(),
        header: "Packets Sent"
      })
    }

    return columnHelper.accessor(column, {
      cell: (row) => row.getValue(),
    })
  })
}

const HostsTable = ({ hosts, columns }: IHostsTableProps) => {
  return (
    <DataTable
      data={hosts}
      columns={generateColumns(columns)}
    />
  )
}

export default HostsTable