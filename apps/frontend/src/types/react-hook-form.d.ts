import 'react-hook-form';
declare module 'react-hook-form' {
  export type SubmitHandler<T> = (
    data: T,
    event?: React.BaseSyntheticEvent,
  ) => Promise<Partial<T>> | Partial<T> | void | Promise<void>;
}
