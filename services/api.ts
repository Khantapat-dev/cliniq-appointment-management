import { z } from "zod";

const apiErrorSchema = z.object({
  message: z.string().optional(),
  errors: z
    .record(z.string(), z.union([z.string(), z.array(z.string())]))
    .optional(),
});

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly errors?: Record<string, string | string[]>,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(endpoint, options);

  if (!response.ok) {
    const body: unknown = await response.json().catch(() => null);

    const result = apiErrorSchema.safeParse(body);

    throw new ApiError(
      result.success
        ? (result.data.message ?? "เกิดข้อผิดพลาด")
        : `API request failed (${response.status})`,
      response.status,
      result.success ? result.data.errors : undefined,
    );
  }

  return (await response.json()) as T;
}
