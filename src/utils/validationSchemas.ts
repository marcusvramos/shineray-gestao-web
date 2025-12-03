import { z } from 'zod';

export const emailSchema = z.string().min(1, 'Informe seu e-mail').email('E-mail inválido');

export const passwordSchema = z.string().min(6, 'Mínimo de 6 caracteres');

export const validatePasswordMatch = (data: { password: string; confirm: string }) =>
  data.password === data.confirm;

export const passwordMismatchError = {
  message: 'As senhas não coincidem',
  path: ['confirm'] as const,
};
