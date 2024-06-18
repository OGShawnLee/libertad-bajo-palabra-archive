type Result<Data, Error> = {
  failed: true,
  error: Error;
} | {
  failed: false,
  data: Data;
}

export async function useAwait<Data, Error>(
  fn: () => Promise<Data>
): Promise<Result<Data, Error>> {
  try {
    const data = await fn();
    return { failed: false, data };
  } catch (error) {
    return { failed: true, error: error as Error };
  }
}

export function isNullish(value: any): value is null | undefined {
  return value === null || value === undefined;
}