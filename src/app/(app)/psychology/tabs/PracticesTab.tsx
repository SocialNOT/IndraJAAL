import { Card } from "@/components/ui/card";

const practices = [
  {
    id: "three-breaths",
    title: "Three-Breath Pause",
    desc: "Pause, inhale slowly, exhale slowly. Repeat three times.",
    focus: "Regulation"
  },
  {
    id: "name-emotion",
    title: "Name the Emotion",
    desc: "Instead of 'I am angry', notice 'Anger is present in me.'",
    focus: "Awareness"
  },
  {
    id: "thought-watching",
    title: "Watching Thoughts",
    desc: "For one minute, watch thoughts as if they are clouds passing.",
    focus: "Observation"
  }
];

export function PracticesTab() {
  return (
    <div className="space-y-3 pb-4">
      {practices.map((p) => (
        <Card key={p.id} className="p-3 space-y-1">
          <h3 className="text-sm font-semibold">{p.title}</h3>
          <p className="inline-flex rounded-full bg-muted px-2 py-0.5 text-[10px] uppercase tracking-wide">
            {p.focus}
          </p>
          <p className="text-xs text-muted-foreground">{p.desc}</p>
        </Card>
      ))}

      <p className="pt-1 text-[10px] text-muted-foreground">
        These practices are for reflection and education only, and are not a substitute for professional mental health care.
      </p>
    </div>
  );
}
