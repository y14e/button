import type { ButtonOptions as Options } from './types';

export function resolveOptions(defaults: Options, source: Partial<Options>): Options {
  const merged = { ...defaults, ...source };

  if (typeof merged.internal !== 'boolean') {
    const internal = defaults.internal;
    console.warn(`Invalid internal option. Fallback: ${internal}.`);
    merged.internal = internal;
  }

  return merged;
}
