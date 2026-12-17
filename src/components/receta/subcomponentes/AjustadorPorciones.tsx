"use client";

import { useState } from "react";

const PORCION_MAXIMA = 12;

interface AjustadorPorcionesProps {
  porcionesBase: number;
  onChange: (porciones: number) => void;
}

export function AjustadorPorciones({ porcionesBase, onChange }: AjustadorPorcionesProps) {
  const [porciones, setPorciones] = useState(porcionesBase);

  function handleChange(nuevoValor: number) {
    const clamped = Math.max(1, Math.min(PORCION_MAXIMA, nuevoValor));
    setPorciones(clamped);
    onChange(clamped);
  }

  return (
    <section className="mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-linea py-4">
      <div>
        <span className="block font-semibold text-tinta">Porciones</span>
        <span className="text-xs text-humo">
          Recalcula ingredientes y macros automáticamente
        </span>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Una porción menos"
          onClick={() => handleChange(porciones - 1)}
          disabled={porciones <= 1}
          className="h-10 w-10 rounded-lg border border-linea bg-papel text-xl font-semibold text-tinta transition-colors hover:border-verde hover:text-verde disabled:opacity-40 disabled:hover:border-linea disabled:hover:text-tinta"
        >
          −
        </button>
        <span className="w-8 text-center font-display text-2xl font-semibold tabular-nums text-tinta">
          {porciones}
        </span>
        <button
          type="button"
          aria-label="Una porción más"
          onClick={() => handleChange(porciones + 1)}
          disabled={porciones >= PORCION_MAXIMA}
          className="h-10 w-10 rounded-lg border border-linea bg-papel text-xl font-semibold text-tinta transition-colors hover:border-verde hover:text-verde disabled:opacity-40 disabled:hover:border-linea disabled:hover:text-tinta"
        >
          +
        </button>
      </div>
    </section>
  );
}