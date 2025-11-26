"use client";

import { useState } from "react";
import { ModuleScreen } from "@/components/layout/ModuleScreen";
import { ModuleHeader } from "@/components/layout/ModuleHeader";
import { ModuleTabs, TabDef } from "@/components/layout/ModuleTabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, Hourglass, Microscope, Sparkles, User } from "lucide-react";
import { scientificTopics, engagementStarters } from "@/lib/data/science";
import { AnimatePresence, motion } from "framer-motion";
import { getVijnanaGuideResponseAction } from "@/app/actions";
import ReactMarkdown from "react-markdown";
import { Input } from "@/components/ui/input";

interface Message {
  role: 'user' | 'bot';
  content: string;
}

const tabs: TabDef[] = [
  { id: "explore", label: "Explore" },
  { id: "guide", label: "Vijnana Guide" },
];

export default function SciencePage() {
  const [activeTab, setActiveTab] = useState("explore");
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
    <ModuleScreen
      themeId="science"
      header={
        <ModuleHeader
          icon={"⚛️"}
          title="Science"
          subtitle="Modern validation of ancient practices."
          level="Intermediate"
        />
      }
      tabs={<ModuleTabs tabs={tabs} value={activeTab} onChange={setActiveTab} />}
      content={<ScienceContent activeTab={activeTab} onConceptClick={handleConceptClick} messages={messages} guideInput={guideInput} setGuideInput={setGuideInput} isLoading={isLoading} onSendMessage={handleSendMessage} />}
    />
  );
}

function ScienceContent({ activeTab, onConceptClick, messages, guideInput, setGuideInput, isLoading, onSendMessage }: any) {
  if (activeTab === 'guide') {
    return (
        <div className="flex flex-col h-[calc(100vh-14rem)] bg-background rounded-lg border">
            <div className="flex-1 p-4 space-y-4 overflow-y-auto">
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
            </div>
            <div className="p-2 border-t">
              <form onSubmit={onSendMessage} className="flex gap-2">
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
          </div>
    )
  }

  return (
    <div className="space-y-6">
        <div>
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary" /> Starters</h3>
            <div className="flex flex-wrap gap-2">
                {engagementStarters.map(starter => (
                    <Button key={starter} variant="outline" size="sm" onClick={() => onConceptClick(starter)}>{starter}</Button>))}
            </div>
        </div>

        <div>
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2"><Microscope className="w-5 h-5 text-primary" /> Scientific Topics</h3>
            <div className="space-y-3">
                {scientificTopics.map((item) => (
                  <Card key={item.title} className="hover:bg-muted/50 cursor-pointer transition-colors" onClick={() => onConceptClick(item.title)}>
                      <CardHeader>
                          <CardTitle className="text-base font-headline">{item.title}</CardTitle>
                          <CardDescription className="text-xs">{item.description}</CardDescription>
                      </CardHeader>
                  </Card>
                ))}
            </div>
        </div>
    </div>
  )
}
