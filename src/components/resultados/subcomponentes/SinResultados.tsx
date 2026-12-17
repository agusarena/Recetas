import Link from "next/link";
import { validarFiltros } from "@/lib/filtros";
import type { Degradaciones } from "@/lib/degradacion";

interface OpcionSalida {
  href: string;
  titulo: string;
  detalle: string;
}

/** URL de resultados eliminando los parámetros indicados. */
function urlSin(params: URLSearchParams, claves: string[]): string {
  const copia = new URLSearchParams(params);
  for (const clave of claves) copia.delete(clave);
  const query = copia.toString();
  return query ? `/resultados?${query}` : "/resultados";
}

/** URL sumando un ingrediente al pantry marcado. */
function urlConIngrediente(params: URLSearchParams, id: string): string {
  const copia = new URLSearchParams(params);
  const actuales = (copia.get("ingredientes") ?? "").split(",").filter(Boolean);
  copia.set("ingredientes", [...actuales, id].join(","));
  return `/resultados?${copia.toString()}`;
}

/** URL del modo "Sorprendeme": conserva restricciones y tiempo, ignora pantry. */
function urlIndeciso(params: URLSearchParams): string {
  const copia = new URLSearchParams(params);
  copia.set("modo", "indeciso");
  copia.set("semilla", "0");
  return `/resultados?${copia.toString()}`;
}

interface SinResultadosProps {
  filtros: ReturnType<typeof validarFiltros>;
  params: URLSearchParams;
  degradaciones: Degradaciones | null;
}

export function SinResultados({ filtros, params, degradaciones }: SinResultadosProps) {
  const opciones: OpcionSalida[] = [];
  if (degradaciones) {
    if (degradaciones.sinTiempo) {
      opciones.push({
        href: urlSin(params, ["tiempo"]),
        titulo: "Cocinar sin límite de tiempo",
        detalle: `+${degradaciones.sinTiempo} receta${degradaciones.sinTiempo === 1 ? "" : "s"}`,
      });
    }
    if (degradaciones.sinSabor) {
      opciones.push({
        href: urlSin(params, ["categoria"]),
        titulo: "Quitar el filtro de sabor",
        detalle: `+${degradaciones.sinSabor} receta${degradaciones.sinSabor === 1 ? "" : "s"}`,
      });
    }
    if (degradaciones.sinAmbos) {
      opciones.push({
        href: urlSin(params, ["tiempo", "categoria"]),
        titulo: "Sin límite de tiempo ni filtro de sabor",
        detalle: `+${degradaciones.sinAmbos} receta${degradaciones.sinAmbos === 1 ? "" : "s"}`,
      });
    }
    for (const compra of degradaciones.compras) {
      opciones.push({
        href: urlConIngrediente(params, compra.id),
        titulo: `Si comprás ${compra.nombre.toLowerCase()}`,
        detalle: `+${compra.recetas} receta${compra.recetas === 1 ? "" : "s"}`,
      });
    }
  }

  return (
    <div className="border-t border-linea pt-6">
      <p className="font-semibold text-tinta">
        {filtros.ingredientes.length > 0
          ? "Ninguna receta usa lo que marcaste con estos filtros."
          : "No encontré recetas con estos filtros."}
      </p>
      {opciones.length > 0 ? (
        <>
          <p className="mt-1 text-sm text-tinta-suave">Pero hay salidas:</p>
          <ul className="mt-4 space-y-2">
            {opciones.map((opcion) => (
              <li key={opcion.href + opcion.titulo}>
                <Link
                  href={opcion.href}
                  className="flex items-center justify-between gap-3 rounded-xl border border-linea bg-papel px-4 py-3 transition-colors hover:border-verde"
                >
                  <span className="font-medium text-tinta">{opcion.titulo}</span>
                  <span className="shrink-0 text-sm font-semibold text-verde">
                    {opcion.detalle}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-1 text-sm text-tinta-suave">
          Volvé a{" "}
          <Link href="/" className="font-semibold text-verde hover:underline">
            marcar ingredientes
          </Link>{" "}
          o revisá las restricciones elegidas.
        </p>
      )}
      <p className="mt-6 text-sm text-tinta-suave">
        ¿Nada te convence? Dejanos elegir por vos:{" "}
        <Link
          href={urlIndeciso(params)}
          className="font-semibold text-verde hover:underline"
        >
          Sorprendeme
        </Link>
      </p>
    </div>
  );
}