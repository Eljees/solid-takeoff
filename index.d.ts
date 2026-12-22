export type Solid = {
  unit: 'mm' | 'cm' | 'm' | 'in' | 'ft'
  height: number
  count?: number
} & ({shape: 'box', length: number, width: number} | {shape: 'cylinder', diameter: number})
export function takeoff(solids: readonly Solid[], options?: {
  voids?: readonly Solid[], allowancePercent?: number
}): {grossM3: number, voidM3: number, netM3: number, totalM3: number, litres: number}
