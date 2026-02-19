"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PieSegment, ChartConfig } from "@/lib/chart-types"

interface PieChartDisplayProps {
  segments: PieSegment[]
  config: ChartConfig
}

function CustomLabel({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  name,
  percent,
  showPercentages,
}: {
  cx: number
  cy: number
  midAngle: number
  innerRadius: number
  outerRadius: number
  name: string
  percent: number
  showPercentages: boolean
}) {
  const RADIAN = Math.PI / 180
  const radius = outerRadius + 28
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)

  return (
    <text
      x={x}
      y={y}
      fill="currentColor"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      className="text-xs font-medium"
      style={{ fill: "var(--color-foreground, #333)" }}
    >
      {name}
      {showPercentages ? ` (${(percent * 100).toFixed(1)}%)` : ""}
    </text>
  )
}

function CustomTooltipContent({
  active,
  payload,
  showPercentages,
  total,
}: {
  active?: boolean
  payload?: Array<{ name: string; value: number; payload: { color: string } }>
  showPercentages: boolean
  total: number
}) {
  if (!active || !payload || payload.length === 0) return null

  const item = payload[0]
  const percentage = total > 0 ? ((item.value / total) * 100).toFixed(1) : "0"

  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-lg">
      <div className="flex items-center gap-2">
        <span
          className="block h-3 w-3 rounded-full"
          style={{ backgroundColor: item.payload.color }}
        />
        <span className="text-sm font-semibold text-card-foreground">{item.name}</span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Valor: <span className="font-medium text-card-foreground">{item.value}</span>
        {showPercentages && (
          <span className="ml-2 text-muted-foreground">({percentage}%)</span>
        )}
      </p>
    </div>
  )
}

export function PieChartDisplay({ segments, config }: PieChartDisplayProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0)

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-semibold text-card-foreground text-balance">
          {config.title || "Grafico de Torta"}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {segments.length} segmentos &middot; Total: {total}
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={segments}
                cx="50%"
                cy="50%"
                innerRadius={config.innerRadius}
                outerRadius={140}
                paddingAngle={config.paddingAngle}
                dataKey="value"
                nameKey="name"
                animationDuration={config.animationDuration}
                label={
                  config.showLabels
                    ? (props) => (
                        <CustomLabel
                          {...props}
                          showPercentages={config.showPercentages}
                        />
                      )
                    : false
                }
                labelLine={config.showLabels}
              >
                {segments.map((segment) => (
                  <Cell
                    key={segment.id}
                    fill={segment.color}
                    stroke="var(--color-card, white)"
                    strokeWidth={2}
                    className="cursor-pointer transition-opacity hover:opacity-80"
                  />
                ))}
              </Pie>
              <Tooltip
                content={
                  <CustomTooltipContent
                    showPercentages={config.showPercentages}
                    total={total}
                  />
                }
              />
              {config.showLegend && (
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value) => (
                    <span className="text-sm text-muted-foreground">{value}</span>
                  )}
                />
              )}
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Summary cards */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {segments.map((segment) => {
            const pct = total > 0 ? ((segment.value / total) * 100).toFixed(1) : "0"
            return (
              <div
                key={segment.id}
                className="flex items-center gap-2 rounded-lg border border-border/50 bg-muted/30 px-3 py-2"
              >
                <span
                  className="block h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: segment.color }}
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-card-foreground">
                    {segment.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {segment.value} ({pct}%)
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
