const constrainedSubsetSum = require('../src/08-constrained-subsequence-sum');

// Tries every non-empty subsequence of a short array.
function bruteForce(nums, k) {
  let answer = -Infinity;

  for (let mask = 1; mask < 2 ** nums.length; mask += 1) {
    const indexes = [...nums.keys()].filter((index) => mask & (1 << index));
    const allowed = indexes.every((index, i) => i === 0 || index - indexes[i - 1] <= k);

    if (allowed) {
      answer = Math.max(answer, indexes.reduce((sum, index) => sum + nums[index], 0));
    }
  }

  return answer;
}

describe('constrainedSubsetSum', () => {
  test('solves the first example', () => {
    expect(constrainedSubsetSum([10, 2, -10, 5, 20], 2)).toBe(37);
  });

  test('solves the second example', () => {
    expect(constrainedSubsetSum([-1, -2, -3], 1)).toBe(-1);
  });

  test('solves the third example', () => {
    expect(constrainedSubsetSum([10, -2, -10, -5, 20], 2)).toBe(23);
  });

  test('handles a single element', () => {
    expect(constrainedSubsetSum([-10000], 1)).toBe(-10000);
  });

  test('matches a brute force solution on random inputs', () => {
    for (let run = 0; run < 500; run += 1) {
      const length = 1 + Math.floor(Math.random() * 10);
      const nums = Array.from({ length }, () => Math.floor(Math.random() * 21) - 10);
      const k = 1 + Math.floor(Math.random() * length);

      expect(constrainedSubsetSum(nums, k)).toBe(bruteForce(nums, k));
    }
  });

  test('handles an array of the maximum length', () => {
    const nums = new Array(100000).fill(10000);

    expect(constrainedSubsetSum(nums, 100000)).toBe(1000000000);
  });
});
