"use client";

import * as React from "react";
import { useStore } from "@/lib/store";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = {
  Assigned: "#A1A1AA",
  "In Progress": "#F59E0B",
  Completed: "#3B82F6",
  Delivered: "#10B981",
};

export function StatusChart() {
  const assignments = useStore((s) => s.assignments);

  const data = React.useMemo(() => {
    const counts = {
      Assigned: 0,
      "In Progress": 0,
      Completed: 0,
      Delivered: 0,
    };

    assignments.forEach((a) => {
      if (counts[a.status] !== undefined) {
        counts[a.status]++;
      }
    });

    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
    }));
  }, [assignments]);

  const hasData = data.some((d) => d.value > 0);

  if (!hasData) {
    return (
      <div className="h-64 flex items-center justify-center text-zinc-400 font-semibold italic text-xs select-none">
        No assignment lifecycle stats available. Add jobs to see metrics.
      </div>
    );
  }

  return (
    <div className="w-full h-72 text-xs select-none">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            animationDuration={800}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#FFF",
              borderRadius: "12px",
              border: "1px solid #F4F4F6",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              fontSize: "10.5px",
              fontFamily: "sans-serif",
            }}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span className="text-[10px] font-sans font-black text-zinc-500 uppercase tracking-widest leading-none pl-1">
                {value}
              </span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
