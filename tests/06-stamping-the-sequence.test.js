const movesToStamp = require('../src/06-stamping-the-sequence');

// Applies the moves to a string of '?' and returns the result.
function applyMoves(stamp, length, moves) {
  const letters = new Array(length).fill('?');

  moves.forEach((start) => {
    expect(start).toBeGreaterThanOrEqual(0);
    expect(start).toBeLessThanOrEqual(length - stamp.length);
    letters.splice(start, stamp.length, ...stamp);
  });

  return letters.join('');
}

// Several answers can be correct, so the moves are checked by replaying them.
function expectValidMoves(stamp, target) {
  const moves = movesToStamp(stamp, target);

  expect(moves.length).toBeGreaterThan(0);
  expect(moves.length).toBeLessThanOrEqual(10 * target.length);
  expect(applyMoves(stamp, target.length, moves)).toBe(target);
}

describe('movesToStamp', () => {
  test('solves the first example', () => {
    expectValidMoves('abc', 'ababc');
  });

  test('solves the second example', () => {
    expectValidMoves('abca', 'aabcaca');
  });

  test('returns an empty array when the target cannot be built', () => {
    expect(movesToStamp('aa', 'aba')).toEqual([]);
    expect(movesToStamp('abc', 'abcba')).toEqual([]);
  });

  test('stamps once when the stamp equals the target', () => {
    expect(movesToStamp('abc', 'abc')).toEqual([0]);
  });

  test('handles a stamp of one letter', () => {
    expectValidMoves('a', 'aaaa');
    expect(movesToStamp('a', 'aab')).toEqual([]);
  });

  test('handles a target of the maximum length', () => {
    expectValidMoves('a'.repeat(500), 'a'.repeat(1000));
  });
});
