"use client";

import Link from "next/link";
import type { RecetaConIngredientes } from "@/types";
import { formatearMinutos } from "@/lib/porciones";
import { usePreferencias } from "@/lib/use-preferencias";
import { BotonFavorito } from "@/components/BotonFavorito";
import { PlaceholderImagen } from "@/components/PlaceholderImagen";
import { creditoDeFoto } from "@/lib/creditos-fotos";
import {
  IconoCheck,
  IconoChispa,
  IconoFlechaIzquierda,
  IconoReloj,
} from "@/components/iconos";

interface EncabezadoRecetaProps {
  receta: RecetaConIngredientes;
}

export function EncabezadoReceta({ receta }: EncabezadoRecetaProps) {
  const { preferencias, hidratado, marcarCocinada, quitarCocinada } = usePreferencias();
  const ultimaBusqueda = hidratado ? preferencias.ultima_busqueda : null;
  const volverHref = ultimaBusqueda ? `/resultados?${ultimaBusqueda}` : "/";
  const volverTexto = ultimaBusqueda ? "Volver a resultados" : "Volver a la heladera";
  const yaCocinada = hidratado && preferencias.cocinadas.some((r) => r.receta_id === receta.id);
  const credito = creditoDeFoto(receta.id);

  return (
    <header className="mb-6">
      <Link
        href={volverHref}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-verde hover:underline"
      >
        <IconoFlechaIzquierda className="h-4 w-4" />
        {volverTexto}
      </Link>

      <div className="mt-4 flex gap-4">
        <PlaceholderImagen
          titulo={receta.titulo}
          url={receta.imagen_url}
          categoria={receta.categoria}
          className="h-20 w-20 shrink-0 rounded-xl sm:h-24 sm:w-24"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-tinta sm:text-4xl">
              {receta.titulo}
            </h1>
            <BotonFavorito recetaId={receta.id} />
          </div>
          <p className="mt-1 text-sm text-tinta-suave">{receta.descripcion_corta}</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-humo">
            <span className="inline-flex items-center gap-1.5">
              <IconoReloj className="h-3.5 w-3.5" />
              {formatearMinutos(receta.tiempo_minutos)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <IconoChispa className="h-3.5 w-3.5" />
              {receta.dificultad === "cero_cocina" ? "Cero cocina" : "Fácil"}
            </span>
          </p>
        </div>
      </div>
      <button
        type="button"
        aria-pressed={yaCocinada}
        onClick={() =>
          yaCocinada ? quitarCocinada(receta.id) : marcarCocinada(receta.id)
        }
        className={`mt-4 inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold transition-colors ${
          yaCocinada
            ? "border-verde bg-verde-tenue text-verde"
            : "border-linea bg-papel text-tinta-suave hover:border-verde hover:text-verde"
        }`}
      >
        <IconoCheck className="h-4 w-4" />
        {yaCocinada ? "Cocinada · quitar del historial" : "La cociné"}
      </button>
      {receta.imagen_url && credito && (
        <p className="mt-3 text-xs text-humo">
          Foto: {credito.autor} ·{" "}
          <a
            href={credito.pagina}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-verde"
          >
            Wikimedia Commons
          </a>{" "}
          · {credito.licencia}
        </p>
      )}
    </header>
  );
}