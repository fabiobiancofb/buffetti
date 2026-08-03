const deleted = new Set<string>();

export const markDeleted = (path: string): void => {
  deleted.add(path);
};

export const isDeleted = (path: string): boolean => deleted.has(path);

export const isDeletedResourceTree = (path: string): boolean => {
  for (const deletedPath of deleted) {
    if (path === deletedPath || path.startsWith(`${deletedPath}/`)) return true;
  }

  return false;
};
