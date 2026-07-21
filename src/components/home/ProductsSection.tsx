"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { products } from "@/data/importex-data";

const FILTERS = [
  { key: "all", label: "Todo" },
  { key: "tecnologia", label: "Tecnología" },
  { key: "sneakers", label: "Sneakers" },
  { key: "moda", label: "Moda" },
  { key: "belleza", label: "Belleza" },
  { key: "hogar", label: "Hogar" },
];

const PAGE_SIZE = 12;

export default function ProductsSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts =
    activeFilter === "all" ? products : products.filter((p) => p.cat === activeFilter);

  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);

  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleFilterChange = (key: string) => {
    setActiveFilter(key);
    setCurrentPage(1);
  };

  return (
    <section id="promociones" className="bg-importex-mist py-[72px] md:py-[104px]">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <h2 className="mb-8 text-center font-display text-3xl font-bold text-[#0D1A2D] lg:text-4xl">
          Encuentra y compra productos a precios insuperables
        </h2>

        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5 md:mb-14 md:gap-3">
          {FILTERS.map((filter) => (
            <button
              key={filter.key}
              type="button"
              onClick={() => handleFilterChange(filter.key)}
              className={
                activeFilter === filter.key
                  ? "scale-105 cursor-default rounded-full bg-[#0062BE] px-6 py-2.5 font-semibold text-white shadow-md shadow-[#0062BE]/25 transition-all duration-200"
                  : "cursor-pointer rounded-full border border-slate-200 bg-white px-6 py-2.5 font-medium text-slate-600 transition-all duration-200 hover:border-[#0062BE] hover:text-[#0062BE] hover:shadow-sm"
              }
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col rounded-[24px] border border-slate-100 bg-white p-4 shadow-[0_4px_20px_rgba(13,26,45,0.04)] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(13,26,45,0.1)] md:p-5"
            >
              <div className="relative mb-4 flex h-[230px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F7F8FC]">
                <span className="absolute top-3 left-3 z-10 rounded-full bg-[#FFC700] px-3 py-1 text-xs font-extrabold text-[#0D1A2D] shadow-sm">
                  {product.disc}
                </span>
                <Image
                  src={`/products/${product.id}.jpg`}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col">
                <h3 className="mb-1.5 line-clamp-1 font-display text-lg font-bold text-[#0D1A2D]">
                  {product.name}
                </h3>
                <div className="mb-5 flex items-baseline gap-2.5">
                  <span className="text-xl font-extrabold tracking-tight text-[#0062BE] md:text-2xl">
                    {product.now}
                  </span>
                  <span className="text-sm font-medium text-slate-400 line-through">
                    {product.was}
                  </span>
                </div>
                <Link
                  href={`/producto/${product.id}`}
                  className="mt-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0D1A2D] px-4 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#1a2e4c]"
                >
                  <ShoppingBag className="h-4 w-4" /> Lo quiero
                </Link>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-label={`Página ${page}`}
                className={
                  page === currentPage
                    ? "flex h-10 w-10 items-center justify-center rounded-full bg-[#0062BE] font-bold text-white shadow"
                    : "flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white font-semibold text-gray-600 hover:bg-gray-50"
                }
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
