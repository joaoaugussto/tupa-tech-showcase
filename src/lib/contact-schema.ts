import { z } from 'zod';
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Informe seu nome.').max(100),
  email: z.string().trim().email('Informe um e-mail válido.').max(254),
  message: z.string().trim().min(10, 'Conte um pouco mais sobre sua ideia.').max(5000),
  trap: z.string().max(200).default(''),
});
