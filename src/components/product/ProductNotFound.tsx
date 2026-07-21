import Link from "next/link";
import { PackageSearch } from "lucide-react";

export default function ProductNotFound() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-32 text-center">
      <div className="mb-6 grid h-16 w-16 place-items-center rounded-full bg-importex-mist text-importex-blue">
        <PackageSearch className="h-8 w-8" />
      </div>
      <h1 className="font-display text-2xl font-bold text-[#0D1A2D]">Producto no encontrado</h1>
      <p className="mt-2 max-w-md text-slate-500">
        El producto que buscas no existe o ya no está disponible en nuestro catálogo.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-importex-blue px-6 py-3 font-semibold text-white shadow-md transition hover:bg-[#00509e]"
      >
        Volver al inicio
      </Link>
    </section>
  );
}
