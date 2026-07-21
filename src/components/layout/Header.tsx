"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Package2, X } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const NAV_LINKS = [
  { href: "/#promociones", label: "Promociones" },
  { href: "/#shopper", label: "Personal Shopper" },
  { href: "/#casillero", label: "Casillero USA" },
  { href: "/#envios", label: "Envíos internacionales" },
  { href: "/#empresas", label: "Empresas" },
  { href: "/#faq", label: "FAQ" },
];

const WHATSAPP_URL = getWhatsAppUrl();

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const scrolled = !isHome || scrolledPastHero;

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolledPastHero(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-[background-color,box-shadow,padding] duration-300 ${
          scrolled
            ? "bg-white/86 py-3 shadow-[0_1px_0_rgba(13,26,45,.06)] backdrop-blur-md"
            : "py-[18px]"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-6">
          <Link href="/#top" className="flex items-center gap-2.5">
            <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[9px] bg-gradient-to-br from-importex-sky to-importex-blue text-white shadow-[0_6px_16px_rgba(0,98,190,.4)]">
              <Package2 className="h-[18px] w-[18px]" />
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`font-display text-[20px] font-extrabold tracking-[-0.01em] ${
                  scrolled ? "text-importex-navy" : "text-white"
                }`}
              >
                importex.co
              </span>
              <span
                className={`mt-1 text-[11px] font-medium ${
                  scrolled ? "text-[#6b7890]" : "text-white/70"
                }`}
              >
                Si lo quieres, lo tienes
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-4 text-sm font-semibold whitespace-nowrap md:flex lg:gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-[15px] py-[9px] text-[15px] font-semibold transition-colors ${
                  scrolled
                    ? "text-[#344256] hover:bg-importex-blue/10 hover:text-importex-blue"
                    : "text-white/86 hover:bg-white/12 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/rastrear"
              className={`hidden items-center rounded-full border px-5 py-2 text-sm font-semibold whitespace-nowrap backdrop-blur-sm transition md:inline-flex ${
                scrolled
                  ? "border-[#632c7b]/20 bg-[#632c7b]/10 text-[#632c7b] hover:bg-[#632c7b]/20"
                  : "border-white/20 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              Rastrear mi paquete
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className="hidden items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 font-bold whitespace-nowrap text-white shadow-lg transition-colors hover:bg-[#1ebd5b] md:flex"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" /> Comprar
            </a>
            <button
              type="button"
              aria-label="Menú"
              onClick={() => setDrawerOpen(true)}
              className={`p-1.5 md:hidden ${scrolled ? "text-importex-navy" : "text-white"}`}
            >
              <Menu className="h-[26px] w-[26px]" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[200] ${drawerOpen ? "block" : "hidden"}`}
      >
        <div
          onClick={closeDrawer}
          className="absolute inset-0 bg-importex-navy/50 backdrop-blur-[3px]"
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-[min(82vw,340px)] flex-col gap-1.5 bg-white p-6 shadow-[0_30px_70px_rgba(13,26,45,.16)] transition-transform duration-[350ms] ease-[cubic-bezier(.22,.61,.36,1)] ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            type="button"
            aria-label="Cerrar"
            onClick={closeDrawer}
            className="mb-2 self-end p-1.5 text-importex-navy"
          >
            <X className="h-[26px] w-[26px]" />
          </button>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeDrawer}
              className="rounded-xl px-3 py-3.5 text-[17px] font-semibold text-importex-navy hover:bg-importex-mist"
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener"
            onClick={closeDrawer}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-lg hover:bg-[#1ebd5b]"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" /> Comprar
          </a>
        </div>
      </div>
    </>
  );
}
