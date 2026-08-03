import type { Me } from '@buffetti-workspace/types';

import 'express';

declare module 'express' {
  interface Request {
    user?: Me;
  }
}
