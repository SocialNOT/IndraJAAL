'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/Logo';
import { getUniversalGuideResponseAction } from '@/app/actions';
import { Bot, User, Hourglass, Mic } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface Message {
  role: 'user' | 'bot';
  content: string;
}

const dailyFeatures = [
    { 
        id: 'knowledge-quote',
        title: 'Knowledge',
        description: 'The Self is not known through the study of scriptures, but by the Self which prays to it.',
        href: '/library'
    },
    { 
        id: 'shastra-quote',
        title: 'Shastra',
        description: 'A mantra is a tool to train the mind and connect with the subtle energies of the universe.',
        href: '/shastra'
    },
    { 
        id: 'psychology-quote',
        title: 'Psychology',
        description: 'Yoga is the stilling of the changing states (vrittis) of the mind.',
        href: '/psychology'
    },
    { 
        id: 'ayurveda-quote',
        title: 'Ayurveda',
        description: 'When diet is wrong, medicine is of no use. When diet is correct, medicine is of no need.',
        href: '/ayurveda'
    },
    { 
        id: 'science-quote',
        title: 'Science',
        description: 'Meditation can physically change the brain\'s structure, a phenomenon known as neuroplasticity.',
        href: '/science'
    }
];


export default function HomePage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await getUniversalGuideResponseAction({ query: input });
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
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4 text-center">
        <Logo className="w-12 h-12 mx-auto mb-2 text-primary" />
        <h1 className="text-3xl font-headline font-bold text-foreground">BrahmaSetu</h1>
        <p className="text-muted-foreground text-sm">Your primary mentor for navigating ancient wisdom.</p>
      </header>

      <Tabs defaultValue="explore" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="explore">Explore</TabsTrigger>
          <TabsTrigger value="guide">Universal Guide</TabsTrigger>
        </TabsList>
        <TabsContent value="explore">
          <div className="space-y-6">
            <Link href="/record">
              <Card className="bg-primary/10 border-primary/50 hover:bg-primary/20 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-headline">
                    <Mic className="w-6 h-6 text-primary" />
                    Quick Voice Diagnostic
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Record your voice to get instant insights into your current state of being.</p>
                </CardContent>
              </Card>
            </Link>

            <div className="space-y-4">
                {dailyFeatures.map(feature => {
                    const image = PlaceHolderImages.find(img => img.id === feature.id);
                    return (
                      <Link href={feature.href} key={feature.id}>
                        <Card className="overflow-hidden hover:bg-muted/50 transition-colors cursor-pointer">
                           {image && (
                             <div className="relative h-32 w-full">
                                <Image 
                                    src={image.imageUrl} 
                                    alt={feature.title} 
                                    fill 
                                    className="object-cover" 
                                    data-ai-hint={image.imageHint}
                                />
                             </div>
                           )}
                           <CardHeader>
                             <CardTitle className="font-headline text-lg">{feature.title}</CardTitle>
                           </CardHeader>
                           <CardContent>
                             <p className="text-sm text-muted-foreground italic">"{feature.description}"</p>
                           </CardContent>
                        </Card>
                      </Link>
                    )
                })}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="guide">
          <Card className="flex flex-col h-[calc(100vh-18rem)]">
             <CardHeader>
                <CardTitle>Chat with the Universal Guide</CardTitle>
                <CardDescription>Ask anything, or ask where to begin your journey.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 p-4 space-y-4 overflow-y-auto">
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground h-full flex items-center justify-center">
                    <p>e.g., "Where should I start?"</p>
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
                      {msg.content}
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
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask the Universal Guide..."
                  disabled={isLoading}
                />
                <Button type="submit" disabled={isLoading || !input.trim()}>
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
