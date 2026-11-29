/**
 * FIFO queue that exposes only the standard queue operations.
 * Removed items are skipped with a head index, so pop is amortized O(1).
 */
class Queue {
  #items = [];

  #head = 0;

  /** Adds a value to the back of the queue. */
  push(value) {
    this.#items.push(value);
  }

  /** Removes and returns the front value, or undefined if the queue is empty. */
  pop() {
    if (this.isEmpty()) {
      return undefined;
    }

    const value = this.#items[this.#head];
    this.#head += 1;

    // Free the unused prefix once it takes up at least half of the array.
    if (this.#head * 2 >= this.#items.length) {
      this.#items = this.#items.slice(this.#head);
      this.#head = 0;
    }

    return value;
  }

  /** Returns the front value, or undefined if the queue is empty. */
  peek() {
    return this.#items[this.#head];
  }

  size() {
    return this.#items.length - this.#head;
  }

  isEmpty() {
    return this.size() === 0;
  }
}

module.exports = Queue;
