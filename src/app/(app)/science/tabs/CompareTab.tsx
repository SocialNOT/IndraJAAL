import { Card } from "@/components/ui/card";

const comparisons = [
  {
    id: "meditation",
    title: "Meditation: Science & Dhyāna",
    scienceView: "Studies show changes in attention networks, default mode network, and stress markers.",
    iksView: "Classical texts describe stages of dhyāna, dhāraṇā, and samādhi as deepening absorption.",
    note: "Science describes measurable brain/body changes; IKS often frames inner experience and liberation."
  },
  {
    id: "sleep",
    title: "Sleep & Rest",
    scienceView: "Neuroscience highlights roles in memory consolidation, hormone regulation, and repair.",
    iksView: "Ayurveda and Yoga emphasize regular sleep, and sometimes speak of subtle shifts in mind states.",
    note: "The languages are different; comparisons are approximate, not one-to-one."
  }
];

export function CompareTab() {
  return (
    <div className="space-y-3 pb-4">
      {comparisons.map((c) => (
        <Card key={c.id} className="p-3 space-y-2">
          <h3 className="text-sm font-semibold">{c.title}</h3>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-[10px] font-semibold uppercase text-sky-600 dark:text-sky-300">
                Science
              </p>
              <p className="text-xs text-muted-foreground">{c.scienceView}</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase text-amber-600 dark:text-amber-300">
                IKS
              </p>
              <p className="text-xs text-muted-foreground">{c.iksView}</p>
            </div>
          </div>
          <p className="text-[11px] text-muted-foreground">{c.note}</p>
        </Card>
      ))}

      <p className="pt-1 text-[10px] text-muted-foreground">
        These comparisons are conceptual bridges. They should not be read as exact equivalences.
      </p>
    </div>
  );
}
