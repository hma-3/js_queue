const firstUniqChar = require('../src/01-first-unique-char');

describe('firstUniqChar', () => {
  test('solves the first example', () => {
    expect(firstUniqChar('leopard')).toBe(0);
  });

  test('solves the second example', () => {
    expect(firstUniqChar('loveleopard')).toBe(2);
  });

  test('solves the third example', () => {
    expect(firstUniqChar('aabb')).toBe(-1);
  });

  test('handles a single character', () => {
    expect(firstUniqChar('z')).toBe(0);
  });

  test('finds a unique character at the end', () => {
    expect(firstUniqChar('aabbc')).toBe(4);
  });

  test('handles a string of the maximum length', () => {
    expect(firstUniqChar(`${'a'.repeat(99999)}b`)).toBe(99999);
  });
});
