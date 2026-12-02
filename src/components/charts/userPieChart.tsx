"use client";

import { Pill } from "lucide-react";
import { Label, Pie, PieChart } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useFetch } from "@/lib/reactQuery";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, IProfileInsight } from "@/types";
import { Skeleton } from "../ui/skeleton";

type Props = {
  userId: string;
};

const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)"];

export function ChartPieDonut({ userId }: Props) {
  const url = `${apiRoutes.auth.profileInsight}/${userId}`;
  const { data, isLoading } = useFetch<IAPIResponse<IProfileInsight>>(
    url,
    undefined,
    {
      enabled: !!userId,
      queryKey: [url, undefined],
    }
  );

  if (isLoading) {
    return (
      <div className="space-y-2">
        <Skeleton className="w-1/2 h-5" />
        <Skeleton className="w-full h-40" />
      </div>
    );
  }

  const moodPercentages = data?.data?.mood_percentages ?? {};

  const chartData = Object.entries(moodPercentages).map(
    ([label, value], index) => ({
      stats: label,
      feelings: value,
      fill: COLORS[index % COLORS.length],
    })
  );

  const chartConfig: ChartConfig = chartData.reduce(
    (acc, item, index) => {
      acc[item.stats] = {
        label: `${item.feelings}%`,
        color: COLORS[index % COLORS.length],
      };
      return acc;
    },
    {
      feelings: { label: "Feelings" },
    } as ChartConfig
  );

  const total = chartData.reduce((sum, i) => sum + i.feelings, 0);

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Overview</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-row items-center gap-6 p-6">
        {/* Chart */}
        <ChartContainer
          config={chartConfig}
          className="flex-1 aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="feelings"
              nameKey="stats"
              innerRadius={55}
            >
              <Label
                content={({ viewBox }) => {
                  if (!viewBox || !("cx" in viewBox)) return null;
                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan className="fill-foreground text-3xl font-bold">
                        {total}%
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy ?? 0) + 24}
                        className="fill-muted-foreground text-sm"
                      >
                        Last 7 Days
                      </tspan>
                    </text>
                  );
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        {/* Legend */}
        <div className="w-3/12 flex flex-col gap-3">
          {chartData.map((item) => (
            <div key={item.stats} className="flex items-center gap-2">
              <Pill
                className="rotate-135"
                style={{ color: item.fill, fill: item.fill }}
              />
              <div>
                <p className="text-sm font-medium">{item.stats}</p>
                <p className="text-xs text-muted-foreground">
                  {item.feelings}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
