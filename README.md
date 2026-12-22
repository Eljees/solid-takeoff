# Solid Takeoff

Estimate material volume for a list of boxes and cylinders. Combine metric and imperial parts, deduct openings and apply one allowance to the remaining volume. Runs offline with no dependencies.

## Try it

Clone the repository and run this example in a module next to index.js.

```js
import { takeoff } from './index.js'

const panel = { shape: 'box', unit: 'm', length: 2, width: 1, height: 0.1, count: 3 }
const slot = { shape: 'box', unit: 'cm', length: 50, width: 20, height: 10, count: 3 }
const result = takeoff([panel], { voids: [slot], allowancePercent: 5 })
console.log(result.litres.toFixed(1)) // 598.5
```

Three panels occupy 600 L. Three slots remove 30 L. A 5% allowance adds 28.5 L.

## Input and limits

Each part uses one unit (mm, cm, m, in or ft) for all dimensions. Heights, widths, lengths and diameters must be positive finite numbers. For a cylinder use shape 'cylinder', diameter and height. Count defaults to one and must be a positive safe integer. Voids are counted across the whole batch. Allowance defaults to zero and must be finite and nonnegative.

The result gives grossM3, voidM3, netM3 and totalM3 in cubic metres, plus litres after allowance. Round only for display. Floating point calculations are approximate. Empty solids, invalid dimensions and nonpositive net volumes throw. Check placement and overlaps yourself. The library only adds and subtracts volumes and cannot check geometry, strength or material specifications.

## A first contribution

Add a tested example of a hollow cylinder using concentric cylinders. Include a hand calculation for the expected volume.

## Use in another project

Run `npm install github:harun-rehman/solid-takeoff` and replace the local import path with `@harun-rehman/solid-takeoff`. ES modules and TypeScript declarations are included.

## Development

Use Node.js 22 or newer. Run `node --test` from the repository root. No install step is required. To report a bug, include a minimal fictional input and expected output. For pull requests, include a regression test and explain any change to existing results. Keep private records and credentials out of examples.

MIT licensed. See LICENSE.
