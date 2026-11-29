const Queue = require('./utils/queue');

/**
 * Finds the stamp positions that turn a string of '?' into the target.
 * Works backwards: a window can be erased once all of its letters that are
 * still present match the stamp. Erasing it may make overlapping windows
 * erasable, and the reversed order of erasing is the order of stamping.
 * A window is recorded only if it erases at least one letter, so there are at
 * most n moves, which is within the limit of 10 * n.
 * Time O(n * m), extra space O(n * m).
 *
 * @param {string} stamp
 * @param {string} target
 * @return {number[]} leftmost indexes of the moves, or [] if impossible
 */
function movesToStamp(stamp, target) {
  const m = stamp.length;
  const n = target.length;
  const mismatches = new Array(n - m + 1).fill(0);
  // waiting[i] lists the windows that mismatch the target at position i.
  const waiting = Array.from({ length: n }, () => []);
  const ready = new Queue();
  const erased = new Array(n).fill(false);
  const moves = [];
  let erasedCount = 0;

  for (let start = 0; start <= n - m; start += 1) {
    for (let offset = 0; offset < m; offset += 1) {
      if (target[start + offset] !== stamp[offset]) {
        mismatches[start] += 1;
        waiting[start + offset].push(start);
      }
    }

    if (mismatches[start] === 0) {
      ready.push(start);
    }
  }

  while (!ready.isEmpty()) {
    const start = ready.pop();
    let erasesNewLetters = false;

    for (let position = start; position < start + m; position += 1) {
      if (!erased[position]) {
        erased[position] = true;
        erasedCount += 1;
        erasesNewLetters = true;

        waiting[position].forEach((other) => {
          mismatches[other] -= 1;

          if (mismatches[other] === 0) {
            ready.push(other);
          }
        });
      }
    }

    if (erasesNewLetters) {
      moves.push(start);
    }
  }

  return erasedCount === n ? moves.reverse() : [];
}

module.exports = movesToStamp;
