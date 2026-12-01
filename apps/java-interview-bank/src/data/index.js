import { categories } from './categories.js';
import { questions as basics } from './q-basics.js';
import { questions as collectionsConcurrent } from './q-collections-concurrent.js';
import { questions as jvmSpring } from './q-jvm-spring.js';
import { questions as dataMiddleware } from './q-data-middleware.js';
import { questions as distributedSystem } from './q-distributed-system.js';
import { questions as practice } from './q-practice.js';

export { categories };

/** @type {import('./types').Question[]} */
export const questions = [
  ...basics,
  ...collectionsConcurrent,
  ...jvmSpring,
  ...dataMiddleware,
  ...distributedSystem,
  ...practice,
];
