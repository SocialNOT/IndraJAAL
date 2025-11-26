'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Microscope, Sparkles } from "lucide-react";
import { scientificTopics, engagementStarters } from "@/lib/data/science";
import { useState } from "react";

export default function SciencePage() {
  const [activeTab, setActiveTab] = useState('explore');
  const [guideInput, setGuideInput] = useState('');

  const handleConceptClick = (conceptTitle: string) => {
    setGuideInput(`Tell me more about ${conceptTitle}`);
    setActiveTab('guide');
  };

  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">Science</h1>
        <p className="text-muted-foreground">Modern validation of ancient practices.</p>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="explore">Explore</TabsTrigger>
          <TabsTrigger value="guide">Vijnana Guide</TabsTrigger>
        </TabsList>
        <TabsContent value="explore">
          <Card>
            <CardHeader>
              <CardTitle>Explore Science</CardTitle>
              <CardDescription>Engage with starters or dive into scientific topics.</CardDescription>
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
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2"><Microscope className="w-5 h-5 text-primary" /> Scientific Topics</h3>
                    <div className="space-y-3">
                        {scientificTopics.map((item) => (
                          <Card key={item.title} className="hover:bg-muted/50 cursor-pointer transition-colors" onClick={() => handleConceptClick(item.title)}>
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
              <CardTitle>Chat with the Vijnana (Science) Guide</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex-1 p-4 space-y-4 h-96 overflow-y-auto border rounded-md bg-muted/50">
                {/* Chat messages will go here */}
                 <p className="text-sm text-center text-muted-foreground">Ask a question about the science behind these practices.</p>
              </div>
              <div className="flex gap-2">
                <Input value={guideInput} onChange={(e) => setGuideInput(e.target.value)} placeholder="Ask the Vijnana Guide..." />
                <Button>Send</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
