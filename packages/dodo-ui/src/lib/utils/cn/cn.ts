export type ClassValue = string | false | null | undefined;

/**
 * Merge class names into a single string.
 *
 * Accepts strings and falsy values (`false`, `null`, `undefined`) for conditional
 * class composition. Falsy values are omitted.
 *
 * @param values - Class values to merge.
 * @returns A space-separated class string.
 */
export function cn(...values: ClassValue[]): string {
  let result = '';

  for (const value of values) {
    if (!value) continue;
    result = result ? `${result} ${value}` : value;
  }

  return result;
}
