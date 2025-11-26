import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sparkles, Sun } from "lucide-react";

const engagementStarters = [
    "What is a mantra?",
    "Explain the 'Om' mantra.",
    "How do I use a mala?",
];

const mantraLibrary = [
    {
        title: "Gayatri Mantra",
        description: "A highly revered mantra from the Vedas, associated with light and wisdom.",
    },
    {
        title: "Mahamrityunjaya Mantra",
        description: "A powerful mantra for healing, rejuvenation, and spiritual growth.",
    },
    {
        title: "Om Namah Shivaya",
        description: "A core mantra in Shaivism, honoring the divine consciousness within.",
    },
    {
        title: "So Hum Mantra",
        description: "A simple yet profound mantra syncing breath with the sound of the universe.",
    },
];

export default function ShastraPage() {
  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">Shastra</h1>
        <p className="text-muted-foreground">Explore the sciences of light and sound.</p>
      </header>

      <Tabs defaultValue="explore" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="explore">Explore</TabsTrigger>
          <TabsTrigger value="guide">Mantra Guide</TabsTrigger>
        </TabsList>
        <TabsContent value="explore">
          <Card>
            <CardHeader>
              <CardTitle>Explore Shastra</CardTitle>
              <CardDescription>Engage with starters or dive into the mantra library.</CardDescription>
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
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2"><Sun className="w-5 h-5 text-primary" /> Mantra Library</h3>
                    <div className="space-y-3">
                        {mantraLibrary.map((item) => (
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
              <CardTitle>Chat with the Mantra Guide</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex-1 p-4 space-y-4 h-96 overflow-y-auto border rounded-md bg-muted/50">
                {/* Chat messages will go here */}
                 <p className="text-sm text-center text-muted-foreground">Ask a question about mantras or shlokas.</p>
              </div>
              <div className="flex gap-2">
                <Input placeholder="Ask the Mantra Guide..." />
                <Button>Send</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
