"use client"

import { Plus, RotateCcw, Settings2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SegmentEditor } from "@/components/segment-editor"
import type { PieSegment, ChartConfig } from "@/lib/chart-types"
import { DEFAULT_COLORS } from "@/lib/chart-types"

interface ChartConfigPanelProps {
  segments: PieSegment[]
  config: ChartConfig
  onSegmentsChange: (segments: PieSegment[]) => void
  onConfigChange: (config: ChartConfig) => void
  onReset: () => void
}

export function ChartConfigPanel({
  segments,
  config,
  onSegmentsChange,
  onConfigChange,
  onReset,
}: ChartConfigPanelProps) {
  function handleUpdateSegment(
    id: string,
    field: keyof PieSegment,
    value: string | number
  ) {
    onSegmentsChange(
      segments.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    )
  }

  function handleRemoveSegment(id: string) {
    if (segments.length <= 1) return
    onSegmentsChange(segments.filter((s) => s.id !== id))
  }

  function handleAddSegment() {
    const newId = String(Date.now())
    const colorIndex = segments.length % DEFAULT_COLORS.length
    onSegmentsChange([
      ...segments,
      {
        id: newId,
        name: `Segmento ${segments.length + 1}`,
        value: 10,
        color: DEFAULT_COLORS[colorIndex],
      },
    ])
  }

  function handleConfigField<K extends keyof ChartConfig>(
    field: K,
    value: ChartConfig[K]
  ) {
    onConfigChange({ ...config, [field]: value })
  }

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings2 className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg font-semibold text-card-foreground">
              Configuracion
            </CardTitle>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-xs text-muted-foreground hover:text-card-foreground"
          >
            <RotateCcw className="mr-1 h-3 w-3" />
            Restablecer
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Chart title */}
        <div className="space-y-1.5">
          <Label htmlFor="chart-title" className="text-sm font-medium">
            Titulo del Grafico
          </Label>
          <Input
            id="chart-title"
            value={config.title}
            onChange={(e) => handleConfigField("title", e.target.value)}
            placeholder="Titulo..."
            className="h-9"
          />
        </div>

        <Separator />

        {/* Toggle options */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-card-foreground">Visibilidad</p>

          <div className="flex items-center justify-between">
            <Label
              htmlFor="show-labels"
              className="text-sm text-muted-foreground"
            >
              Mostrar Etiquetas
            </Label>
            <Switch
              id="show-labels"
              checked={config.showLabels}
              onCheckedChange={(v) => handleConfigField("showLabels", v)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label
              htmlFor="show-legend"
              className="text-sm text-muted-foreground"
            >
              Mostrar Leyenda
            </Label>
            <Switch
              id="show-legend"
              checked={config.showLegend}
              onCheckedChange={(v) => handleConfigField("showLegend", v)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label
              htmlFor="show-percentages"
              className="text-sm text-muted-foreground"
            >
              Mostrar Porcentajes
            </Label>
            <Switch
              id="show-percentages"
              checked={config.showPercentages}
              onCheckedChange={(v) => handleConfigField("showPercentages", v)}
            />
          </div>
        </div>

        <Separator />

        {/* Sliders */}
        <div className="space-y-4">
          <p className="text-sm font-medium text-card-foreground">Apariencia</p>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm text-muted-foreground">
                Radio Interior
              </Label>
              <span className="text-xs tabular-nums text-muted-foreground">
                {config.innerRadius}px
              </span>
            </div>
            <Slider
              value={[config.innerRadius]}
              onValueChange={([v]) => handleConfigField("innerRadius", v)}
              max={100}
              min={0}
              step={5}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground/70">
              {"0 = Torta completa, >0 = Dona (Donut)"}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm text-muted-foreground">
                Separacion entre Segmentos
              </Label>
              <span className="text-xs tabular-nums text-muted-foreground">
                {config.paddingAngle}°
              </span>
            </div>
            <Slider
              value={[config.paddingAngle]}
              onValueChange={([v]) => handleConfigField("paddingAngle", v)}
              max={10}
              min={0}
              step={1}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm text-muted-foreground">
                Velocidad de Animacion
              </Label>
              <span className="text-xs tabular-nums text-muted-foreground">
                {config.animationDuration}ms
              </span>
            </div>
            <Slider
              value={[config.animationDuration]}
              onValueChange={([v]) =>
                handleConfigField("animationDuration", v)
              }
              max={2000}
              min={200}
              step={100}
              className="w-full"
            />
          </div>
        </div>

        <Separator />

        {/* Segments */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-card-foreground">
              Datos ({segments.length})
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={handleAddSegment}
              disabled={segments.length >= 8}
              className="h-7 text-xs"
            >
              <Plus className="mr-1 h-3 w-3" />
              Agregar
            </Button>
          </div>

          <div className="space-y-2">
            {segments.map((segment) => (
              <SegmentEditor
                key={segment.id}
                segment={segment}
                onUpdate={handleUpdateSegment}
                onRemove={handleRemoveSegment}
                canRemove={segments.length > 1}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
