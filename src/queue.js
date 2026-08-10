export function createQueue() {
  const items = [];

  return {
    enqueue(value) {
      items.push(value);
      return items.length;
    },
    dequeue() {
      return items.shift();
    },
    size() {
      return items.length;
    },
    values() {
      return [...items];
    }
  };
}
