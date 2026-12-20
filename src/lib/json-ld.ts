const scriptSafeEscapes: Record<string, string> = {
  "<": "\\u003c",
  ">": "\\u003e",
  "&": "\\u0026",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};

/** Serializes structured data without allowing values to terminate a script tag. */
export function serializeJsonLd(value: unknown): string {
  const serialized = JSON.stringify(value);
  if (typeof serialized !== "string") return "null";

  return serialized.replace(/[<>&\u2028\u2029]/g, (character) =>
    scriptSafeEscapes[character] ?? character
  );
}