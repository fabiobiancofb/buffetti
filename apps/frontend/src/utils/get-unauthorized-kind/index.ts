export default function getUnauthorizedKind(error: unknown) {
  let kind: 'unauthenticated' | 'token_expired' = 'unauthenticated';
  if (typeof error === 'string') {
    try {
      const body = JSON.parse(error) as { key?: string };
      if (typeof body === 'object' && body?.key === 'token_expired') {
        kind = 'token_expired';
      }
    } catch {
      // Ignore
    }
  } else if (typeof error === 'object') {
    try {
      if ((error as { key?: string })?.key === 'token_expired') {
        kind = 'token_expired';
      }
    } catch {
      // Ignore
    }
  }

  return kind;
}
