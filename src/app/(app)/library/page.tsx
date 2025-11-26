import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Book, Sparkles } from "lucide-react";

// Mock data for ancient texts
const ancientTexts = [
  {
    title: "The Vedas",
    description: "The most ancient Hindu scriptures, containing hymns, philosophy, and guidance on ritual.",
  },
  {
    title: "The Upanishads",
    description: "A collection of texts that contain some of the central philosophical concepts of Hinduism.",
  },
  {
    title: "The Bhagavad Gita",
    description: "A 700-verse Hindu scripture that is part of the epic Mahabharata.",
  },
  {
    title: "The Yoga Sutras of Patanjali",
    description: "Aphoristic collection on the theory and practice of yoga.",
  },
  {
    title: "The Puranas",
    description: "A vast genre of Indian literature about a wide range of topics, particularly myths and legends.",
  },
];

const engagementStarters = [
    "What is Dharma?",
    "Explain the concept of Maya.",
    "Tell me about the three Gunas."
]

export default function LibraryPage() {
  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">Knowledge</h1>
        <p className="text-muted-foreground">Ancient wisdom, modern insights.</p>
      </header>

      <Tabs defaultValue="explore" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="explore">Explore</TabsTrigger>
          <TabsTrigger value="guide">Jnana Guide</TabsTrigger>
        </TabsList>
        <TabsContent value="explore">
          <Card>
            <CardHeader>
              <CardTitle>Explore Knowledge</CardTitle>
              <CardDescription>Engage with starters or dive into ancient texts.</CardDescription>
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
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2"><Book className="w-5 h-5 text-primary" /> Knowledge Library</h3>
                    <div className="space-y-3">
                        {ancientTexts.map((text) => (
                        <Card key={text.title} className="hover:bg-muted/50 cursor-pointer transition-colors">
                            <CardHeader>
                                <CardTitle className="text-base font-headline">{text.title}</CardTitle>
                                <CardDescription className="text-xs">{text.description}</CardDescription>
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
              <CardTitle>Chat with the Jnana (Knowledge) Guide</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex-1 p-4 space-y-4 h-96 overflow-y-auto border rounded-md bg-muted/50">
                {/* Chat messages will go here */}
                 <p className="text-sm text-center text-muted-foreground">Ask a question about philosophy or scriptures.</p>
              </div>
              <div className="flex gap-2">
                <Input placeholder="Ask the Jnana Guide..." />
                <Button>Send</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
