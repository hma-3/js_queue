const Queue = require('./utils/queue');

const WINDOW_MS = 3000;

/**
 * Counts the requests made during the last 3000 milliseconds.
 * ping is amortized O(1); the queue holds only the requests inside the window.
 */
class RecentCounter {
  #requests = new Queue();

  /**
   * @param {number} t time of the new request, greater than the previous one
   * @return {number} number of requests in the range [t - 3000, t]
   */
  ping(t) {
    this.#requests.push(t);

    while (this.#requests.peek() < t - WINDOW_MS) {
      this.#requests.pop();
    }

    return this.#requests.size();
  }
}

module.exports = RecentCounter;
