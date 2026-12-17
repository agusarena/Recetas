"use client";

import type { RecetaConIngredientes, RecetaIngredienteConDetalle } from "@/types";
import { escalarCantidad, formatearCantidad } from "@/lib/porciones";
import { IconoCheck } from "@/components/iconos";

interface FilaIngredienteProps {
  ri: RecetaIngredienteConDetalle;
  factor: number;
  hecha: boolean;
  onToggle: () => void;
}

function FilaIngrediente({ ri, factor, hecha, onToggle }: FilaIngredienteProps) {
  const cantidadEscalada = escalarCantidad(ri.cantidad_base, factor);

  return (
    <li className="flex items-start gap-3 py-3">
      <button
        type="button"
        role="checkbox"
        aria-checked={hecha}
        aria-label={`Marcar ${ri.ingrediente.nombre}`}
        onClick={onToggle}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors ${
          hecha
            ? "border-verde bg-verde text-sobre-acento"
            : "border-linea bg-papel text-transparent hover:border-verde"
        }`}
      >
        <IconoCheck className="h-2.5 w-2.5" />
      </button>
      <div className="min-w-0 flex-1">
        <p className={`text-sm leading-relaxed ${hecha ? "text-humo line-through" : "text-tinta"}`}>
          <span className="font-semibold">{ri.ingrediente.nombre}</span>{" "}
          <span className="font-semibold tabular-nums text-tinta-suave">
            {formatearCantidad(cantidadEscalada, ri.unidad)}
          </span>
          {ri.ingrediente.es_basico && (
            <span className="ml-2 rounded bg-crema px-1.5 py-0.5 text-[11px] font-medium text-humo">
              ya lo tenés siempre
            </span>
          )}
          {ri.es_opcional && (
            <span className="ml-2 rounded bg-verde-tenue px-1.5 py-0.5 text-[11px] font-medium text-verde">
              opcional
            </span>
          )}
        </p>
        {ri.texto_principiante && (
          <p className="mt-0.5 text-xs text-humo">{ri.texto_principiante}</p>
        )}
        {ri.reemplazo_sugerido && (
          <p className="mt-0.5 text-xs text-verde">
            Si no tenés, sirve: <strong>{ri.reemplazo_sugerido}</strong>
          </p>
        )}
      </div>
    </li>
  );
}

interface ListaIngredientesProps {
  receta: RecetaConIngredientes;
  factor: number;
  hechoIngredientes: Set<string>;
  onToggleIngrediente: (id: string) => void;
}

export function ListaIngredientes({
  receta,
  factor,
  hechoIngredientes,
  onToggleIngrediente,
}: ListaIngredientesProps) {
  return (
    <section className="mb-6">
      <h2 className="mb-3 font-display text-xl font-semibold text-tinta">Ingredientes</h2>
      <ul className="divide-y divide-linea border-y border-linea">
        {receta.ingredientes
          .slice()
          .sort(
            (a, b) =>
              Number(a.ingrediente.es_basico) - Number(b.ingrediente.es_basico) ||
              Number(b.es_opcional) - Number(a.es_opcional),
          )
          .map((ri) => (
            <FilaIngrediente
              key={ri.ingrediente_id}
              ri={ri}
              factor={factor}
              hecha={hechoIngredientes.has(ri.ingrediente_id)}
              onToggle={() => onToggleIngrediente(ri.ingrediente_id)}
            />
          ))}
      </ul>
    </section>
  );
}