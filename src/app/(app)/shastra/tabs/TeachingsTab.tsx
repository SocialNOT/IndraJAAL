"use client";

import { Card } from "@/components/ui/card";

const teachings = [
  {
    id: "gita-2-47",
    source: "Bhagavad Gītā 2.47",
    text: "karmaṇy evādhikāras te mā phaleṣu kadācana...",
    translation: "You have a claim to action alone, never to its fruits.",
    theme: "Action & detachment"
  },
  {
    id: "mundaka-3-1-6",
    source: "Muṇḍaka Upaniṣad 3.1.6",
    text: "satyam eva jayate nānṛtam...",
    translation: "Truth alone triumphs, not falsehood.",
    theme: "Truth"
  }
];

export function TeachingsTab() {
  return (
    <div className="space-y-3 pb-4">
      {teachings.map((t) => (
        <Card key={t.id} className="p-3 space-y-1">
          <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wide">
            {t.source}
          </p>
          <p className="text-[11px] text-primary font-medium">{t.text}</p>
          <p className="text-xs text-muted-foreground">{t.translation}</p>
          <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
            Theme: {t.theme}
          </p>
        </Card>
      ))}
    </div>
  );
}