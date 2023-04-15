export interface NodeData {
  label: string
  model: string
  mac: string
}

export interface NodeProps {
  id: string
  type?: string
  data: NodeData
  model?: string
  position: { x: number; y: number }
  style?: React.CSSProperties
}
