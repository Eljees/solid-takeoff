import test from 'node:test'
import assert from 'node:assert/strict'
import {takeoff} from './index.js'
const cube = {shape:'box', unit:'m', length:1, width:1, height:1}
test('subtract before allowance', () => {
  const r = takeoff([{...cube,count:2}], {voids:[{...cube,height:.5}],allowancePercent:10})
  assert.ok(Math.abs(r.litres - 1650) < 1e-9)
})
test('round holes in mm', () => {
  const hole = {shape:'cylinder', unit:'mm', diameter:100, height:1000, count:2}
  assert.ok(Math.abs(takeoff([cube],{voids:[hole]}).netM3 - (1-Math.PI/200)) < 1e-12)
})
test('hollow cylinder with mixed units', () => {
  const outer = {shape:'cylinder', unit:'mm', diameter:200, height:1000}
  const bore = {shape:'cylinder', unit:'m', diameter:0.1, height:1}
  const expectedM3 = Math.PI * (0.1 ** 2 - 0.05 ** 2) * 1
  const result = takeoff([outer], {voids:[bore]})
  assert.ok(Math.abs(result.netM3 - expectedM3) < 1e-12)
})
for (const [unit,size] of [['ft',1],['in',12],['cm',30.48],['mm',304.8]]) {
  test(unit, () => assert.ok(Math.abs(takeoff([{...cube,unit,length:size,width:size,height:size}]).grossM3 - .3048**3) < 1e-12))
}
for (const invalid of [{height:0},{count:1.5},{width:Infinity},{length:-1},{unit:'yd'},{shape:'cone'}])
  test('reject '+Object.keys(invalid)[0], () => assert.throws(() => takeoff([{...cube,...invalid}])))
test('no material', () => assert.throws(() => takeoff([cube],{voids:[cube]})))
test('negative allowance', () => assert.throws(() => takeoff([cube],{allowancePercent:-1})))
