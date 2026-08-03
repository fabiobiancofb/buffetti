export const normalizeData = (data: Record<string, unknown>) => {
  const normalizedData: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(data)) {
    if (typeof value !== 'function') {
      normalizedData[key] = value;
    }
  }

  return normalizedData;
};
