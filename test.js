const {parse,reconcile,money,csv} = require('./recon');
const assert = require('node:assert/strict');
const test = require('node:test');
const read = name => parse(require('node:fs').readFileSync(__dirname + '/' + name + '.csv','utf8'));
const demo = reconcile(read('ledger'),read('statement'));
test('sample classifications', () => assert.deepEqual(demo.map(r=>r[1]),
  ['Matched','Difference','Only A','Repeated','Matched','Only B']));
test('exact signed differences', () => assert.deepEqual(demo.map(r=>r[6]),
  ['0.00','0.05','450.00','0.00','0.00','-250.00']));
test('equal repeated totals stay unresolved', () =>
  assert.deepEqual(demo[3].slice(1,6),['Repeated',2,1,'300.00','300.00']));
test('B duplicates', () => assert.equal(reconcile([], [['a',0n],['a',0n]])[0][1],'Repeated'));
test('quoted CSV and swapped headers', () =>
  assert.deepEqual(parse('\uFEFFAmount,reference\r\n-0.1,"a,b""c"'),[['a,b"c',-10n]]));
test('large values', () => assert.equal(money(100000000000000001n),'1000000000000000.01'));
test('unsafe spreadsheet reference', () => assert.ok(csv([['=1+1','Only A']]).includes("'=1+1")));
for (const bad of ['x,0.001','x,1,000',',25','x,','"x,5','x,NaN'])
  test('reject ' + bad, () => assert.throws(()=>parse('Reference,Amount\n'+bad)));
