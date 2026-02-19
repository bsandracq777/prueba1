"use client"

import { useState, useCallback } from "react"
import { PieChartDisplay } from "@/components/pie-chart-display"
import { ChartConfigPanel } from "@/components/chart-config-panel"
import { PieChart as PieChartIcon, Sliders } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DEFAULT_SEGMENTS,
  DEFAULT_CONFIG,
  type PieSegment,
  type ChartConfig,
} from "@/lib/chart-types"

export default function Page() {
  const [segments, setSegments] = useState<PieSegment[]>(DEFAULT_SEGMENTS)
  const [config, setConfig] = useState<ChartConfig>(DEFAULT_CONFIG)
  const [showConfig, setShowConfig] = useState(false)

  const handleReset = useCallback(() => {
    setSegments(DEFAULT_SEGMENTS)
    setConfig(DEFAULT_CONFIG)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <PieChartIcon className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-foreground sm:text-lg">
                Pie Chart Studio
              </h1>
              <p className="hidden text-xs text-muted-foreground sm:block">
                Constructor interactivo de graficos de torta
              </p>
            </div>
          </div>

          {/* Mobile toggle */}
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setShowConfig(!showConfig)}
          >
            <Sliders className="mr-1.5 h-4 w-4" />
            {showConfig ? "Ver Grafico" : "Configurar"}
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* Chart area */}
          <div className={showConfig ? "hidden lg:block" : "block"}>
            <PieChartDisplay segments={segments} config={config} />
          </div>

          {/* Config panel */}
          <div className={!showConfig ? "hidden lg:block" : "block"}>
            <div className="lg:sticky lg:top-20">
              <ChartConfigPanel
                segments={segments}
                config={config}
                onSegmentsChange={setSegments}
                onConfigChange={setConfig}
                onReset={handleReset}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
