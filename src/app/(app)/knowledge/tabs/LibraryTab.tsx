"use client";

import { Card } from "@/components/ui/card";

export function LibraryTab() {
  const categories = [
    "Vedic Literature",
    "Darśanas",
    "Ayurveda",
    "Yoga & Tantra",
    "Smriti & Law",
    "Arts & Culture",
    "Astronomy",
    "Mathematics",
    "Buddhist & Jain"
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {categories.map((c) => (
        <Card key={c} className="p-3">
          <h3 className="text-xs font-semibold">{c}</h3>
          <p className="text-[11px] text-muted-foreground">
            Tap to browse texts
          </p>
        </Card>
      ))}
    </div>
  );
}
