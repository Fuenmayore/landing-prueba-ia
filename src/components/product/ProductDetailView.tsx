"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Minus, Plus, QrCode } from "lucide-react";
import type { ProductDetails } from "@/data/importex-data";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const COLOR_NAMES: Record<string, string> = {
  "#0D1A2D": "Titanio Negro",
  "#D1C4B7": "Beige Arena",
  "#E5E5E5": "Gris Claro",
};

const ACCORDION_ITEMS = [
  {
    key: "shipping-time",
    title: "Tiempos de envío",
    content:
      "Entre 8 y 15 días hábiles desde que se confirma tu compra, dependiendo de la tienda de origen en Estados Unidos y tu ciudad de entrega en Colombia.",
  },
  {
    key: "shipping-by",
    title: "Envío realizado por",
    content:
      "IMPORTEX gestiona el envío internacional y la entrega final en Colombia, con seguimiento en cada etapa del proceso de importación.",
  },
];

const SECONDARY_VARIANT_BY_CATEGORY: Record<
  string,
  { key: keyof ProductDetails; label: string }
> = {
  sneakers: { key: "sizes", label: "Talla" },
  moda: { key: "sizes", label: "Talla" },
  tecnologia: { key: "storage", label: "Almacenamiento" },
  hogar: { key: "capacity", label: "Capacidad" },
  belleza: { key: "volume", label: "Contenido" },
};

export default function ProductDetailView({ product }: { product: ProductDetails }) {
  const [selectedThumbnail, setSelectedThumbnail] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openSection, setOpenSection] = useState<string | null>(null);

  const imageSrc = `/products/${product.id}.jpg`;
  const activeColor = product.colors[selectedColor];
  const colorLabel = COLOR_NAMES[activeColor] ?? activeColor;
  const hasColors = product.colors.length > 0;

  const variantConfig = SECONDARY_VARIANT_BY_CATEGORY[product.cat];
  const variantOptions = variantConfig ? (product[variantConfig.key] as string[] | undefined) : undefined;
  const hasVariant = Boolean(variantOptions && variantOptions.length > 0);

  const messageParts = [
    `Hola IMPORTEX, me interesa: ${product.name}`,
    hasColors ? `Color: ${colorLabel}` : null,
    hasVariant ? `${variantConfig!.label}: ${variantOptions![selectedVariant]}` : null,
    `Cantidad: ${quantity}`,
  ].filter(Boolean);

  const whatsappUrl = getWhatsAppUrl(`${messageParts.join(" — ")} 🛒`);

  return (
    <>
      <div className="mx-auto max-w-7xl px-6 pt-28 pb-28">
        <p className="mb-8 text-sm font-medium text-slate-500">
          <Link href="/" className="hover:text-importex-blue">
            Inicio
          </Link>{" "}
          / <span>{product.catLabel}</span> / <span className="text-importex-navy">{product.name}</span>
        </p>

        <div className="mb-24 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="flex gap-4 lg:col-span-7">
            <div className="flex shrink-0 flex-col gap-3">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedThumbnail(i)}
                  className={`flex h-16 w-16 items-center justify-center rounded-xl border p-1 ${
                    selectedThumbnail === i ? "border-importex-blue" : "border-slate-200"
                  } cursor-pointer bg-[#F7F8FC]`}
                >
                  <div className="relative h-full w-full">
                    <Image src={imageSrc} alt={`${product.name} miniatura ${i + 1}`} fill className="object-contain" />
                  </div>
                </button>
              ))}
            </div>

            <div className="relative flex h-[500px] flex-1 items-center justify-center overflow-hidden rounded-[32px] border border-slate-100 bg-[#F7F8FC] p-8 shadow-sm">
              <span className="absolute top-6 left-6 rounded-full bg-[#FFC700] px-3.5 py-1.5 text-sm font-extrabold text-[#0D1A2D] shadow-sm">
                {product.disc}
              </span>
              <Image src={imageSrc} alt={product.name} fill className="object-contain" priority />
            </div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            <span className="mb-2 text-xs font-bold tracking-wider text-[#0062BE] uppercase">
              Nuevo · {product.salesCount}
            </span>
            <h1 className="mb-2 font-display text-3xl font-bold text-[#0D1A2D] lg:text-4xl">
              {product.name}
            </h1>
            <p className="mb-6 font-mono text-xs text-slate-400">
              SKU: {product.sku} · Cód. barras: {product.barcode}
            </p>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-[#0062BE] lg:text-4xl">{product.now}</span>
              <span className="text-lg text-slate-400 line-through">{product.was}</span>
            </div>

            <p className="my-6 text-sm leading-relaxed text-slate-600 md:text-base">
              {product.description}
            </p>

            {hasColors && (
              <div>
                <p className="text-sm font-semibold text-importex-navy">Color — {colorLabel}</p>
                <div className="mt-3 flex gap-3">
                  {product.colors.map((color, i) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(i)}
                      aria-label={COLOR_NAMES[color] ?? color}
                      style={{ backgroundColor: color }}
                      className={`h-8 w-8 cursor-pointer rounded-full border-2 border-slate-300 outline-none transition ${
                        i === selectedColor ? "ring-2 ring-[#0062BE] ring-offset-2" : ""
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {hasVariant && (
              <div className={hasColors ? "mt-6" : ""}>
                <p className="text-sm font-semibold text-importex-navy">
                  {variantConfig!.label} — {variantOptions![selectedVariant]}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {variantOptions!.map((option, i) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedVariant(i)}
                      className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                        i === selectedVariant
                          ? "border-[#0062BE] bg-[#0062BE] text-white"
                          : "border-slate-200 text-slate-600 hover:border-[#0062BE] hover:text-[#0062BE]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {ACCORDION_ITEMS.map((item) => {
                const isOpen = openSection === item.key;
                return (
                  <div key={item.key}>
                    <button
                      type="button"
                      onClick={() => setOpenSection(isOpen ? null : item.key)}
                      className="flex w-full cursor-pointer items-center justify-between py-4 text-left font-semibold text-[#0D1A2D]"
                    >
                      {item.title}
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm leading-relaxed text-slate-600">{item.content}</p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex w-28 shrink-0 items-center justify-between rounded-xl border border-slate-200 px-3 py-2">
                <button
                  type="button"
                  aria-label="Disminuir cantidad"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="cursor-pointer text-importex-navy"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-semibold text-importex-navy">{quantity}</span>
                <button
                  type="button"
                  aria-label="Aumentar cantidad"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="cursor-pointer text-importex-navy"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 font-bold text-white shadow-lg transition duration-200 hover:bg-[#1ebd5b]"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" /> Comprar por WhatsApp
              </a>
            </div>
            <p className="mt-3 text-center text-xs text-slate-400">
              Te respondemos en ~15 min · Pago seguro · Envío a toda Colombia
            </p>
          </div>
        </div>
      </div>

      <div className="fixed right-0 bottom-0 left-0 z-50 border-t border-slate-200 bg-white px-6 py-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <span className="hidden text-base font-bold text-slate-800 sm:block">{product.name}</span>
          <div className="flex flex-1 items-center justify-end gap-4 sm:flex-none">
            <div className="text-right">
              <div className="text-xl font-extrabold text-[#0062BE]">{product.now}</div>
              <div className="text-xs text-slate-400">
                Antes {product.was} · Precio final sujeto a disponibilidad
              </div>
            </div>
            <button
              type="button"
              className="flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#0062BE] px-6 py-3 font-bold text-white shadow-md transition hover:bg-[#00509e]"
            >
              <QrCode className="h-[18px] w-[18px]" /> Pagar por QR Bold
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
