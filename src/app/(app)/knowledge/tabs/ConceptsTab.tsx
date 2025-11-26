"use client";

import { Card } from "@/components/ui/card";

export function ConceptsTab() {
  const concepts = [
    "Dharma",
    "Atman",
    "Brahman",
    "Karma",
    "Prana",
    "Samsara",
    "Moksha",
    "Gunas"
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {concepts.map((c) => (
        <Card key={c} className="p-3">
          <h3 className="text-xs font-semibold">{c}</h3>
        </Card>
      ))}
    </div>
  );
}
