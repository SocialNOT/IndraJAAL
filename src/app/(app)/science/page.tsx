
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Bot, Hourglass, Microscope, Sparkles, User } from "lucide-react";
import { scientificTopics, engagementStarters } from "@/lib/data/science";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getVijnanaGuideResponseAction } from "@/app/actions";
import ReactMarkdown from 'react-markdown';

interface Message {
  role: 'user' | 'bot';
  content: string;
}

export default function SciencePage({}: {}) {
  const [activeTab, setActiveTab] = useState('explore');
  const [guideInput, setGuideInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleConceptClick = (conceptTitle: string) => {
    const messageContent = `Tell me more about ${conceptTitle}`;
    setGuideInput(messageContent);
    setMessages([]); // Clear previous messages
    setActiveTab('guide');
    // Use a timeout to ensure the tab has switched before sending the message
    setTimeout(() => {
        handleSendMessage(null, messageContent);
    }, 0);
  };

  const handleSendMessage = async (e: React.FormEvent | null, message?: string) => {
    e?.preventDefault();
    const currentInput = message || guideInput;
    if (!currentInput.trim()) return;

    const userMessage: Message = { role: 'user', content: currentInput };
    setMessages(prev => [...prev, userMessage]);
    setGuideInput('');
    setIsLoading(true);

    try {
      const response = await getVijnanaGuideResponseAction({ query: currentInput });
      const botMessage: Message = { role: 'bot', content: response.response };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        role: 'bot',
        content: 'Sorry, I encountered an error. Please try again.',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-6">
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
                            <Button key={starter} variant="outline" size="sm" onClick={() => handleConceptClick(starter)}>{starter}</Button>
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
          <Card className="flex flex-col h-[calc(100vh-12rem)]">
            <CardHeader>
              <CardTitle>Chat with the Vijnana (Science) Guide</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-4 space-y-4 overflow-y-auto">
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground h-full flex items-center justify-center">
                    <p>Ask a question about the science behind these practices.</p>
                </div>
              )}
              <AnimatePresence>
                {messages.map((msg, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
                  >
                    {msg.role === 'bot' && <Bot className="w-6 h-6 text-primary flex-shrink-0" />}
                    <div className={`rounded-lg px-3 py-2 text-sm max-w-[80%] ${
                        msg.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      {msg.role === 'user' ? (
                        msg.content
                      ) : (
                        <ReactMarkdown className="prose prose-sm dark:prose-invert max-w-none">{msg.content}</ReactMarkdown>
                      )}
                    </div>
                    {msg.role === 'user' && <User className="w-6 h-6 text-primary flex-shrink-0" />}
                  </motion.div>
                ))}
              </AnimatePresence>
              {isLoading && (
                <div className="flex items-center gap-3">
                  <Bot className="w-6 h-6 text-primary flex-shrink-0" />
                  <div className="rounded-lg px-3 py-2 bg-muted">
                    <Hourglass className="w-4 h-4 animate-spin" />
                  </div>
                </div>
              )}
            </CardContent>
            <div className="p-4 border-t">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <Input
                  value={guideInput}
                  onChange={e => setGuideInput(e.target.value)}
                  placeholder="Ask the Vijnana Guide..."
                  disabled={isLoading}
                />
                <Button type="submit" disabled={isLoading || !guideInput.trim()}>
                  Send
                </Button>
              </form>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
