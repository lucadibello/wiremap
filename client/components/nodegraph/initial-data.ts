import { Edge } from 'reactflow'
import { NodeProps } from './types'

const initialNodes: NodeProps[] = [
  {
    id: '1',
    type: 'input',
    data: {
      label: 'Router\n192.168.1.1',
      model: 'router',
      mac: 'AA:BB:CC:DD:EE:FF',
      packetsReceived: 120,
      packetsSent: 1440,
    },
    position: { x: 250, y: 5 },
  },
  {
    id: '2',
    data: {
      label: 'Device A\n192.168.1.2',
      model: 'firewall',
      mac: 'AA:BB:CC:DD:EE:FF',
      packetsReceived: 120,
      packetsSent: 1440,
    },
    position: { x: 150, y: 100 },
  },
  {
    id: '3',
    data: {
      label: 'Device B\n192.168.1.3',
      model: 'firewall',
      mac: 'AA:BB:CC:DD:EE:FF',
      packetsReceived: 120,
      packetsSent: 1440,
    },
    position: { x: 350, y: 100 },
  },
  {
    id: '4',
    data: {
      label: 'Device C\n192.168.1.4',
      model: 'router',
      mac: 'AA:BB:CC:DD:EE:FF',
      packetsReceived: 120,
      packetsSent: 1440,
    },
    position: { x: 450, y: 200 },
  },
  {
    id: '5',
    data: {
      label: 'Device D\n192.168.1.5',
      model: 'router',
      mac: 'AA:BB:CC:DD:EE:FF',
      packetsReceived: 120,
      packetsSent: 1440,
    },
    position: { x: 50, y: 200 },
  },
  {
    id: '6',
    data: {
      label: 'Device E\n192.168.1.6',
      model: 'device',
      mac: 'AA:BB:CC:DD:EE:FF',
      packetsReceived: 120,
      packetsSent: 1440,
    },
    position: { x: 250, y: 200 },
  },
  {
    id: '7',
    data: {
      label: 'Device F\n192.168.1.7',
      model: 'device',
      mac: 'AA:BB:CC:DD:EE:FF',
      packetsReceived: 120,
      packetsSent: 1440,
    },
    position: { x: -100, y: 300 },
  },
  {
    id: '8',
    data: {
      label: 'Device G\n192.168.1.8',
      model: 'firewall',
      mac: 'AA:BB:CC:DD:EE:FF',
      packetsReceived: 120,
      packetsSent: 1440,
    },
    position: { x: 100, y: 300 },
  },
  {
    id: '9',
    data: {
      label: 'Device H\n192.168.1.9',
      model: 'device',
      mac: 'AA:BB:CC:DD:EE:FF',
      packetsReceived: 120,
      packetsSent: 1440,
    },
    position: { x: 300, y: 300 },
  },
  {
    id: '10',
    data: {
      label: 'Device I\n192.168.1.10',
      model: 'device',
      mac: 'AA:BB:CC:DD:EE:FF',
      packetsReceived: 120,
      packetsSent: 1440,
    },
    position: { x: 550, y: 300 },
  },
]

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e1-3', source: '1', target: '3' },
  { id: 'e3-4', source: '3', target: '4' },
  { id: 'e2-5', source: '2', target: '5' },
  { id: 'e2-6', source: '2', target: '6' },
  { id: 'e5-7', source: '5', target: '7' },
  { id: 'e5-8', source: '5', target: '8' },
  { id: 'e6-9', source: '6', target: '9' },
  { id: 'e4-10', source: '4', target: '10' },
]

export { initialNodes, initialEdges }
