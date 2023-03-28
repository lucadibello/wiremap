import React from "react";
import AreaChartGraph from "../graphs/areachartgraph";
import BarChartGraph from "../graphs/barchartgraph";

const DashboardTab = () => {
  return (
    <>
      <p>Test graph</p>
      <br />
      <h2 className="title">AreaChart</h2>
      <AreaChartGraph />
      <br />
      <h2>Bar Chart</h2>
      <BarChartGraph />
    </>
  );
};

export default DashboardTab;
