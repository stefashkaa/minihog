const SLASH = 47;

export function trimTrailingSlashes(value: string): string {
  let end = value.length;
  while (value.charCodeAt(end - 1) === SLASH) end--;
  return value.slice(0, end);
}
