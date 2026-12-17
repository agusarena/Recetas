/**
 * Pantalla 2 — Resultados.
 *
 * Server Component que lee los filtros de la URL (searchParams), ejecuta el
 * motor de búsqueda en el servidor con el catálogo cacheado (`use cache`)
 * y devuelve tarjetas listas para CDN. Sin resultados, ofrece salidas útiles.
 */
import { Suspense } from "react";
import { buscarRecetas } from "@/lib/motor-busqueda";
import { calcularDegradaciones } from "@/lib/degradacion";
import { obtenerCatalogo } from "@/lib/datos";
import { supabaseConfigurado } from "@/lib/supabase";
import { validarFiltros } from "@/lib/filtros";
import { TarjetaReceta } from "@/components/resultados/TarjetaReceta";
import { AvisoConfiguracion } from "@/components/AvisoConfiguracion";
import { DisclaimerNutricional } from "@/components/Disclaimer";
import {
  HeaderResultados,
  SinResultados,
} from "@/components/resultados/subcomponentes";

export default function Page(props: PageProps<"/resultados">) {
  return (
    <Suspense fallback={<Esqueleto />}>
      <Resultados searchParams={props.searchParams} />
    </Suspense>
  );
}

function Esqueleto() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-2/3 rounded bg-crema" />
        <div className="h-24 rounded-xl bg-crema" />
        <div className="h-24 rounded-xl bg-crema" />
        <div className="h-24 rounded-xl bg-crema" />
      </div>
    </main>
  );
}

/** Aplanado de searchParams (string | string[] | undefined) a URLSearchParams. */
async function aUrlSearchParams(searchParams: PageProps<"/resultados">["searchParams"]) {
  const crudos = await searchParams;
  const params = new URLSearchParams();
  for (const [clave, valor] of Object.entries(crudos)) {
    if (Array.isArray(valor)) params.set(clave, valor.join(","));
    else if (valor != null) params.set(clave, valor);
  }
  return params;
}

async function Resultados({
  searchParams,
}: {
  searchParams: PageProps<"/resultados">["searchParams"];
}) {
  const params = await aUrlSearchParams(searchParams);
  const filtros = validarFiltros(params);

  if (!supabaseConfigurado()) {
    return (
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
        <AvisoConfiguracion />
      </main>
    );
  }

  const estado = await obtenerCatalogo();
  if (!estado.ok) {
    console.error("[resultados]", estado.detalle);
    return (
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
        <p className="border-t border-linea pt-6 text-tinta-suave">
          No pudimos cargar las recetas. Revisá tu conexión e intentá de nuevo.
        </p>
      </main>
    );
  }

  const resultados = buscarRecetas(estado.datos, filtros);
  const degradaciones =
    resultados.length === 0 ? calcularDegradaciones(estado.datos, filtros) : null;

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-12 pt-8">
      <HeaderResultados
        resultados={resultados}
        filtros={filtros}
        params={params}
      />

      {resultados.length === 0 ? (
        <SinResultados filtros={filtros} params={params} degradaciones={degradaciones} />
      ) : (
        <div className="divide-y divide-linea border-t border-linea">
          {resultados.map((resultado) => (
            <TarjetaReceta
              key={resultado.receta.id}
              resultado={resultado}
              modoIndeciso={filtros.modo_indeciso === true}
            />
          ))}
        </div>
      )}

      <div className="mt-8">
        <DisclaimerNutricional />
      </div>
    </main>
  );
}