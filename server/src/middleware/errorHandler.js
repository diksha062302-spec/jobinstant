import { request } from 'express';

export const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Server Error',
    technical: process.env.NODE_ENV === 'production' ? 'Not available in production' : err.stack
  });
};