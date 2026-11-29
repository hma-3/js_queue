const Queue = require('./utils/queue');

/**
 * LIFO stack built on two FIFO queues.
 * The main queue always keeps the newest element at its front.
 * push is O(n); pop, top and empty are amortized O(1).
 */
class MyStack {
  #main = new Queue();

  #spare = new Queue();

  /**
   * @param {number} x value to put on top of the stack
   * @return {void}
   */
  push(x) {
    this.#spare.push(x);

    while (!this.#main.isEmpty()) {
      this.#spare.push(this.#main.pop());
    }

    [this.#main, this.#spare] = [this.#spare, this.#main];
  }

  /** @return {number} the removed top element */
  pop() {
    return this.#main.pop();
  }

  /** @return {number} the top element */
  top() {
    return this.#main.peek();
  }

  /** @return {boolean} */
  empty() {
    return this.#main.isEmpty();
  }
}

module.exports = MyStack;
