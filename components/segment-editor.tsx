"use client"

import { Trash2, GripVertical } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import type { PieSegment } from "@/lib/chart-types"

interface SegmentEditorProps {
  segment: PieSegment
  onUpdate: (id: string, field: keyof PieSegment, value: string | number) => void
  onRemove: (id: string) => void
  canRemove: boolean
}

export function SegmentEditor({
  segment,
  onUpdate,
  onRemove,
  canRemove,
}: SegmentEditorProps) {
  return (
    <div className="group flex items-start gap-2 rounded-lg border border-border/50 bg-card p-3 transition-colors hover:border-border">
      <div className="flex shrink-0 items-center pt-1 text-muted-foreground/40">
        <GripVertical className="h-4 w-4" />
      </div>

      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2">
          <div className="relative">
            <input
              type="color"
              value={segment.color}
              onChange={(e) => onUpdate(segment.id, "color", e.target.value)}
              className="absolute inset-0 h-8 w-8 cursor-pointer opacity-0"
              aria-label={`Color para ${segment.name}`}
            />
            <div
              className="h-8 w-8 rounded-md border border-border/50 shadow-sm"
              style={{ backgroundColor: segment.color }}
            />
          </div>
          <Input
            value={segment.name}
            onChange={(e) => onUpdate(segment.id, "name", e.target.value)}
            placeholder="Nombre del segmento"
            className="h-8 text-sm"
            aria-label="Nombre del segmento"
          />
        </div>

        <div className="flex items-center gap-2">
          <Label className="shrink-0 text-xs text-muted-foreground">Valor:</Label>
          <Input
            type="number"
            min={0}
            value={segment.value}
            onChange={(e) =>
              onUpdate(segment.id, "value", Math.max(0, Number(e.target.value)))
            }
            className="h-8 text-sm"
            aria-label="Valor del segmento"
          />
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 shrink-0 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
        onClick={() => onRemove(segment.id)}
        disabled={!canRemove}
        aria-label={`Eliminar segmento ${segment.name}`}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  )
}
