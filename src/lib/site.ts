/** Dados públicos da Tupã Tech usados em mais de um lugar do site. */
export const EMAIL = "tupatech2@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/tupasolutions";
export const WHATSAPP_NUMERO = "5517996433083";

/** Endereço público do site. Com domínio próprio, defina VITE_SITE_URL. */
export const SITE_URL: string = (
  import.meta.env["VITE_SITE_URL"] ?? "https://tupa-tech-showcase.lovable.app"
).replace(/\/$/, "");

export const whatsapp = (texto: string) =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;

export const reais = (valor: number, centavos = false) =>
  valor
    .toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: centavos ? 2 : 0,
      maximumFractionDigits: centavos ? 2 : 0,
    })
    .replace(/\u00a0/g, " ");
