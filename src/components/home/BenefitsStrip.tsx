import { BadgeCheck, CreditCard, Headphones, PiggyBank, ShieldCheck, Truck } from "lucide-react";

const STRIP_ITEMS = [
  { icon: ShieldCheck, label: "Compras 100% seguras" },
  { icon: Headphones, label: "Atención personalizada" },
  { icon: BadgeCheck, label: "Productos originales" },
  { icon: PiggyBank, label: "Ahorras dinero" },
  { icon: Truck, label: "Entregas en toda Colombia" },
  { icon: CreditCard, label: "Múltiples métodos de pago" },
];

const MARQUEE_ITEMS = [...STRIP_ITEMS, ...STRIP_ITEMS];

export default function BenefitsStrip() {
  return (
    <div className="relative z-20 w-full overflow-hidden bg-[#43ABEE] py-4 shadow-md">
      <div className="flex w-max animate-[marq_25s_linear_infinite] items-center whitespace-nowrap">
        {MARQUEE_ITEMS.map((item, i) => (
          <div key={`${item.label}-${i}`} className="flex shrink-0 items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#52b8f2] text-white shadow-sm">
              <item.icon className="h-4 w-4 stroke-[2.2]" />
            </div>
            <span className="text-sm font-semibold tracking-wide text-white lg:text-base">
              {item.label}
            </span>
            <span className="mx-4 font-bold text-white/40 select-none">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
