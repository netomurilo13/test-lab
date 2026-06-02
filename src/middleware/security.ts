import { Request, Response, NextFunction } from 'express';

export function sanitizeInput(req: Request, res: Response, next: NextFunction): void {
  const { cpf } = req.query;
  if (typeof cpf === 'string') {
    req.query.cpf = cpf.replace(/[\s.-]*/gim, '');
  }
  next();
}