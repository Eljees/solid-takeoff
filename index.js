const scales = new Map([['mm', .001], ['cm', .01], ['m', 1], ['in', .0254], ['ft', .3048]])

function positive(value) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError('Expected a finite positive dimension or volume')
  return value
}

function volume({shape, unit, length, width, height, diameter, count = 1}) {
  const scale = scales.get(unit)
  if (!scale) throw new RangeError('Unknown unit')
  if (!Number.isSafeInteger(count) || count < 1) throw new RangeError('Invalid count')
  const metres = x => positive(x) * scale
  let area
  if (shape === 'box') area = metres(length) * metres(width)
  else if (shape === 'cylinder') area = Math.PI * (metres(diameter) / 2) ** 2
  else throw new RangeError('Unknown shape')
  return positive(area * metres(height) * count)
}

export function takeoff(solids, {voids = [], allowancePercent = 0} = {}) {
  if (!Array.isArray(solids) || !solids.length || !Array.isArray(voids)) throw new TypeError('Expected solids and voids arrays')
  if (!Number.isFinite(allowancePercent) || allowancePercent < 0) throw new RangeError('Invalid allowance')
  const sum = parts => Array.from(parts, volume).reduce((a, b) => a + b, 0)
  const grossM3 = positive(sum(solids))
  const voidM3 = sum(voids)
  const netM3 = positive(grossM3 - voidM3)
  const totalM3 = positive(netM3 * (1 + allowancePercent / 100))
  return {grossM3, voidM3, netM3, totalM3, litres: positive(totalM3 * 1000)}
}
