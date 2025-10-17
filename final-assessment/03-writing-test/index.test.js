import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';
 
test('sum menambahkan dua angka positif dengan benar', () => {
  assert.strictEqual(sum(2, 3), 5);
});
 
test('sum menambahkan angka negatif dengan benar', () => {
  assert.strictEqual(sum(-1, -1), -2);
});
 
test('sum menambahkan angka positif dan negatif dengan benar', () => {
  assert.strictEqual(sum(5, -3), 2);
});
 
test('sum menambahkan angka dengan nol dengan benar', () => {
  assert.strictEqual(sum(5, 0), 5);
  assert.strictEqual(sum(0, 5), 5);
});
 
test('sum menambahkan dua angka nol dengan benar', () => {
  assert.strictEqual(sum(0, 0), 0);
});
 
test('sum menambahkan angka desimal dengan benar', () => {
  assert.strictEqual(sum(1.5, 2.5), 4);
});