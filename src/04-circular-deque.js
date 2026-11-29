/**
 * Double-ended queue of a fixed capacity stored in a ring buffer.
 * Every operation is O(1), space is O(k).
 */
class MyCircularDeque {
  #buffer;

  #head = 0;

  #size = 0;

  /** @param {number} k maximum number of elements */
  constructor(k) {
    this.#buffer = new Array(k);
  }

  /**
   * @param {number} value
   * @return {boolean} false if the deque is full
   */
  insertFront(value) {
    if (this.isFull()) {
      return false;
    }

    this.#head = this.#indexOf(-1);
    this.#buffer[this.#head] = value;
    this.#size += 1;

    return true;
  }

  /**
   * @param {number} value
   * @return {boolean} false if the deque is full
   */
  insertLast(value) {
    if (this.isFull()) {
      return false;
    }

    this.#buffer[this.#indexOf(this.#size)] = value;
    this.#size += 1;

    return true;
  }

  /** @return {boolean} false if the deque is empty */
  deleteFront() {
    if (this.isEmpty()) {
      return false;
    }

    this.#head = this.#indexOf(1);
    this.#size -= 1;

    return true;
  }

  /** @return {boolean} false if the deque is empty */
  deleteLast() {
    if (this.isEmpty()) {
      return false;
    }

    this.#size -= 1;

    return true;
  }

  /** @return {number} the first element, or -1 if the deque is empty */
  getFront() {
    return this.isEmpty() ? -1 : this.#buffer[this.#head];
  }

  /** @return {number} the last element, or -1 if the deque is empty */
  getRear() {
    return this.isEmpty() ? -1 : this.#buffer[this.#indexOf(this.#size - 1)];
  }

  /** @return {boolean} */
  isEmpty() {
    return this.#size === 0;
  }

  /** @return {boolean} */
  isFull() {
    return this.#size === this.#buffer.length;
  }

  // Buffer index of the position `offset` steps from the head (offset >= -1).
  #indexOf(offset) {
    const capacity = this.#buffer.length;

    return (this.#head + offset + capacity) % capacity;
  }
}

module.exports = MyCircularDeque;
