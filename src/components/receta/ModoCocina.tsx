"use client";

/**
 * Modo Cocina (Pantalla 3).
 * Client Component porque todo acá es interactivo: ajuste de porciones,
 * checkboxes de ingredientes y pasos, y arranque de cronómetros por paso.
 * 
 * Compuesto por subcomponentes en ./subcomponentes/
 */
import { useMemo, useState } from "react";
import type { RecetaConIngredientes } from "@/types";
import {
  escalarMacros,
  factorPorciones,
} from "@/lib/porciones";
import { useTimers } from "@/components/timers/TimerProvider";
import { usePreferencias } from "@/lib/use-preferencias";
import { DisclaimerNutricional } from "@/components/Disclaimer";
import { FeedbackReceta } from "@/components/receta/FeedbackReceta";
import { ModoGuiado } from "@/components/receta/ModoGuiado";
import { primerPasoPendiente } from "@/lib/guiado";
import {
  EncabezadoReceta,
  AjustadorPorciones,
  ListaIngredientes,
  ListaPasos,
  TipPrincipiante,
  SeccionMacros,
} from "@/components/receta/subcomponentes";

const PORCION_MAXIMA = 12;

export function ModoCocina({ receta }: { receta: RecetaConIngredientes }) {
  useTimers();
  usePreferencias();
  const [porciones, setPorciones] = useState(receta.porciones_base);
  const [hechoIngredientes, setHechoIngredientes] = useState<Set<string>>(new Set());
  const [hechoPasos, setHechoPasos] = useState<Set<number>>(new Set());
  const [guiadoActivo, setGuiadoActivo] = useState(false);
  const [indiceGuiado, setIndiceGuiado] = useState(0);

  const factor = factorPorciones(receta.porciones_base, porciones);
  const macrosTotales = useMemo(
    () => escalarMacros(receta.macros_generales, porciones),
    [receta.macros_generales, porciones],
  );

  function toggleIngrediente(id: string) {
    setHechoIngredientes((prev) => {
      const siguiente = new Set(prev);
      if (siguiente.has(id)) siguiente.delete(id);
      else siguiente.add(id);
      return siguiente;
    });
  }

  function togglePaso(orden: number) {
    setHechoPasos((prev) => {
      const siguiente = new Set(prev);
      if (siguiente.has(orden)) siguiente.delete(orden);
      else siguiente.add(orden);
      return siguiente;
    });
  }

  const pasos = [...receta.pasos].sort((a, b) => a.orden - b.orden);
  const pendienteGuiado = primerPasoPendiente(pasos, hechoPasos);
  const recetaTerminada = pendienteGuiado >= pasos.length;
  const retomando = pendienteGuiado > 0 && !recetaTerminada;

  function iniciarGuiado() {
    if (recetaTerminada) setHechoPasos(new Set());
    setIndiceGuiado(recetaTerminada ? 0 : pendienteGuiado);
    setGuiadoActivo(true);
  }

  function completarPasoGuiado() {
    const paso = pasos[indiceGuiado];
    if (paso) setHechoPasos((prev) => new Set(prev).add(paso.orden));
    setIndiceGuiado((i) => i + 1);
  }

  function reiniciarGuiado() {
    setHechoPasos(new Set());
    setIndiceGuiado(0);
  }

  function handlePorcionesChange(nuevoValor: number) {
    const clamped = Math.max(1, Math.min(PORCION_MAXIMA, nuevoValor));
    setPorciones(clamped);
  }

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-24 pt-8">
      <EncabezadoReceta receta={receta} />

      <AjustadorPorciones
        porcionesBase={receta.porciones_base}
        onChange={handlePorcionesChange}
      />

      {pasos.length > 0 && (
        <section className="mb-6">
          {guiadoActivo ? (
            <ModoGuiado
              titulo={receta.titulo}
              pasos={pasos}
              indice={indiceGuiado}
              onAnterior={() => setIndiceGuiado((i) => Math.max(0, i - 1))}
              onCompletar={completarPasoGuiado}
              onReiniciar={reiniciarGuiado}
              onSalir={() => setGuiadoActivo(false)}
            />
          ) : (
            <button
              type="button"
              onClick={iniciarGuiado}
              className="flex w-full items-center justify-between gap-4 rounded-xl bg-verde px-5 py-4 text-left text-sobre-acento transition-opacity hover:opacity-90"
            >
              <span className="min-w-0">
                <span className="block font-display text-xl font-semibold">
                  {retomando ? `Seguir desde el paso ${pendienteGuiado + 1}` : "Iniciar receta"}
                </span>
                <span className="mt-0.5 block text-xs opacity-90">
                  Un paso por vez: cuando terminás uno, pasás al siguiente.
                </span>
              </span>
            </button>
          )}
        </section>
      )}

      <ListaIngredientes
        receta={receta}
        factor={factor}
        hechoIngredientes={hechoIngredientes}
        onToggleIngrediente={toggleIngrediente}
      />

      <ListaPasos
        receta={receta}
        hechoPasos={hechoPasos}
        onTogglePaso={togglePaso}
      />

      <TipPrincipiante tip={receta.tip_principiante} />

      <SeccionMacros
        macrosTotales={macrosTotales}
        receta={receta}
        porciones={porciones}
      />

      <DisclaimerNutricional />
      <div className="mt-6">
        <FeedbackReceta recetaId={receta.id} />
      </div>
    </main>
  );
}

/** Exportado para pruebas: cómo se ve un timer en la UI (formato compartido). */
export function etiquetaTimerPaso(paso: number, recetaTitulo: string): string {
  return `Paso ${paso} — ${recetaTitulo}`;
}