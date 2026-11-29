/**
 * Finds the maximum sum of a non-empty subsequence in which the indexes of
 * every two neighbouring elements differ by at most k.
 * best[i] = nums[i] + max(0, best[j]) for i - k <= j < i. A deque keeps the
 * indexes of the previous k results with decreasing values.
 * Time O(n), extra space O(n).
 *
 * @param {number[]} nums
 * @param {number} k maximum index distance, 1 <= k <= nums.length
 * @return {number}
 */
function constrainedSubsetSum(nums, k) {
  const best = new Array(nums.length);
  const deque = [];
  let head = 0;
  let answer = -Infinity;

  for (let index = 0; index < nums.length; index += 1) {
    // The front index is too far from the current one.
    if (head < deque.length && deque[head] < index - k) {
      head += 1;
    }

    const previous = head < deque.length ? best[deque[head]] : 0;
    best[index] = nums[index] + Math.max(0, previous);
    answer = Math.max(answer, best[index]);

    while (head < deque.length && best[deque[deque.length - 1]] <= best[index]) {
      deque.pop();
    }

    deque.push(index);
  }

  return answer;
}

module.exports = constrainedSubsetSum;
