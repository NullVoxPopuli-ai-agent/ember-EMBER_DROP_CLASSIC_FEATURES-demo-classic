import { computed } from '@ember/object';

export const flagState =
  computed === undefined
    ? 'classic features dropped'
    : 'classic features present';
