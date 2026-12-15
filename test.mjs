import test from 'node:test'
import assert from 'node:assert/strict'
import './core.js'
const { parse, compare } = Pair
test('normalize decimal precision and tabs', () => {
  assert.equal(compare('A\tUSD\t1.2', 'A,USD,1.20')[0].status, 'Matched')
  assert.equal(parse('A,EUR,-0.01').get('A')[0].cents, -1)
})
test('duplicates take priority even for identical rows', () =>
  assert.equal(compare('A,USD,5\nA,USD,5', 'A,USD,5')[0].status, 'Duplicate'))
test('distinguish amounts, currencies and missing rows', () =>
  assert.deepEqual(
    compare('a,USD,1\nb,USD,1\nc,CNY,1', 'a,USD,2\nb,CNY,1\nd,GBP,2').map((r) => r.status),
    ['Amount differs', 'Currency differs', 'Missing in ledger', 'Ledger only'],
  ))
test('strict input validation', () => {
  for (const row of ['=cmd,EUR,9', 'X,USD,9.003', 'X,JPY,2', 'X,USD,1e2', 'a,b,c,d'])
    assert.throws(() => parse(row))
})
