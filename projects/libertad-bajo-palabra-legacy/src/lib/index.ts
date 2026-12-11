type Result<Data, Error> = {
  failed: true,
  error: Error
} | {
  failed: false,
  data: Data
}

export async function useAwait<Data, Error>(fn: () => Promise<Data>) {
  try {
    return { failed: false, data: await fn() } as Result<Data, Error>
  } catch (error) {
    return { failed: true, error } as Result<Data, Error>
  }
}

export const formatter = new Intl.DateTimeFormat('es-MX', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
})

export function getKeysOf<T extends object>(object: T) {
  return Object.keys(object) as (keyof T)[];
}

export function getEntriesOf<T extends object>(object: T) {
  return Object.entries(object) as [keyof T, T[keyof T]][];
}
