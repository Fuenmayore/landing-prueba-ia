import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-importex-purple pt-1 pb-1 md:pt-15 md:pb-[90px] lg:pb-0"
    >
      <div className="relative mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:items-stretch lg:gap-16">
        <div className="text-left lg:self-center">
          <h1 className="text-xl font-extrabold leading-[1.1] tracking-[-.025em] text-white lg:text-[50px]">
            Compra desde cualquier lugar sin complicaciones y{" "}
            <span className="text-importex-sky">aprovecha ofertas increíbles.</span>
          </h1>

          <p className="mt-[10px] max-w-[52ch] text-[21px] text-white/82">
            Te ayudamos a comprar productos en promoción desde Estados Unidos, los traemos a
            Colombia y te los entregamos de forma rápida, segura y confiable.
          </p>

          <div className="mt-[34px] mb-16 lg:mb-24">
            <a
              href="#promociones"
              className="inline-flex items-center gap-2 rounded-full bg-importex-sky px-[34px] py-[18px] text-[17px] font-bold text-importex-navy shadow-[0_16px_34px_rgba(67,171,238,.34)] transition-transform hover:-translate-y-0.5"
            >
              Ver promociones <ArrowRight className="h-[19px] w-[19px]" />
            </a>
          </div>
        </div>

        <div className="relative min-h-[520px] w-full lg:min-h-[720px]">
          <Image
            src="/hero-man.png"
            alt="Cliente feliz con sus compras de IMPORTEX"
            width={650}
            height={780}
            priority
            className="pointer-events-none absolute right-[-2%] bottom-0 z-10 w-[85%] max-w-[650px] max-h-[720px] object-contain object-bottom"
          />

          <div
            className="absolute my-1  ms-55  top-[9%] left-[45%] z-20  w-[140px] rounded-2xl bg-white p-3 shadow-xl lg:w-[158px] lg:w-[169px] [--rot:8deg] animate-[floaty_4s_ease-in-out_infinite]"
          >
            <span className="absolute top-4 left-5 z-30 rounded-full bg-[#FFC700] px-2.5 py-1 text-xs font-extrabold text-[#0D1A2D] shadow-md">
              -30%
            </span>
            <div className="relative h-[100px] w-full overflow-hidden rounded-[14px] bg-importex-mist">
              <Image src="/hero-prod-1.jpg" alt="Apple Watch Ultra" fill className="object-cover" />
            </div>
            <div className="px-1 pt-3">
              <div className="font-display text-[12px] font-bold text-importex-navy">Apple Watch Ultra</div>
              <div className="mt-1.5 flex items-baseline gap-2">
                <span className="font-display text-[15px] font-bold text-importex-blue">$799</span>
                <span className="text-sm text-[#6b7890] line-through">$1.149</span>
              </div>
            </div>
          </div>

          <div
            className="absolute my-30  ms-5 bottom-[25%] left-[5%] z-20 w-[140px] rounded-2xl bg-white p-3 shadow-xl lg:w-[158px] lg:w-[169px] [--rot:-6deg] animate-[floaty_4s_ease-in-out_infinite]"
          >
            <span className="absolute  top-4 left-5 z-30 rounded-full bg-[#FFC700] px-2.5 py-1 text-xs font-extrabold text-[#0D1A2D] shadow-md">
              -45%
            </span>
            <div className="relative h-[100px] w-full overflow-hidden rounded-[14px] bg-importex-mist">
              <Image src="/hero-prod-2.jpg" alt="Nike Air Max" fill className="object-cover" />
            </div>
            <div className="px-1 pt-3">
              <div className="font-display text-[12px] font-bold text-importex-navy">Nike Air Max</div>
              <div className="mt-1.5 flex items-baseline gap-2">
                <span className="font-display text-[15px] font-bold text-importex-blue">$120</span>
                <span className="text-sm text-[#6b7890] line-through">$210</span>
              </div>
            </div>
          </div>

          <div className="absolute left-[70%] bottom-[80px] z-20 w-max rounded-xl border border-white/20 bg-white/15 p-3 text-center text-white backdrop-blur-md animate-[floaty_5s_ease-in-out_infinite]">
            <div className="font-display text-2xl font-extrabold">+15.000</div>
            <div className="text-[12.5px] text-white/75">pedidos entregados en Colombia</div>
          </div>
        </div>
      </div>
    </section>
  );
}
