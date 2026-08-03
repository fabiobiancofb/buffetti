export type RequiredKeys<T> = {
  // oxlint-disable-next-line typescript/ban-types
  [K in keyof T]-?: {} extends Pick<T, K> ? never : K;
}[keyof T];
export type HasRequiredKeys<T> = RequiredKeys<T> extends never ? false : true;

export type ExtractArrayItem<T> = T extends (infer Item)[] ? Item : T;
