"use client";

import { Card } from "@/components/ui/card";

export function MapTab() {
  const clusters = [
    "Vedanta",
    "Sankhya",
    "Yoga",
    "Nyaya",
    "Vaisheshika",
    "Mimamsa",
    "Tantra",
    "Bhakti"
  ];

  return (
    <div className="space-y-2">
      {clusters.map((c) => (
        <Card key={c} className="p-3">
          <h3 className="text-xs font-semibold">{c}</h3>
          <p className="text-[11px] text-muted-foreground">
            View connected ideas
          </p>
        </Card>
      ))}
    </div>
  );
}
