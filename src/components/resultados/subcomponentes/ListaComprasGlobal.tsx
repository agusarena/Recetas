import { BotonListaCompras } from "@/components/resultados/BotonListaCompras";
import type { ItemLista } from "@/lib/lista-compras";

interface ListaComprasGlobalProps {
  items: ItemLista[];
}

export function ListaComprasGlobal({ items }: ListaComprasGlobalProps) {
  if (items.length === 0) return null;

  return (
    <div className="mt-3">
      <BotonListaCompras
        items={items}
        titulo="Todo lo que falta para estas recetas"
      />
    </div>
  );
}