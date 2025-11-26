import { Card } from "@/components/ui/card";

const lifestyleIdeas = [
  {
    id: "morning",
    title: "Morning Rhythm",
    desc: "Ayurveda encourages starting the day in the quieter early hours, aligning with natural light and calm.",
    focus: "Rhythm"
  },
  {
    id: "movement",
    title: "Gentle Movement",
    desc: "Regular, appropriate movement supports circulation, digestion, and mental clarity.",
    focus: "Movement"
  },
  {
    id: "night",
    title: "Evening Wind-Down",
    desc: "A calmer evening routine supports deeper rest and recovery.",
    focus: "Rest"
  }
];

export function LifestyleTab() {
  return (
    <div className="space-y-3 pb-4">
      {lifestyleIdeas.map((item) => (
        <Card key={item.id} className="p-3 space-y-1">
          <h3 className="text-sm font-semibold">{item.title}</h3>
          <p className="inline-flex rounded-full bg-muted px-2 py-0.5 text-[10px] uppercase tracking-wide">
            {item.focus}
          </p>
          <p className="text-xs text-muted-foreground">{item.desc}</p>
        </Card>
      ))}

      <p className="pt-1 text-[10px] text-muted-foreground">
        These lifestyle themes are shared for general education and may not suit every individual. For personal guidance, consult a qualified practitioner.
      </p>
    </div>
  );
}
