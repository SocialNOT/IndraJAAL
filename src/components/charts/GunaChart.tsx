'use client';

import { Bar, BarChart, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

type GunaChartProps = {
  data: { name: string; value: number; fill: string }[];
};

export default function GunaChart({ data }: GunaChartProps) {
    const chartConfig = data.reduce((acc, item) => {
        acc[item.name] = { label: item.name, color: item.fill };
        return acc;
    }, {});

  return (
    <ChartContainer config={chartConfig} className="w-full h-full">
      <BarChart accessibilityLayer data={data} layout="vertical" margin={{ left: 10, right: 10 }}>
        <XAxis type="number" hide />
        <YAxis
          dataKey="name"
          type="category"
          tickLine={false}
          axisLine={false}
          tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
          tickMargin={10}
        />
        <Bar dataKey="value" radius={4} />
         <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
      </BarChart>
    </ChartContainer>
  );
}
