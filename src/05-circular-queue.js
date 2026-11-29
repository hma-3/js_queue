/**
 * FIFO queue of a fixed capacity stored in a ring buffer.
 * Does not use a built-in queue: elements are written by index only.
 * Every operation is O(1), space is O(k).
 */
class MyCircularQueue {
  #buffer;

  #head = 0;

  #size = 0;

  /** @param {number} k maximum number of elements */
  constructor(k) {
    this.#buffer = new Array(k);
  }

  /** @return {number} the first element, or -1 if the queue is empty */
  Front() {
    return this.isEmpty() ? -1 : this.#buffer[this.#head];
  }

  /** @return {number} the last element, or -1 if the queue is empty */
  Rear() {
    if (this.isEmpty()) {
      return -1;
    }

    return this.#buffer[(this.#head + this.#size - 1) % this.#buffer.length];
  }

  /**
   * @param {number} value
   * @return {boolean} false if the queue is full
   */
  enQueue(value) {
    if (this.isFull()) {
      return false;
    }

    this.#buffer[(this.#head + this.#size) % this.#buffer.length] = value;
    this.#size += 1;

    return true;
  }

  /** @return {boolean} false if the queue is empty */
  deQueue() {
    if (this.isEmpty()) {
      return false;
    }

    this.#head = (this.#head + 1) % this.#buffer.length;
    this.#size -= 1;

    return true;
  }

  /** @return {boolean} */
  isEmpty() {
    return this.#size === 0;
  }

  /** @return {boolean} */
  isFull() {
    return this.#size === this.#buffer.length;
  }
}

module.exports = MyCircularQueue;
