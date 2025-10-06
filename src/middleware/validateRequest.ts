import { Request, Response, NextFunction } from 'express';

export interface ValidationError {
  field: string;
  message: string;
}

export class ValidationError extends Error {
  public errors: ValidationError[];

  constructor(errors: ValidationError[]) {
    super('Validation failed');
    this.name = 'ValidationError';
    this.errors = errors;
  }
}

export const validateRequest = (req: Request, res: Response, next: NextFunction): void => {
  
  
  
   
  if ((req.method === 'POST' || req.method === 'PUT') && !req.body) {
    res.status(400).json({
      success: false,
      message: 'Request body is required'
    });
    return;
  }

  next();
};

export const validateProductId = (req: Request, res: Response, next: NextFunction): void => {
  const { id } = req.params;
  
  if (!id) {
    res.status(400).json({
      success: false,
      message: 'Product ID is required'
    });
    return;
  }

  
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(id)) {
    res.status(400).json({
      success: false,
      message: 'Invalid product ID format'
    });
    return;
  }

  next();
};

export const errorHandler = (error: Error, req: Request, res: Response, next: NextFunction): void => {
  console.error('Error:', error);

  if (error instanceof ValidationError) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: error.errors
    });
    return;
  }

  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
};

export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found`
  });
};
