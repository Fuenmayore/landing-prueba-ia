import { MapPin, Mail, MessageCircle, Package2 } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const WHATSAPP_URL = getWhatsAppUrl();

/* lucide-react dropped brand glyphs; these mirror the original data-lucide
   "instagram" / "facebook" strokes so the footer keeps its icon style. */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#0a1422] px-6 pt-[72px] pb-8 text-white/70">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-4 md:[grid-template-columns:1.6fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="mb-4 flex items-center gap-[9px] font-display text-[23px] font-extrabold text-white">
              <span className="grid h-[30px] w-[30px] place-items-center rounded-[9px] bg-gradient-to-br from-importex-sky to-importex-blue text-white shadow-[0_6px_16px_rgba(0,98,190,.4)]">
                <Package2 className="h-[17px] w-[17px]" />
              </span>
              IMPORTEX
            </a>
            <p className="max-w-[34ch] text-[15px] leading-[1.7]">
              Compras en USA, personal shopper, casillero e importaciones para Colombia.
            </p>
            <div className="mt-2 flex gap-2.5">
              <a
                href="#"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/8 transition-colors hover:bg-importex-blue"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/8 transition-colors hover:bg-importex-blue"
              >
                <FacebookIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/8 transition-colors hover:bg-importex-blue"
              >
                <MessageCircle className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div>
            <h5 className="mb-[18px] font-display text-[15px] font-bold tracking-[.02em] text-white">Servicios</h5>
            <ul className="flex flex-col gap-3">
              <li><a href="#promociones" className="text-[15px] text-importex-mist/82 hover:text-importex-sky hover:opacity-100">Promociones</a></li>
              <li><a href="#shopper" className="text-[15px] text-importex-mist/82 hover:text-importex-sky hover:opacity-100">Personal Shopper</a></li>
              <li><a href="#casillero" className="text-[15px] text-importex-mist/82 hover:text-importex-sky hover:opacity-100">Casillero USA</a></li>
              <li><a href="#empresas" className="text-[15px] text-importex-mist/82 hover:text-importex-sky hover:opacity-100">Importación y exportación</a></li>
            </ul>
          </div>

          <div>
            <h5 className="mb-[18px] font-display text-[15px] font-bold tracking-[.02em] text-white">Ayuda</h5>
            <ul className="flex flex-col gap-3">
              <li><a href="#faq" className="text-[15px] text-importex-mist/82 hover:text-importex-sky hover:opacity-100">Preguntas frecuentes</a></li>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener" className="text-[15px] text-importex-mist/82 hover:text-importex-sky hover:opacity-100">Cotizar un producto</a></li>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener" className="text-[15px] text-importex-mist/82 hover:text-importex-sky hover:opacity-100">Seguimiento de pedido</a></li>
            </ul>
          </div>

          <div>
            <h5 className="mb-[18px] font-display text-[15px] font-bold tracking-[.02em] text-white">Contacto</h5>
            <ul className="flex flex-col gap-3">
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="flex items-center gap-2.5 text-[15px]">
                  <MessageCircle className="h-[17px] w-[17px] text-importex-sky" /> WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:hola@importex.co" className="flex items-center gap-2.5 text-[15px]">
                  <Mail className="h-[17px] w-[17px] text-importex-sky" /> hola@importex.co
                </a>
              </li>
              <li>
                <span className="flex items-center gap-2.5 text-[15px]">
                  <MapPin className="h-[17px] w-[17px] text-importex-sky" /> Bogotá · Miami
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-7 text-sm">
          <span>© 2026 IMPORTEX. Todos los derechos reservados.</span>
          <div className="flex gap-[22px]">
            <a href="#" className="text-importex-mist/70">Términos</a>
            <a href="#" className="text-importex-mist/70">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
