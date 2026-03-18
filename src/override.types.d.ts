import express = require('express');
import T = require('@t');

declare module 'express' {
  interface Request {
    /**
     * The user authenticated for this request, if any.
     */
    user?: T.Me;
  }
}
