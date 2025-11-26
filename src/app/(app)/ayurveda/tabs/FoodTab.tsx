import { Card } from "@/components/ui/card";

const principles = [
  {
    id: "fresh",
    title: "Fresh & Simple",
    desc: "Traditionally, Ayurveda emphasizes freshly prepared, simple meals over highly processed foods.",
    tag: "Quality"
  },
  {
    id: "warmth",
    title: "Warmth for Digestion",
    desc: "Warm, cooked foods are often seen as easier on digestion than frequent cold, heavy meals.",
    tag: "Digestion"
  },
  {
    id: "regularity",
    title: "Regular Meals",
    desc: "Regular mealtimes can support a stable digestive rhythm (agni).",
    tag: "Rhythm"
  }
];

export function FoodTab() {
  return (
    <div className="space-y-3 pb-4">
      {principles.map((p) => (
        <Card key={p.id} className="p-3 space-y-1">
          <h3 className="text-sm font-semibold">{p.title}</h3>
          <p className="inline-flex rounded-full bg-muted px-2 py-0.5 text-[10px] uppercase tracking-wide">
            {p.tag}
          </p>
          <p className="text-xs text-muted-foreground">{p.desc}</p>
        </Card>
      ))}

      <p className="pt-1 text-[10px] text-muted-foreground">
        These food principles are not medical or dietary advice. People with health conditions should always seek professional guidance.
      </p>
    </div>
  );
}
