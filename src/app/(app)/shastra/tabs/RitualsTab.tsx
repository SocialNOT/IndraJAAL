"use client";

import { Card } from "@/components/ui/card";

const rituals = [
  {
    id: "sandhya",
    name: "Sandhyāvandanam",
    type: "Vedic daily practice",
    purpose: "Daily alignment with light, time and awareness.",
    note: "Traditionally performed at sunrise, noon and sunset."
  },
  {
    id: "agnihotra",
    name: "Agnihotra",
    type: "Fire offering",
    purpose: "Symbolically offering into fire what is to be transformed.",
    note: "Interpretations differ across traditions; this is a conceptual overview."
  }
];

export function RitualsTab() {
  return (
    <div className="space-y-3 pb-4">
      {rituals.map((r) => (
        <Card key={r.id} className="p-3 space-y-1">
          <h3 className="text-sm font-semibold">{r.name}</h3>
          <p className="text-[11px] inline-flex rounded-full bg-muted px-2 py-0.5 uppercase tracking-wide">
            {r.type}
          </p>
          <p className="text-xs text-muted-foreground">{r.purpose}</p>
          <p className="text-[11px] text-amber-700 dark:text-amber-300">{r.note}</p>
        </Card>
      ))}

      <p className="pt-1 text-[10px] text-muted-foreground">
        Rituals here are described for cultural and philosophical understanding, not as performance instructions.
      </p>
    </div>
  );
}