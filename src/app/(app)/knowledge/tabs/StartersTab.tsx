"use client";

import { Card } from "@/components/ui/card";

export function StartersTab() {
  const starters = [
    { title: "What is Dharma?", desc: "Understand the law of moral order." },
    { title: "What is Karma?", desc: "Action and consequence." },
    { title: "What is Moksha?", desc: "Freedom from bondage." },
    { title: "Who are the Rishis?", desc: "Seers of ancient India." }
  ];

  return (
    <div className="space-y-3">
      {starters.map((s) => (
        <Card key={s.title} className="p-3">
          <h3 className="text-sm font-semibold">{s.title}</h3>
          <p className="text-xs text-muted-foreground">{s.desc}</p>
        </Card>
      ))}
    </div>
  );
}
