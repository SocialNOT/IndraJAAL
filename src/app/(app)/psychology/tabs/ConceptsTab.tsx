import { Card } from "@/components/ui/card";

const concepts = [
  { id: "vritti", title: "Vritti", desc: "Moment-to-moment movements of the mind." },
  { id: "samskara", title: "Samskāra", desc: "Impressions left by past experiences." },
  { id: "guna", title: "Gunas", desc: "Sattva, Rajas, Tamas – qualities of the mind." },
  { id: "ahamkara", title: "Ahamkara", desc: "The sense of 'I' that claims experiences." },
  { id: "chitta", title: "Chitta", desc: "Field of mind where impressions live." },
  { id: "anxiety", title: "Anxiety", desc: "Over-activation of self-protection patterns." }
];

export function ConceptsTab() {
  return (
    <div className="grid grid-cols-2 gap-3 pb-4">
      {concepts.map((c) => (
        <Card key={c.id} className="p-3">
          <h3 className="text-xs font-semibold">{c.title}</h3>
          <p className="mt-1 text-[11px] text-muted-foreground">{c.desc}</p>
        </Card>
      ))}
    </div>
  );
}
