import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SciencePage() {
  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">Science</h1>
        <p className="text-muted-foreground">Modern validation of ancient practices.</p>
      </header>

      <Tabs defaultValue="explore" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="explore">Explore</TabsTrigger>
          <TabsTrigger value="guide">Vijnana Guide</TabsTrigger>
        </TabsList>
        <TabsContent value="explore">
          <Card>
            <CardHeader>
              <CardTitle>Explore Science</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">Content for science exploration coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="guide">
          <Card>
            <CardHeader>
              <CardTitle>Chat with the Vijnana (Science) Guide</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex-1 p-4 space-y-4 h-96 overflow-y-auto border rounded-md bg-muted/50">
                {/* Chat messages will go here */}
                 <p className="text-sm text-center text-muted-foreground">Ask a question about the science behind these practices.</p>
              </div>
              <div className="flex gap-2">
                <Input placeholder="Ask the Vijnana Guide..." />
                <Button>Send</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
