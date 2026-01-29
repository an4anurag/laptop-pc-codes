import React from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

type Point = { time: string; duration: number };

export default function AreaChartCallDuration({ data }: { data: Point[] }) {
  return (
    <div style={{ width: "100%", height: 220 }}>
      <ResponsiveContainer>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorDur" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6ea8fe" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#6ea8fe" stopOpacity={0.15} />
            </linearGradient>
          </defs>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="duration" stroke="#4a90e2" fill="url(#colorDur)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
