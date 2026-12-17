"use client";

import type { Macros } from "@/types";

interface DatoMacroProps {
  etiqueta: string;
  valor: number;
}

function DatoMacro({ etiqueta, valor }: DatoMacroProps) {
  return (
    <div className="bg-papel p-3">
      <span className="block font-display text-2xl font-semibold tabular-nums text-tinta">
        {valor}
      </span>
      <span className="text-xs text-humo">{etiqueta}</span>
    </div>
  );
}

interface SeccionMacrosProps {
  macrosTotales: Macros;
  receta: { macros_generales: Macros; porciones_base: number };
  porciones: number;
}

export function SeccionMacros({ macrosTotales, receta, porciones }: SeccionMacrosProps) {
  return (
    <section className="mb-6">
      <h2 className="mb-3 font-display text-xl font-semibold text-tinta">Valores orientativos</h2>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-linea bg-linea text-center text-sm sm:grid-cols-4">
        <DatoMacro etiqueta="kcal" valor={macrosTotales.calorias} />
        <DatoMacro etiqueta="g proteínas" valor={macrosTotales.proteinas} />
        <DatoMacro etiqueta="g carbohidratos" valor={macrosTotales.carbohidratos} />
        <DatoMacro etiqueta="g grasas" valor={macrosTotales.grasas} />
      </div>
      <p className="mt-2 text-xs text-humo">
        Perfil: {receta.macros_generales.perfil || "—"}, para {porciones}{" "}
        {porciones === 1 ? "porción" : "porciones"}
      </p>
    </section>
  );
}