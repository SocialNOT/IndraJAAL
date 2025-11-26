import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Brain, Sparkles } from "lucide-react";

const engagementStarters = [
    "What are Vrittis?",
    "How to manage anxiety?",
    "Introduce me to journaling.",
];

const mindConcepts = [
    {
        title: "Pramana (Correct Knowledge)",
        description: "The mental pattern of right perception and valid cognition.",
    },
    {
        title: "Viparyaya (Incorrect Knowledge)",
        description: "Misconception or wrong knowledge that doesn't correspond to reality.",
    },
    {
        title: "Vikalpa (Imagination)",
        description: "The pattern of imagination, fantasy, or verbal delusion.",
    },
    {
        title: "Nidra (Deep Sleep)",
        description: "The mental state of deep, dreamless sleep where consciousness rests.",
    },
    {
        title: "Smriti (Memory)",
        description: "The recalling of past experiences and impressions.",
    },
];


export default function PsychologyPage() {
  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">Psychology</h1>
        <p className="text-muted-foreground">Understand your mental patterns.</p>
      </header>

      <Tabs defaultValue="explore" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="explore">Explore</TabsTrigger>
          <TabsTrigger value="guide">Vritti Guide</TabsTrigger>
        </TabsList>
        <TabsContent value="explore">
            <Card>
            <CardHeader>
              <CardTitle>Explore Psychology</CardTitle>
              <CardDescription>Engage with starters or dive into concepts of the mind.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary" /> Starters</h3>
                    <div className="flex flex-wrap gap-2">
                        {engagementStarters.map(starter => (
                            <Button key={starter} variant="outline" size="sm">{starter}</Button>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2"><Brain className="w-5 h-5 text-primary" /> Mind Concepts</h3>
                    <div className="space-y-3">
                        {mindConcepts.map((item) => (
                        <Card key={item.title} className="hover:bg-muted/50 cursor-pointer transition-colors">
                            <CardHeader>
                                <CardTitle className="text-base font-headline">{item.title}</CardTitle>
                                <CardDescription className="text-xs">{item.description}</CardDescription>
                            </CardHeader>
                        </Card>
                        ))}
                    </div>
                </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="guide">
          <Card>
            <CardHeader>
              <CardTitle>Chat with the Vritti (Mental Patterns) Guide</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex-1 p-4 space-y-4 h-96 overflow-y-auto border rounded-md bg-muted/50">
                {/* Chat messages will go here */}
                 <p className="text-sm text-center text-muted-foreground">Ask a question about your mind or emotions.</p>
              </div>
              <div className="flex gap-2">
                <Input placeholder="Ask the Vritti Guide..." />
                <Button>Send</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
