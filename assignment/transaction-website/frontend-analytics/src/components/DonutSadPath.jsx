import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Unsupported Language", value: 35 },
  { name: "Caller Identification", value: 30 },
  { name: "Customer Hostility", value: 15 },
  { name: "Verbal Aggression", value: 20 }
];

const COLORS = ["#4a90e2", "#b3d4fc", "#93c47d", "#f6c343"];

export default function DonutSadPath() {
  return (
    <div style={{ width: "100%", height: 240 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={2}>
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
