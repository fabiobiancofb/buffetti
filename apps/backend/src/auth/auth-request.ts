import type { Me } from '@buffetti-workspace/types';
import type { Request } from 'express';

export interface AuthRequest extends Request {
  /**
   * The user authenticated for this request.
   */
  user: Me;
}
