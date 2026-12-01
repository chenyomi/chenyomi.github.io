import { categories } from './categories.js';
import { questions as basics } from './q-basics.js';
import { questions as concurrentJvm } from './q-concurrent-jvm.js';
import { questions as spring } from './q-spring.js';
import { questions as data } from './q-data.js';
import { questions as distributed } from './q-distributed.js';

export { categories };

/** @type {import('./types').Question[]} */
export const questions = [
  ...basics,
  ...concurrentJvm,
  ...spring,
  ...data,
  ...distributed,
];
