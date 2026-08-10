import test from 'node:test';
import assert from 'node:assert/strict';
import { createQueue } from '../src/queue.js';
import { createMetrics } from '../src/metrics.js';

test('queue handles FIFO ordering', () => {
  const queue = createQueue();
  queue.enqueue('a');
  queue.enqueue('b');
  assert.equal(queue.dequeue(), 'a');
  assert.equal(queue.dequeue(), 'b');
});

test('metrics averages recorded values', () => {
  const metrics = createMetrics();
  metrics.record(10);
  metrics.record(20);
  assert.equal(metrics.average(), 15);
});
