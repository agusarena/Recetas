"use client";

import { IconoChispa } from "@/components/iconos";

interface TipPrincipianteProps {
  tip: string | null;
}

export function TipPrincipiante({ tip }: TipPrincipianteProps) {
  if (!tip) return null;

  return (
    <section className="mb-6 border-l-2 border-verde bg-verde-tenue py-3 pl-4 pr-3">
      <h2 className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-verde">
        <IconoChispa className="h-4 w-4" />
        Tip de principiante
      </h2>
      <p className="text-sm leading-relaxed text-tinta">{tip}</p>
    </section>
  );
}