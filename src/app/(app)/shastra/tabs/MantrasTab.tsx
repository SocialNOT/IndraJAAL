"use client";

import { Card } from "@/components/ui/card";

const mantras = [
  {
    id: "gayatri",
    name: "Gāyatrī Mantra",
    source: "Rigveda 3.62.10",
    text: "oṃ bhūr bhuvaḥ svaḥ | tat savitur vareṇyaṃ...",
    note: "Considered a core Vedic mantra invoking the light of consciousness."
  },
  {
    id: "mahamrityunjaya",
    name: "Mahāmṛtyuñjaya Mantra",
    source: "Rigveda 7.59.12",
    text: "oṃ tryambakaṃ yajāmahe...",
    note: "Traditionally associated with healing and overcoming fear of death."
  },
  {
    id: "om",
    name: "Praṇava (Om)",
    source: "Upanishadic and Vedic",
    text: "oṃ",
    note: "Primordial sound symbolizing the absolute."
  }
];

export function MantrasTab() {
  return (
    <div className="space-y-3 pb-4">
      {mantras.map((m) => (
        <Card key={m.id} className="p-3 space-y-1">
          <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wide">
            {m.source}
          </p>
          <h3 className="text-sm font-semibold">{m.name}</h3>
          <p className="text-[11px] text-primary font-medium">{m.text}</p>
          <p className="text-[11px] text-muted-foreground">{m.note}</p>
        </Card>
      ))}

      <p className="pt-1 text-[10px] text-muted-foreground">
        These descriptions are for understanding and study, not ritual instruction or medical use.
      </p>
    </div>
  );
}