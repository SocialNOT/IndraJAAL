import { Card } from "@/components/ui/card";

const doshas = [
  {
    id: "vata",
    name: "Vata",
    elements: "Air + Ether",
    qualities: "Light, dry, mobile, cold, subtle",
    tendency: "Movement, creativity, quick changes",
    balanceHint: "Benefits from warmth, regularity, grounding routines."
  },
  {
    id: "pitta",
    name: "Pitta",
    elements: "Fire + Water",
    qualities: "Hot, sharp, light, slightly oily",
    tendency: "Drive, focus, digestion, intensity",
    balanceHint: "Benefits from cooling influences, rest, and moderation."
  },
  {
    id: "kapha",
    name: "Kapha",
    elements: "Earth + Water",
    qualities: "Heavy, slow, stable, oily, cool",
    tendency: "Stability, patience, endurance",
    balanceHint: "Benefits from stimulation, lightness, and movement."
  }
];

export function DoshaTab() {
  return (
    <div className="space-y-3 pb-4">
      {doshas.map((d) => (
        <Card key={d.id} className="p-3 space-y-1">
          <h3 className="text-sm font-semibold">{d.name}</h3>
          <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
            Elements: {d.elements}
          </p>
          <p className="text-[11px] text-muted-foreground">
            Qualities: {d.qualities}
          </p>
          <p className="text-[11px] text-amber-700 dark:text-amber-300">
            General tendency: {d.tendency}
          </p>
          <p className="text-[11px] text-muted-foreground">
            Balancing direction: {d.balanceHint}
          </p>
        </Card>
      ))}

      <p className="pt-1 text-[10px] text-muted-foreground">
        This is a high-level educational overview of doṣas. It is not a substitute for an Ayurvedic consultation.
      </p>
    </div>
  );
}
