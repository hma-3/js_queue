/**
 * Finds the maximum of every window of size k.
 * A deque keeps the indexes of the candidates with decreasing values, so the
 * maximum of the current window is always at its front. The front is removed by
 * moving the head index, the back by popping the array.
 * Time O(n), extra space O(n).
 *
 * @param {number[]} nums
 * @param {number} k window size, 1 <= k <= nums.length
 * @return {number[]} maximums of the windows from left to right
 */
function maxSlidingWindow(nums, k) {
  const deque = [];
  let head = 0;
  const result = [];

  for (let index = 0; index < nums.length; index += 1) {
    // The front index has left the window.
    if (head < deque.length && deque[head] <= index - k) {
      head += 1;
    }

    // Smaller values can never become a maximum again.
    while (head < deque.length && nums[deque[deque.length - 1]] <= nums[index]) {
      deque.pop();
    }

    deque.push(index);

    if (index >= k - 1) {
      result.push(nums[deque[head]]);
    }
  }

  return result;
}

module.exports = maxSlidingWindow;
