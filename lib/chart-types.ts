export interface PieSegment {
  id: string
  name: string
  value: number
  color: string
}

export interface ChartConfig {
  title: string
  showLabels: boolean
  showLegend: boolean
  showPercentages: boolean
  innerRadius: number
  paddingAngle: number
  animationDuration: number
}

export const DEFAULT_COLORS = [
  "#4C7BD9",
  "#2ABFAB",
  "#E8A838",
  "#E05D44",
  "#7B61C2",
  "#3B9BD9",
  "#D94C8C",
  "#66B84D",
]

export const DEFAULT_SEGMENTS: PieSegment[] = [
  { id: "1", name: "Ventas Online", value: 35, color: DEFAULT_COLORS[0] },
  { id: "2", name: "Tienda Fisica", value: 25, color: DEFAULT_COLORS[1] },
  { id: "3", name: "Distribuidores", value: 20, color: DEFAULT_COLORS[2] },
  { id: "4", name: "Mayoristas", value: 12, color: DEFAULT_COLORS[3] },
  { id: "5", name: "Otros", value: 8, color: DEFAULT_COLORS[4] },
]

export const DEFAULT_CONFIG: ChartConfig = {
  title: "Distribucion de Ventas",
  showLabels: true,
  showLegend: true,
  showPercentages: true,
  innerRadius: 0,
  paddingAngle: 2,
  animationDuration: 800,
}
