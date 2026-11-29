const RecentCounter = require('../src/03-recent-counter');

const pingAll = (times) => {
  const counter = new RecentCounter();

  return times.map((t) => counter.ping(t));
};

describe('RecentCounter', () => {
  test('solves the first example', () => {
    expect(pingAll([1, 100, 3001, 3002])).toEqual([1, 2, 3, 3]);
  });

  test('includes a request made exactly 3000 ms ago', () => {
    expect(pingAll([1000, 4000])).toEqual([1, 2]);
  });

  test('drops a request made 3001 ms ago', () => {
    expect(pingAll([1000, 4001])).toEqual([1, 1]);
  });

  test('drops all old requests after a long pause', () => {
    expect(pingAll([1, 2, 3, 1000000000])).toEqual([1, 2, 3, 1]);
  });

  test('handles the maximum number of calls', () => {
    const times = Array.from({ length: 10000 }, (_, index) => index + 1);

    expect(pingAll(times).at(-1)).toBe(3001);
  });
});
