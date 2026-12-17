import Link from "next/link";
import type { ResultadoBusqueda } from "@/types";
import { validarFiltros } from "@/lib/filtros";
import { armarLista } from "@/lib/lista-compras";
import { IconoFlechaIzquierda } from "@/components/iconos";
import { ChipsCategoria } from "./ChipsCategoria";
import { ListaComprasGlobal } from "./ListaComprasGlobal";

const ETIQUETA_RESTRICCION = new Map([
  ["vegetariano", "Vegetariano"],
  ["vegano", "Vegano"],
  ["sin_tacc", "Sin TACC"],
  ["sin_lactosa", "Sin Lactosa"],
  ["sin_frutos_secos", "Sin Frutos Secos"],
  ["sin_huevo", "Sin Huevo"],
  ["sin_pescado", "Sin Pescado"],
]);

interface HeaderResultadosProps {
  resultados: ResultadoBusqueda[];
  filtros: ReturnType<typeof validarFiltros>;
  params: URLSearchParams;
}

export function HeaderResultados({ resultados, filtros, params }: HeaderResultadosProps) {
  const restricciones = filtros.restricciones
    .map((r) => ETIQUETA_RESTRICCION.get(r) ?? r)
    .join(", ");

  // Lista de compras de TODA la búsqueda: relaciones de los faltantes, con
  // cantidad y sección del super (armarLista agrupa por ingrediente).
  const nombresFaltantes = new Set(
    resultados.flatMap((r) => r.faltantes.map((f) => f.nombre)),
  );
  const listaCompras = armarLista(
    resultados.flatMap((r) =>
      r.receta.ingredientes.filter((ri) => nombresFaltantes.has(ri.ingrediente.nombre)),
    ),
  );

  return (
    <header className="mb-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-verde hover:underline"
      >
        <IconoFlechaIzquierda className="h-4 w-4" />
        Volver a la heladera
      </Link>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-tinta sm:text-4xl">
        {filtros.modo_indeciso ? "Tres ideas para hoy" : "Lo que podés cocinar"}
      </h1>
      <p className="mt-1.5 text-sm text-tinta-suave">
        {resultados.length === 0
          ? "Sin resultados con estos filtros."
          : `${resultados.length} receta${resultados.length === 1 ? "" : "s"}`}
        {restricciones && `, respetando: ${restricciones}`}
        {filtros.tiempo_maximo !== null && `, hasta ${filtros.tiempo_maximo} min`}
      </p>
      <ChipsCategoria params={params} categoria={filtros.categoria ?? null} />
      <ListaComprasGlobal items={listaCompras} />
    </header>
  );
}