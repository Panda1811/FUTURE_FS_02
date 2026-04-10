"use client";

import { LineChart } from "@tremor/react";

export type GrowthPoint = { date: string; clients: number };

export function GrowthChart({ data }: { data: GrowthPoint[] }) {
  return (
    <div className="h-40">
      <LineChart
        data={data}
        index="date"
        categories={["clients"]}
        colors={["indigo"]}
        showLegend={false}
        showGridLines={false}
        showXAxis={true}
        showYAxis={false}
        className="h-full"
      />
    </div>
  );
}

