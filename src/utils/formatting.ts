/**
 * Formats a high-resolution timestamp (ms) to a readable string.
 * @param ms Timestamp in milliseconds
 * @returns Formatted string (e.g., "1.23s", "450ms")
 */
export const formatDuration = (ms: number): string => {
  if (ms >= 1000) {
    return `${(ms / 1000).toFixed(2)}s`;
  }
  return `${ms.toFixed(0)}ms`;
};

/**
 * Formats a timestamp into a visual clock format (MM:SS:ms).
 */
export const formatClock = (ms: number): string => {
  const date = new Date(ms);
  const m = date.getMinutes().toString().padStart(2, '0');
  const s = date.getSeconds().toString().padStart(2, '0');
  const milli = Math.floor(date.getMilliseconds() / 10)
    .toString()
    .padStart(2, '0');
  return `${m}:${s}:${milli}`;
};
