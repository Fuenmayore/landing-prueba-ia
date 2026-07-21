export const WHATSAPP_PHONE = "573000000000";
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hola IMPORTEX, quiero comprar un producto en promoción 🙌";

export function getWhatsAppUrl(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
