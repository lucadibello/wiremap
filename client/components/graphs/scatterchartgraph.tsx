import {
  ScatterChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  Legend,
  Scatter,
} from "recharts";

const dataForScatter = [
  { x: 100, y: 200, z: 200 },
  { x: 120, y: 100, z: 260 },
  { x: 170, y: 300, z: 400 },
  { x: 140, y: 250, z: 280 },
  { x: 150, y: 400, z: 500 },
  { x: 110, y: 280, z: 200 },
];

const ScatterChartGraph = () => {
  return (
    <ScatterChart
      width={730}
      height={350}
      margin={{
        top: 20,
        right: 20,
        bottom: 10,
        left: 10,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="x" type="number" name="stature" unit="cm" />
      <YAxis dataKey="y" type="number" name="weight" unit="kg" />
      <ZAxis
        dataKey="z"
        type="number"
        range={[64, 144]}
        name="score"
        unit="km"
      />
      <Tooltip />
      <Legend />
      <Scatter name="A school" data={dataForScatter} fill="#8884d8" />
    </ScatterChart>
  );
};

export default ScatterChartGraph;
