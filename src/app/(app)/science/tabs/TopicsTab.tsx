import { Card } from "@/components/ui/card";

const topics = [
  { id: "physics", title: "Physics", desc: "Matter, energy, motion, and forces." },
  { id: "biology", title: "Biology", desc: "Life, cells, genetics, ecosystems." },
  { id: "neuro", title: "Neuroscience", desc: "Brain, nervous system, perception." },
  { id: "psych", title: "Psychology", desc: "Behavior, cognition, emotion." },
  { id: "cosmo", title: "Cosmology", desc: "Origin and structure of the universe." },
  { id: "earth", title: "Earth Science", desc: "Climate, geology, oceans." },
  { id: "tech", title: "Technology & AI", desc: "Computation, data, algorithms." }
];

export function TopicsTab() {
  return (
    <div className="grid grid-cols-2 gap-3 pb-4">
      {topics.map((t) => (
        <Card key={t.id} className="p-3">
          <h3 className="text-xs font-semibold">{t.title}</h3>
          <p className="mt-1 text-[11px] text-muted-foreground">{t.desc}</p>
        </Card>
      ))}
    </div>
  );
}
