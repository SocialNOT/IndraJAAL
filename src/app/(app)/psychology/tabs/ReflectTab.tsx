
"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getVrittiGuideResponseAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

export function ReflectTab() {
  const [question, setQuestion] = useState("");
  const [lastResponse, setLastResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleReflect = async () => {
    if (!question.trim()) return;

    setIsLoading(true);
    setLastResponse(null);

    try {
      const result = await getVrittiGuideResponseAction({ query: question });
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
        This space is for gentle reflection and understanding. It is not crisis
        support or medical advice. If you feel unsafe or overwhelmed, please
        reach out to a trusted person or professional in your area.
      </p>

      <div className="space-y-2">
        <label className="text-xs font-medium">
          What would you like to reflect on?
        </label>
        <Textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows={4}
          className="resize-none text-sm"
          placeholder="e.g. I notice I keep overthinking after small interactions..."
          disabled={isLoading}
        />
      </div>

      <Button
        className="w-full text-sm font-semibold"
        onClick={handleReflect}
        disabled={isLoading || !question.trim()}
      >
        {isLoading ? (
          <Loader2 className="animate-spin" />
        ) : (
          "🧠 Reflect with me"
        )}
      </Button>

      <div className="mt-3 space-y-2">
        <p className="text-xs text-muted-foreground">Last reflection</p>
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
                <h3 className="text-sm font-semibold text-foreground">No reflection yet</h3>
                <p className="text-xs">
                When you write and reflect, I will respond with gentle
                observations, simple frameworks, and open questions to help you
                see your patterns more clearly.
                </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
