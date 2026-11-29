const MyCircularDeque = require('../src/04-circular-deque');

describe('MyCircularDeque', () => {
  test('solves the first example', () => {
    const deque = new MyCircularDeque(3);

    expect(deque.insertLast(1)).toBe(true);
    expect(deque.insertLast(2)).toBe(true);
    expect(deque.insertFront(3)).toBe(true);
    expect(deque.insertFront(4)).toBe(false);
    expect(deque.getRear()).toBe(2);
    expect(deque.isFull()).toBe(true);
    expect(deque.deleteLast()).toBe(true);
    expect(deque.insertFront(4)).toBe(true);
    expect(deque.getFront()).toBe(4);
  });

  test('reports an empty deque', () => {
    const deque = new MyCircularDeque(2);

    expect(deque.isEmpty()).toBe(true);
    expect(deque.isFull()).toBe(false);
    expect(deque.getFront()).toBe(-1);
    expect(deque.getRear()).toBe(-1);
    expect(deque.deleteFront()).toBe(false);
    expect(deque.deleteLast()).toBe(false);
  });

  test('works with a capacity of one', () => {
    const deque = new MyCircularDeque(1);

    expect(deque.insertFront(0)).toBe(true);
    expect(deque.insertLast(1)).toBe(false);
    expect(deque.getFront()).toBe(0);
    expect(deque.getRear()).toBe(0);
    expect(deque.deleteFront()).toBe(true);
    expect(deque.isEmpty()).toBe(true);
  });

  test('wraps around the buffer in both directions', () => {
    const deque = new MyCircularDeque(3);

    for (let value = 0; value < 10; value += 1) {
      if (deque.isFull()) {
        deque.deleteFront();
      }

      deque.insertLast(value);
    }

    expect([deque.getFront(), deque.getRear()]).toEqual([7, 9]);

    for (let value = 10; value < 20; value += 1) {
      if (deque.isFull()) {
        deque.deleteLast();
      }

      deque.insertFront(value);
    }

    expect([deque.getFront(), deque.getRear()]).toEqual([19, 17]);
  });
});
