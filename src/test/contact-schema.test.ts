import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/contact-schema';
describe('Contato', () => {
 it('aceita uma mensagem completa', () => { expect(contactSchema.safeParse({name:'João',email:'joao@example.com',message:'Preciso de um sistema para minha empresa.'}).success).toBe(true); });
 it('rejeita e-mail inválido', () => { expect(contactSchema.safeParse({name:'João',email:'incorreto',message:'Preciso de um sistema.'}).success).toBe(false); });
 it('rejeita mensagem vazia', () => { expect(contactSchema.safeParse({name:'João',email:'joao@example.com',message:''}).success).toBe(false); });
});
