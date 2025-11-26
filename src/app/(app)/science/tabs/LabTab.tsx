import { Card } from "@/components/ui/card";

const labs = [
  {
    id: "attention",
    title: "Attention & Distraction",
    desc: "Try focusing on your breath for 60 seconds and notice how often the mind wanders.",
    insight: "Gives a feel for how limited and trainable attention is."
  },
  {
    id: "expectation",
    title: "Expectation & Experience",
    desc: "Imagine tasting a lemon, then notice the physical response in your mouth.",
    insight: "Shows how imagination and expectation can trigger real body responses."
  }
];

export function LabTab() {
  return (
    <div className="space-y-3 pb-4">
      {labs.map((lab) => (
        <Card key={lab.id} className="p-3 space-y-1">
          <h3 className="text-sm font-semibold">{lab.title}</h3>
          <p className="text-xs text-muted-foreground">{lab.desc}</p>
          <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
            Insight: {lab.insight}
          </p>
        </Card>
      ))}

      <p className="pt-1 text-[10px] text-muted-foreground">
        These simple exercises are for curiosity and learning, not for diagnosis or therapy.
      </p>
    </div>
  );
}
