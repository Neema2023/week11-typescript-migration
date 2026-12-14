import type { z } from "zod";

export function parseResponse<S extends z.ZodTypeAny>(schema: S, data: unknown): z.infer<S> {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(result.error);
    throw new Error("The server sent data in an unexpected format.");
  }
  return result.data;
}

export function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}
