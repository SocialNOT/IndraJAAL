
"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getMantraGuideResponseAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

export function ShastraAskTab() {
  const [question, setQuestion] = useState("");
  const [lastResponse, setLastResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAsk = async () => {
    if (!question.trim()) return;

    setIsLoading(true);
    setLastResponse(null);

    try {
      const result = await getMantraGuideResponseAction({ query: question });
      setLastResponse(result.response);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
      setLastResponse(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4 pb-4">
      <p className="text-xs text-muted-foreground">
        Ask about scriptural ideas, verses, stories or principles. I will
        respond by explaining, not preaching.
      </p>

      <div className="space-y-2">
        <label className="text-xs font-medium">Your question</label>
        <Textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows={4}
          className="resize-none text-sm"
          placeholder="e.g. What is the difference between Shruti and Smriti in Hindu tradition?"
          disabled={isLoading}
        />
      </div>

      <Button
        className="w-full text-sm font-semibold"
        onClick={handleAsk}
        disabled={isLoading || !question.trim()}
      >
        {isLoading ? <Loader2 className="animate-spin" /> : "🙏 Ask the Shastra"}
      </Button>

      <div className="mt-3 space-y-2">
        <p className="text-xs text-muted-foreground">Last response</p>
        <Card className="p-4 prose prose-sm dark:prose-invert max-w-none">
          {isLoading && (
            <div className="flex items-center justify-center py-4">
                <Loader2 className="animate-spin text-primary" />
            </div>
          )}
          {lastResponse ? (
            <ReactMarkdown>{lastResponse}</ReactMarkdown>
          ) : !isLoading && (
             <div className="text-center text-muted-foreground py-4">
                <h3 className="text-sm font-semibold text-foreground">No question asked yet</h3>
                <p className="text-xs">
                When you ask, I will answer with context, scriptural references
                where possible, and a closing reflective question.
                </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
