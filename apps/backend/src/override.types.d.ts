import express = require('express');
import type { Me } from '@buffetti-workspace/types';

declare module 'express' {
  interface Request {
    /**
     * The user authenticated for this request, if any.
     */
    user?: Me;
  }
}
