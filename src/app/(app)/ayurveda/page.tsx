'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Shield, Sparkles } from "lucide-react";
import { ayurvedicConcepts, engagementStarters } from "@/lib/data/ayurveda";
import { useState } from "react";

export default function AyurvedaPage() {
  const [activeTab, setActiveTab] = useState('explore');
  const [guideInput, setGuideInput] = useState('');

  const handleConceptClick = (conceptTitle: string) => {
    setGuideInput(`Tell me more about ${conceptTitle}`);
    setActiveTab('guide');
    // Here you would also trigger the chatbot to send the message
  };

  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">Ayurveda</h1>
        <p className="text-muted-foreground">Balance your body and mind.</p>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="explore">Explore</TabsTrigger>
          <TabsTrigger value="guide">Vaidya Guide</TabsTrigger>
        </TabsList>
        <TabsContent value="explore">
          <Card>
            <CardHeader>
              <CardTitle>Explore Ayurveda</CardTitle>
               <CardDescription>Engage with starters or dive into Ayurvedic concepts.</CardDescription>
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
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2"><Shield className="w-5 h-5 text-primary" /> Ayurvedic Concepts</h3>
                    <div className="space-y-3">
                        {ayurvedicConcepts.map((item) => (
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
              <CardTitle>Chat with the Vaidya (Healer) Guide</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex-1 p-4 space-y-4 h-96 overflow-y-auto border rounded-md bg-muted/50">
                {/* Chat messages will go here */}
                 <p className="text-sm text-center text-muted-foreground">Ask a question about health, diet, or doshas.</p>
              </div>
              <div className="flex gap-2">
                <Input value={guideInput} onChange={(e) => setGuideInput(e.target.value)} placeholder="Ask the Vaidya Guide..." />
                <Button>Send</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
