/**
 * Recursively replaces `undefined` with `null` so the value is JSON-serializable.
 * Next.js getServerSideProps requires serializable props; the Studio SDK may return undefined.
 */
export function jsonSafe<T>(value: T): T {
  if (value === undefined) return null as T;
  if (value === null) return value;
  if (Array.isArray(value)) return value.map(jsonSafe) as T;
  if (typeof value === "object" && value !== null) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = jsonSafe(v);
    }
    return out as T;
  }
  return value;
}
