import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const prompts = [
  "What was one moment today that felt heavy?",
  "What are you grateful for right now?",
  "What pattern do you keep noticing in your thoughts?"
];

export function JournalTab() {
  return (
    <div className="space-y-4 pb-4">
      <div className="space-y-2">
        <p className="text-xs font-medium">Today’s reflection prompt</p>
        <p className="text-xs text-muted-foreground">
          What feels most alive in your mind right now?
        </p>
      </div>

      <Textarea
        rows={6}
        className="resize-none text-sm"
        placeholder="Write here without self-judgment. This is just for you."
      />

      <Button className="w-full text-sm font-semibold">
        Save entry
      </Button>

      <div className="space-y-2">
        <p className="text-xs font-medium">Or pick another prompt</p>
        <div className="flex flex-wrap gap-2">
          {prompts.map((p) => (
            <button
              key={p}
              className="rounded-full border px-3 py-1 text-[11px] text-muted-foreground text-left"
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
