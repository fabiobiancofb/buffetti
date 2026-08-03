const blocked = new Set<string>();

export const markBlocked = (path: string): void => {
  blocked.add(path);
};

export const isBlocked = (path: string): boolean => blocked.has(path);

export const isBlockedResourceTree = (path: string): boolean => {
  for (const blockedPath of blocked) {
    if (path === blockedPath || path.startsWith(`${blockedPath}/`)) {
      return true;
    }
  }

  return false;
};

export const clearBlocked = (): void => {
  blocked.clear();
};
