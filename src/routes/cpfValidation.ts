import express from 'express';
import { validateCPF } from '../utils/cpfValidator';
import { sanitizeInput } from '../middleware/security';

const router = express.Router();

router.get('/validate-cpf', sanitizeInput, (req, res) => {
  const { cpf } = req.query;
  if (typeof cpf !== 'string') {
    return res.status(400).json({ valid: false, message: 'Invalid input' });
  }
  const isValid = validateCPF(cpf);
  res.json({ valid: isValid });
});

export default router;