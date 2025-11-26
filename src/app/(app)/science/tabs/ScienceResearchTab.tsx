import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ScienceResearchTab() {
  return (
    <div className="space-y-4 pb-4">
      <p className="text-xs text-muted-foreground">
        Ask about scientific ideas, experiments, mechanisms, or theories. 
        I will explain based on modern scientific understanding. 
        This is not medical or legal advice.
      </p>

      <div className="space-y-2">
        <label className="text-xs font-medium">Your question</label>
        <Textarea
          rows={4}
          className="resize-none text-sm"
          placeholder="e.g. How does neuroplasticity change the brain over time?"
        />
      </div>

      <Button className="w-full text-sm font-semibold">
        🔬 Ask Science
      </Button>

      <div className="mt-3 space-y-2">
        <p className="text-xs text-muted-foreground">Last explanation</p>
        <Card className="p-3 space-y-1">
          <h3 className="text-sm font-semibold">No question yet</h3>
          <p className="text-xs text-muted-foreground">
            When you ask, I will answer with a clear explanation, key mechanisms, and how scientists study the topic.
          </p>
        </Card>
      </div>
    </div>
  );
}
