"use client";

import type { RecetaConIngredientes } from "@/types";
import { useTimers } from "@/components/timers/TimerProvider";
import { formatearTiempo } from "@/lib/porciones";
import { IconoCheck, IconoReloj } from "@/components/iconos";

interface ListaPasosProps {
  receta: RecetaConIngredientes;
  hechoPasos: Set<number>;
  onTogglePaso: (orden: number) => void;
}

export function ListaPasos({ receta, hechoPasos, onTogglePaso }: ListaPasosProps) {
  const { iniciar } = useTimers();

  const pasos = [...receta.pasos].sort((a, b) => a.orden - b.orden);
  const progresoPasos = pasos.length > 0 ? Math.round((hechoPasos.size / pasos.length) * 100) : 0;

  return (
    <section className="mb-6">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-xl font-semibold text-tinta">Paso a paso</h2>
        {pasos.length > 0 && (
          <span className="text-xs font-medium text-humo">
            {hechoPasos.size} de {pasos.length} pasos ({progresoPasos}%)
          </span>
        )}
      </div>
      <ol className="space-y-3">
        {pasos.map((paso) => (
          <li
            key={paso.orden}
            className={`flex items-start gap-3 rounded-lg p-2 transition-colors ${
              hechoPasos.has(paso.orden) ? "bg-verde-tenue" : ""
            }`}
          >
            <button
              type="button"
              role="checkbox"
              aria-checked={hechoPasos.has(paso.orden)}
              aria-label={`Marcar paso ${paso.orden}`}
              onClick={() => onTogglePaso(paso.orden)}
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                hechoPasos.has(paso.orden)
                  ? "border-verde bg-verde text-sobre-acento"
                  : "border-linea bg-papel text-transparent hover:border-verde"
              }`}
            >
              <IconoCheck className="h-3 w-3" />
            </button>
            <div className="min-w-0 flex-1">
              <p
                className={`text-sm leading-relaxed ${
                  hechoPasos.has(paso.orden) ? "text-humo line-through" : "text-tinta"
                }`}
              >
                <span className="mr-1 font-semibold">{paso.orden}.</span>
                {paso.texto}
              </p>
              {paso.tiempo_segundos !== null && (
                <button
                  type="button"
                  onClick={() =>
                    iniciar(`Paso ${paso.orden} — ${receta.titulo}`, paso.tiempo_segundos as number)
                  }
                  className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-tomate bg-papel px-3 py-1 text-xs font-semibold text-tomate transition-colors hover:bg-tomate-tenue"
                >
                  <IconoReloj className="h-3.5 w-3.5" />
                  Cronómetro de {formatearTiempo(paso.tiempo_segundos)}
                </button>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}