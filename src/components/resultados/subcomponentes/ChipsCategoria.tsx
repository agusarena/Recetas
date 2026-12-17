import Link from "next/link";

const CHIP_BASE = "rounded-md border px-3 py-1.5 text-sm font-medium transition-colors";
const CHIP_ACTIVO = "border-verde bg-verde text-sobre-acento";
const CHIP_INACTIVO =
  "border-linea bg-papel text-tinta hover:border-verde hover:text-verde";

const OPCIONES_CATEGORIA = [
  { valor: null, etiqueta: "Todo" },
  { valor: "salado", etiqueta: "Salado" },
  { valor: "dulce", etiqueta: "Dulce" },
] as const;

/** Misma búsqueda, cambiando solo el perfil de sabor. */
function urlConCategoria(params: URLSearchParams, valor: string | null): string {
  const copia = new URLSearchParams(params);
  if (valor) copia.set("categoria", valor);
  else copia.delete("categoria");
  const query = copia.toString();
  return query ? `/resultados?${query}` : "/resultados";
}

interface ChipsCategoriaProps {
  params: URLSearchParams;
  categoria: string | null;
}

export function ChipsCategoria({ params, categoria }: ChipsCategoriaProps) {
  return (
    <nav aria-label="Perfil de sabor" className="mt-3 flex flex-wrap gap-2">
      {OPCIONES_CATEGORIA.map(({ valor, etiqueta }) => {
        const activo = (categoria ?? null) === valor;
        return (
          <Link
            key={etiqueta}
            href={urlConCategoria(params, valor)}
            aria-current={activo ? "true" : undefined}
            className={`${CHIP_BASE} ${activo ? CHIP_ACTIVO : CHIP_INACTIVO}`}
          >
            {etiqueta}
          </Link>
        );
      })}
    </nav>
  );
}