export default class AlreadyDeletedResourceError extends Error {
  readonly path: string;

  constructor(path: string) {
    super(`Resource already deleted: ${path}`);
    this.name = 'AlreadyDeletedResourceError';
    this.path = path;
  }
}

export const isAlreadyDeletedResourceError = (
  error: unknown,
): error is AlreadyDeletedResourceError =>
  error instanceof AlreadyDeletedResourceError;
