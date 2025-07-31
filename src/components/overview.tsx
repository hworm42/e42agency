"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts"
import { useState, useEffect } from 'react';

const generateData = () => {
    const data: any[] = [];
    const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
    for (let i = 1; i <= daysInMonth; i++) {
        data.push({
            name: i,
            Geciken: Math.random() > 0.8 ? Math.floor(Math.random() * 20000) : 0,
            Beklenen: Math.random() > 0.7 ? Math.floor(Math.random() * 30000) : 0,
            Ödenen: Math.random() > 0.5 ? Math.floor(Math.random() * 50000) : 0,
        });
    }
    return data;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-2 border border-gray-200 rounded shadow-lg">
        <p className="label font-bold">{`Gün: ${label}`}</p>
        {payload.map((pld: any) => (
            pld.value > 0 && (
                 <p key={pld.dataKey} style={{ color: pld.color }}>{`${pld.name}: ${pld.value.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}`}</p>
            )
        ))}
      </div>
    );
  }

  return null;
};


export function Overview() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    setData(generateData());
  }, []);

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data} barGap={0}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          fontSize={10}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={10}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${Number(value) / 1000}k`}
        />
        <Tooltip
            content={<CustomTooltip />}
            cursor={{fill: 'rgba(200, 200, 200, 0.1)'}}
        />
        <Bar dataKey="Geciken" stackId="a" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} barSize={12} />
        <Bar dataKey="Beklenen" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={12} />
        <Bar dataKey="Ödenen" stackId="a" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={12} />
      </BarChart>
    </ResponsiveContainer>
  )
}
