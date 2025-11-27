
"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getAyurvedaGuideResponseAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

export function AyurvedaLearnTab() {
  const [question, setQuestion] = useState("");
  const [lastResponse, setLastResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAsk = async () => {
    if (!question.trim()) return;

    setIsLoading(true);
    setLastResponse(null);

    try {
      const result = await getAyurvedaGuideResponseAction({ query: question });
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
      <p className="text-[10px] text-muted-foreground">
        Ask about Ayurvedic concepts, elements, doṣas, or lifestyle ideas. I
        can explain frameworks, but I cannot diagnose or prescribe.
      </p>

      <div className="space-y-2">
        <label className="text-xs font-medium">Your question</label>
        <Textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows={4}
          className="resize-none text-sm"
          placeholder="e.g. What does Ayurveda mean by 'agni', and why is it important?"
          disabled={isLoading}
        />
      </div>

      <Button
        className="w-full text-sm font-semibold"
        onClick={handleAsk}
        disabled={isLoading || !question.trim()}
      >
        {isLoading ? (
          <Loader2 className="animate-spin" />
        ) : (
          "🌿 Ask Ayurveda"
        )}
      </Button>

      <div className="mt-3 space-y-2">
        <p className="text-xs text-muted-foreground">Last explanation</p>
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
              <h3 className="text-sm font-semibold text-foreground">No question yet</h3>
              <p className="text-xs">
                When you ask, I will respond with clear conceptual explanations,
                general balancing ideas, and encouragement to seek professional
                care for personal health issues.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
