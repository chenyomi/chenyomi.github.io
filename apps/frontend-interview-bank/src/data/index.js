import { categories, TRACKS, categoryTrack } from './categories.js';
import { questions as basics } from './q-basics.js';
import { questions as jsBrowser } from './q-js-browser.js';
import { questions as frameworks } from './q-frameworks.js';
import { questions as advanced } from './q-advanced.js';
import { questions as practice } from './q-practice.js';
import { questions as java } from './q-java.js';

export { categories, TRACKS, categoryTrack };

/** @type {import('./types').Question[]} */
export const questions = [
  ...basics,
  ...jsBrowser,
  ...frameworks,
  ...advanced,
  ...practice,
  ...java,
];
