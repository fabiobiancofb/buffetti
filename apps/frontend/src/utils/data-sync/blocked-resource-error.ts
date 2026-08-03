export default class BlockedResourceError extends Error {
  readonly path: string;

  constructor(path: string) {
    super(`Resource temporarily blocked after a deterministic error: ${path}`);
    this.name = 'BlockedResourceError';
    this.path = path;
  }
}

export const isBlockedResourceError = (
  error: unknown,
): error is BlockedResourceError => error instanceof BlockedResourceError;
