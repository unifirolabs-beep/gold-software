"use client";

import * as React from "react";
import { useStore } from "@/lib/store";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export function WeightChart() {
  const workers = useStore((s) => s.workers);
  const assignments = useStore((s) => s.assignments);

  const data = React.useMemo(() => {
    // Map worker id to name and weight sum
    const weightMap: Record<string, { name: string; weight: number }> = {};

    workers.forEach((w) => {
      weightMap[w.id] = { name: w.name.split(" ")[0], weight: 0 }; // Shorten name to first name
    });

    assignments.forEach((a) => {
      if (weightMap[a.workerId]) {
        weightMap[a.workerId].weight += a.weight || 0;
      }
    });

    return Object.values(weightMap).filter((d) => d.weight > 0);
  }, [workers, assignments]);

  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-zinc-400 font-semibold italic text-xs select-none">
        No active workload weights logged. Assign jobs to see weight graphs.
      </div>
    );
  }

  return (
    <div className="w-full h-72 text-xs select-none">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid vertical={false} stroke="#F4F4F6" strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 9, fill: "#71717A", fontWeight: 700 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 9, fill: "#71717A", fontWeight: 700 }}
          />
          <Tooltip
            cursor={{ fill: "#F4F4F6", opacity: 0.4 }}
            contentStyle={{
              backgroundColor: "#FFF",
              borderRadius: "12px",
              border: "1px solid #F4F4F6",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              fontSize: "10.5px",
              fontFamily: "sans-serif",
            }}
            formatter={(value: any) => [`${parseFloat(value).toFixed(2)} g`, "Assigned Weight"]}
          />
          <Bar
            dataKey="weight"
            fill="#C9A646"
            radius={[6, 6, 0, 0]}
            maxBarSize={40}
            animationDuration={850}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
