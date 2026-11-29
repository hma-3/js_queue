const MyCircularQueue = require('../src/05-circular-queue');

describe('MyCircularQueue', () => {
  test('solves the first example', () => {
    const queue = new MyCircularQueue(3);

    expect(queue.enQueue(1)).toBe(true);
    expect(queue.enQueue(2)).toBe(true);
    expect(queue.enQueue(3)).toBe(true);
    expect(queue.enQueue(4)).toBe(false);
    expect(queue.Rear()).toBe(3);
    expect(queue.isFull()).toBe(true);
    expect(queue.deQueue()).toBe(true);
    expect(queue.enQueue(4)).toBe(true);
    expect(queue.Rear()).toBe(4);
  });

  test('reports an empty queue', () => {
    const queue = new MyCircularQueue(2);

    expect(queue.isEmpty()).toBe(true);
    expect(queue.isFull()).toBe(false);
    expect(queue.Front()).toBe(-1);
    expect(queue.Rear()).toBe(-1);
    expect(queue.deQueue()).toBe(false);
  });

  test('works with a capacity of one', () => {
    const queue = new MyCircularQueue(1);

    expect(queue.enQueue(0)).toBe(true);
    expect(queue.enQueue(1)).toBe(false);
    expect(queue.Front()).toBe(0);
    expect(queue.Rear()).toBe(0);
    expect(queue.deQueue()).toBe(true);
    expect(queue.isEmpty()).toBe(true);
  });

  test('keeps the FIFO order after wrapping around the buffer', () => {
    const queue = new MyCircularQueue(3);
    const removed = [];

    for (let value = 0; value < 10; value += 1) {
      if (queue.isFull()) {
        removed.push(queue.Front());
        queue.deQueue();
      }

      queue.enQueue(value);
    }

    expect(removed).toEqual([0, 1, 2, 3, 4, 5, 6]);
    expect([queue.Front(), queue.Rear()]).toEqual([7, 9]);
  });
});
