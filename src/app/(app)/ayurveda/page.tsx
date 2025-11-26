import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AyurvedaPage() {
  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">Ayurveda</h1>
        <p className="text-muted-foreground">Balance your body and mind.</p>
      </header>

      <Tabs defaultValue="explore" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="explore">Explore</TabsTrigger>
          <TabsTrigger value="guide">Vaidya Guide</TabsTrigger>
        </TabsList>
        <TabsContent value="explore">
          <Card>
            <CardHeader>
              <CardTitle>Explore Ayurveda</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">Content for Ayurvedic exploration coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="guide">
          <Card>
            <CardHeader>
              <CardTitle>Chat with the Vaidya (Healer) Guide</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex-1 p-4 space-y-4 h-96 overflow-y-auto border rounded-md bg-muted/50">
                {/* Chat messages will go here */}
                 <p className="text-sm text-center text-muted-foreground">Ask a question about health, diet, or doshas.</p>
              </div>
              <div className="flex gap-2">
                <Input placeholder="Ask the Vaidya Guide..." />
                <Button>Send</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
