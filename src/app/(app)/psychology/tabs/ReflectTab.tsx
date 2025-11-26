import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ReflectTab() {
  return (
    <div className="space-y-4 pb-4">
      <p className="text-[10px] text-muted-foreground">
        This space is for gentle reflection and understanding. It is not crisis support or medical advice. 
        If you feel unsafe or overwhelmed, please reach out to a trusted person or professional in your area.
      </p>

      <div className="space-y-2">
        <label className="text-xs font-medium">What would you like to reflect on?</label>
        <Textarea
          rows={4}
          className="resize-none text-sm"
          placeholder="e.g. I notice I keep overthinking after small interactions..."
        />
      </div>

      <Button className="w-full text-sm font-semibold">
        🧠 Reflect with me
      </Button>

      <div className="mt-3 space-y-2">
        <p className="text-xs text-muted-foreground">Last reflection</p>
        <Card className="p-3 space-y-1">
          <h3 className="text-sm font-semibold">No reflection yet</h3>
          <p className="text-xs text-muted-foreground">
            When you write and reflect, I will respond with gentle observations, simple frameworks, and open questions to help you see your patterns more clearly.
          </p>
        </Card>
      </div>
    </div>
  );
}
