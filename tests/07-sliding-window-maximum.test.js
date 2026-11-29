const maxSlidingWindow = require('../src/07-sliding-window-maximum');

const bruteForce = (nums, k) =>
  Array.from({ length: nums.length - k + 1 }, (_, start) =>
    Math.max(...nums.slice(start, start + k)),
  );

describe('maxSlidingWindow', () => {
  test('solves the first example', () => {
    expect(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3)).toEqual([3, 3, 5, 5, 6, 7]);
  });

  test('solves the second example', () => {
    expect(maxSlidingWindow([1], 1)).toEqual([1]);
  });

  test('returns the input when the window size is one', () => {
    expect(maxSlidingWindow([4, -2, 7], 1)).toEqual([4, -2, 7]);
  });

  test('returns one maximum when the window covers the whole array', () => {
    expect(maxSlidingWindow([-7, -8, -9], 3)).toEqual([-7]);
  });

  test('matches a brute force solution on random inputs', () => {
    for (let run = 0; run < 500; run += 1) {
      const length = 1 + Math.floor(Math.random() * 12);
      const nums = Array.from({ length }, () => Math.floor(Math.random() * 11) - 5);
      const k = 1 + Math.floor(Math.random() * length);

      expect(maxSlidingWindow(nums, k)).toEqual(bruteForce(nums, k));
    }
  });

  test('handles an array of the maximum length', () => {
    const nums = Array.from({ length: 100000 }, (_, index) => 10000 - (index % 20001));
    const result = maxSlidingWindow(nums, 50000);

    expect(result).toHaveLength(50001);
    expect(result[0]).toBe(10000);
  });
});
