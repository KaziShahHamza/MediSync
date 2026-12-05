// server/types/express.d.ts

// Augments Express Request with MediSync authentication properties.
// Ensures req.userId is strongly typed across middlewares and controllers.

import "express";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}
