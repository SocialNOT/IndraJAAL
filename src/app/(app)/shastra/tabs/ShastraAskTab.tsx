"use client";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ShastraAskTab() {
  return (
    <div className="space-y-4 pb-4">
      <p className="text-xs text-muted-foreground">
        Ask about scriptural ideas, verses, stories or principles. I will respond by explaining, not preaching.
      </p>

      <div className="space-y-2">
        <label className="text-xs font-medium">Your question</label>
        <Textarea
          rows={4}
          className="resize-none text-sm"
          placeholder="e.g. What is the difference between Shruti and Smriti in Hindu tradition?"
        />
      </div>

      <Button className="w-full text-sm font-semibold">
        🙏 Ask the Shastra
      </Button>

      <div className="mt-3 space-y-2">
        <p className="text-xs text-muted-foreground">Last response</p>
        <Card className="p-3 space-y-1">
          <h3 className="text-sm font-semibold">No question asked yet</h3>
          <p className="text-xs text-muted-foreground">
            When you ask, I will answer with context, scriptural references where possible, and a closing reflective question.
          </p>
        </Card>
      </div>
    </div>
  );
}