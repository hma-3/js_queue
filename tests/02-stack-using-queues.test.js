const MyStack = require('../src/02-stack-using-queues');
const Queue = require('../src/utils/queue');

describe('Queue', () => {
  test('returns values in the order they were added', () => {
    const queue = new Queue();
    [1, 2, 3].forEach((value) => queue.push(value));

    expect(queue.size()).toBe(3);
    expect(queue.peek()).toBe(1);
    expect(queue.pop()).toBe(1);
    expect(queue.pop()).toBe(2);

    queue.push(4);

    expect(queue.pop()).toBe(3);
    expect(queue.pop()).toBe(4);
    expect(queue.isEmpty()).toBe(true);
  });

  test('returns undefined when empty', () => {
    const queue = new Queue();

    expect(queue.pop()).toBeUndefined();
    expect(queue.peek()).toBeUndefined();
    expect(queue.size()).toBe(0);
  });
});

describe('MyStack', () => {
  test('solves the first example', () => {
    const stack = new MyStack();
    stack.push(1);
    stack.push(2);

    expect(stack.top()).toBe(2);
    expect(stack.pop()).toBe(2);
    expect(stack.empty()).toBe(false);
  });

  test('is empty when created', () => {
    expect(new MyStack().empty()).toBe(true);
  });

  test('returns elements in reverse order', () => {
    const stack = new MyStack();
    [1, 2, 3, 4].forEach((value) => stack.push(value));

    expect([stack.pop(), stack.pop(), stack.pop(), stack.pop()]).toEqual([4, 3, 2, 1]);
    expect(stack.empty()).toBe(true);
  });

  test('keeps the order when pushes and pops are mixed', () => {
    const stack = new MyStack();
    stack.push(1);
    stack.push(2);

    expect(stack.pop()).toBe(2);

    stack.push(3);

    expect(stack.pop()).toBe(3);
    expect(stack.pop()).toBe(1);
    expect(stack.empty()).toBe(true);
  });
});
