"use client";

import { FormEvent, useState } from "react";
import { Calculator, Check, Clock, Link2 } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const BRANDS = ["AMAZON", "NIKE", "SHEIN", "APPLE", "ADIDAS", "WALMART", "BEST BUY", "SEPHORA"];
const MARQUEE_BRANDS = [...BRANDS, ...BRANDS];

export default function PersonalShopperSection() {
  const [link, setLink] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const message = `Hola IMPORTEX, quiero cotizar este producto: ${link}`;
    setTimeout(() => window.open(getWhatsAppUrl(message), "_blank"), 600);
  };

  return (
    <section
      id="shopper"
      className="overflow-hidden bg-[linear-gradient(180deg,#43ABEE_0%,#7ec5f3_36%,#F7F8FC_100%)] py-[72px] text-center md:py-[104px]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="mx-auto max-w-[720px] text-center">
          <span className="text-[13px] font-bold tracking-[.18em] text-importex-navy uppercase">
            Personal Shopper
          </span>
          <h2 className="mt-3.5 text-[clamp(30px,4vw,46px)] font-bold text-importex-navy">
            ¿Viste algo en Amazon, Shein, Nike o cualquier tienda de USA?
          </h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-lg text-importex-navy/72">
            Cotiza y compra de forma segura sin preocuparte por aduanas ni casilleros
            complicados.
          </p>
        </div>

        <div className="my-9 overflow-hidden [-webkit-mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex w-max gap-16 animate-[marq_26s_linear_infinite]">
            {MARQUEE_BRANDS.map((brand, i) => (
              <span
                key={`${brand}-${i}`}
                className="font-display text-3xl font-extrabold tracking-[-.01em] text-importex-navy opacity-[.42] whitespace-nowrap"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-[660px] rounded-[28px] bg-white p-[34px] text-left shadow-[0_30px_70px_rgba(13,26,45,.16)]">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
              <div className="flex items-center gap-3 rounded-2xl border-[1.5px] border-[#e6eaf2] py-1.5 pr-2 pl-[18px] transition-colors focus-within:border-importex-blue">
                <Link2 className="h-5 w-5 flex-none text-[#6b7890]" />
                <input
                  type="url"
                  required
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  placeholder="Pega el link de tu producto aquí..."
                  className="flex-1 border-none bg-transparent py-3 font-sans text-base text-importex-navy outline-none"
                />
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-importex-blue px-[34px] py-[18px] text-[17px] font-bold text-white shadow-[0_16px_34px_rgba(0,98,190,.28)] transition-shadow hover:shadow-[0_22px_44px_rgba(0,98,190,.36)]"
              >
                <Calculator className="h-[19px] w-[19px]" /> Cotizar mi compra ahora
              </button>
              <p className="flex items-center justify-center gap-2 text-sm text-[#6b7890]">
                <Clock className="h-4 w-4 text-importex-blue" /> Respuesta promedio: 15 minutos
                (horario comercial)
              </p>
            </form>
          ) : (
            <div className="px-1 py-2 text-center">
              <div className="mx-auto mb-3.5 grid h-14 w-14 place-items-center rounded-full bg-[#e7f8ee] text-[#18a558]">
                <Check className="h-[30px] w-[30px]" />
              </div>
              <h4 className="text-[21px] font-bold text-importex-navy">¡Recibimos tu link!</h4>
              <p className="mt-1.5 text-[#6b7890]">
                Te enviaremos la cotización por WhatsApp en pocos minutos.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
