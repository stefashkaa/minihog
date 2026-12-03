export function trimTrailingSlashes(value: string): string {
  let end = value.length;
  while (value.endsWith('/', end)) end--;
  return value.slice(0, end);
}
