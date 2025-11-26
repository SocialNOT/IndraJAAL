import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AyurvedaLearnTab() {
  return (
    <div className="space-y-4 pb-4">
      <p className="text-[10px] text-muted-foreground">
        Ask about Ayurvedic concepts, elements, doṣas, or lifestyle ideas. 
        I can explain frameworks, but I cannot diagnose or prescribe.
      </p>

      <div className="space-y-2">
        <label className="text-xs font-medium">Your question</label>
        <Textarea
          rows={4}
          className="resize-none text-sm"
          placeholder="e.g. What does Ayurveda mean by 'agni', and why is it important?"
        />
      </div>

      <Button className="w-full text-sm font-semibold">
        🌿 Ask Ayurveda
      </Button>

      <div className="mt-3 space-y-2">
        <p className="text-xs text-muted-foreground">Last explanation</p>
        <Card className="p-3 space-y-1">
          <h3 className="text-sm font-semibold">No question yet</h3>
          <p className="text-xs text-muted-foreground">
            When you ask, I will respond with clear conceptual explanations, general balancing ideas, and encouragement to seek professional care for personal health issues.
          </p>
        </Card>
      </div>
    </div>
  );
}
