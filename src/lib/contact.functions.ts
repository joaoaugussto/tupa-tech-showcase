import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "@/lib/contact-schema";
import { formatarTelefone } from "@/lib/telefone";

export const sendContact = createServerFn({ method: "POST" })
  .inputValidator(contactSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const telefone = formatarTelefone(data.phone);

    // A tabela ainda não tem coluna de telefone e só o Lovable altera o banco (AGENTS.md).
    // Por isso o WhatsApp vai no começo da mensagem e o e-mail, obrigatório lá, fica vazio.
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name: data.name,
      email: "",
      message: `WhatsApp: ${telefone}\n\n${data.message}`,
      trap: data.trap,
    });
    if (error) console.error("contact insert", error.message);

    let avisado = false;
    if (!data.trap) {
      try {
        const { notifyOwner } = await import("@lovable.dev/email-js");
        const resultado = await notifyOwner(
          {
            subject: `Novo contato: ${data.name}`,
            text: `Nome: ${data.name}\nWhatsApp: ${telefone}\nResponder agora: https://wa.me/55${data.phone}\n\n${data.message}`,
          },
          { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
        );
        console.log("owner notification", JSON.stringify(resultado));
        avisado = resultado.sent;
      } catch (e) {
        console.error("owner notification", e);
      }
    }
    // Só é falha se o contato não ficou salvo nem chegou por e-mail.
    return { ok: !error || avisado };
  });
