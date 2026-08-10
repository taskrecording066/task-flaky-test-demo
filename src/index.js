import { createQueue } from './queue.js';
import { createMetrics } from './metrics.js';

const queue = createQueue();
queue.enqueue('a');
queue.enqueue('b');

const metrics = createMetrics();
metrics.record(10);
metrics.record(20);

console.log(queue.values(), metrics.average());
