"use client";

import { useState } from "react";
import { ModuleScreen } from "@/components/layout/ModuleScreen";
import { ModuleHeader } from "@/components/layout/ModuleHeader";
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { researchIksTopicAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { IksResearchOutput } from '@/ai/flows/iks-research-assistant';
import { AnimatePresence, motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Hourglass, FileText, Book, Link as LinkIcon, Map, Lightbulb, HelpCircle, ArrowRight, Bot, Sparkles, BrainCircuit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type DepthLevel = 'Basic' | 'Intermediate' | 'Advanced' | 'Scholar';

export default function ResearchPage() {
  const [primaryTopic, setPrimaryTopic] = useState('');
  const [userScope, setUserScope] = useState('');
  const [depthLevel, setDepthLevel] = useState<DepthLevel>('Intermediate');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<IksResearchOutput | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!primaryTopic.trim()) {
      toast({
        variant: 'destructive',
        title: 'Missing Topic',
        description: 'Please enter a primary topic to research.',
      });
      return;
    }
    setIsLoading(true);
    setResults(null);
    try {
      const response = await researchIksTopicAction({
        primaryTopic,
        userScope,
        depthLevel,
      });
      setResults(response);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Research Failed',
        description:
          error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRelatedTopicClick = (topic: string) => {
    setPrimaryTopic(topic);
    setUserScope('');
    setResults(null);
    // Trigger a new search
    setTimeout(() => {
        const form = document.getElementById('research-form') as HTMLFormElement;
        form?.requestSubmit();
    }, 100)
  }

  const content = (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-4">
          <form id="research-form" onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="primary-topic">Primary Topic</Label>
              <Input
                id="primary-topic"
                placeholder="e.g., Ayurveda, Sāṅkhya, Nāṭyaśāstra"
                value={primaryTopic}
                onChange={(e) => setPrimaryTopic(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-scope">Scope (Optional)</Label>
              <Textarea
                id="user-scope"
                placeholder="e.g., focus on its relationship with early Buddhism"
                value={userScope}
                onChange={(e) => setUserScope(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="depth-level">Depth Level</Label>
              <Select
                value={depthLevel}
                onValueChange={(value: DepthLevel) => setDepthLevel(value)}
                disabled={isLoading}
              >
                <SelectTrigger id="depth-level">
                  <SelectValue placeholder="Select depth" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Basic">Basic</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                  <SelectItem value="Scholar">Scholar</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Hourglass className="mr-2 h-4 w-4 animate-spin" />
                  Researching...
                </>
              ) : (
                'Start Research'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <AnimatePresence>
        {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4 text-center">
                <div className="flex justify-center">
                  <Bot className="w-12 h-12 text-primary animate-pulse" />
                </div>
                <p className="text-muted-foreground">Performing deep research... this may take a moment.</p>
            </motion.div>
        )}
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-3xl">{results.title}</CardTitle>
                <CardDescription>Research Report</CardDescription>
              </CardHeader>
              <CardContent>
                 <p className="italic text-muted-foreground">{results.introduction}</p>
              </CardContent>
            </Card>

            <Accordion type="multiple" defaultValue={['origin', 'concepts', 'texts', 'related']} className="w-full space-y-4">
                <Card>
                    <AccordionItem value="origin" className="border-b-0">
                        <AccordionTrigger className="p-6">
                            <CardTitle className="flex items-center gap-2 text-lg"><FileText className="text-primary"/> Origin & History</CardTitle>
                        </AccordionTrigger>
                        <AccordionContent className="p-6 pt-0">
                            <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: results.originAndHistory.replace(/\n/g, '<br />') }}/>
                        </AccordionContent>
                    </AccordionItem>
                </Card>
                
                 <Card>
                    <AccordionItem value="schools" className="border-b-0">
                        <AccordionTrigger className="p-6">
                            <CardTitle className="flex items-center gap-2 text-lg"><BrainCircuit className="text-primary"/> Major Schools</CardTitle>
                        </AccordionTrigger>
                        <AccordionContent className="p-6 pt-0">
                            <div className="flex flex-wrap gap-2">
                                {results.majorSchools.map((school, i) => <Badge key={i} variant="secondary">{school}</Badge>)}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Card>

                <Card>
                     <AccordionItem value="concepts" className="border-b-0">
                        <AccordionTrigger className="p-6">
                           <CardTitle className="flex items-center gap-2 text-lg"><Sparkles className="text-primary"/> Key Concepts</CardTitle>
                        </AccordionTrigger>
                        <AccordionContent className="p-6 pt-0 space-y-4">
                            {results.keyConcepts.map((item, index) => (
                                <div key={index} className="p-3 bg-muted/50 rounded-lg">
                                    <h4 className="font-semibold">{item.concept}</h4>
                                    <p className="text-sm text-muted-foreground">{item.explanation}</p>
                                </div>
                            ))}
                        </AccordionContent>
                    </AccordionItem>
                </Card>
                
                <Card>
                    <AccordionItem value="texts" className="border-b-0">
                        <AccordionTrigger className="p-6">
                            <CardTitle className="flex items-center gap-2 text-lg"><Book className="text-primary"/> Important Texts</CardTitle>
                        </AccordionTrigger>
                        <AccordionContent className="p-6 pt-0 space-y-3">
                           {results.importantTexts.map((item, index) => (
                                <div key={index} className="p-3 border rounded-lg">
                                    <h4 className="font-semibold">{item.text}</h4>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                            ))}
                        </AccordionContent>
                    </AccordionItem>
                </Card>

                <Card>
                    <AccordionItem value="links" className="border-b-0">
                        <AccordionTrigger className="p-6">
                            <CardTitle className="flex items-center gap-2 text-lg"><LinkIcon className="text-primary"/> Cross-System Links</CardTitle>
                        </AccordionTrigger>
                        <AccordionContent className="p-6 pt-0 space-y-2">
                             {results.crossSystemLinks.map((item, index) => (
                                <div key={index} className="text-sm text-muted-foreground">
                                    <span className="font-semibold text-foreground">{item.system}:</span> {item.concept} &harr; {item.parallel}
                                </div>
                            ))}
                        </AccordionContent>
                    </AccordionItem>
                </Card>

                <Card>
                    <AccordionItem value="variations" className="border-b-0">
                        <AccordionTrigger className="p-6">
                            <CardTitle className="flex items-center gap-2 text-lg"><Map className="text-primary"/> Regional Variations & Practical Applications</CardTitle>
                        </AccordionTrigger>
                        <AccordionContent className="p-6 pt-0 space-y-4">
                             <div>
                                <h4 className="font-semibold mb-2">Regional Variations</h4>
                                <p className="text-sm text-muted-foreground">{results.regionalVariations}</p>
                            </div>
                             <div>
                                <h4 className="font-semibold mb-2">Practical Applications</h4>
                                <p className="text-sm text-muted-foreground">{results.practicalApplications}</p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Card>

                <Card>
                     <AccordionItem value="relevance" className="border-b-0">
                        <AccordionTrigger className="p-6">
                            <CardTitle className="flex items-center gap-2 text-lg"><Lightbulb className="text-primary"/> Modern Relevance & Unresolved Questions</CardTitle>
                        </AccordionTrigger>
                        <AccordionContent className="p-6 pt-0 space-y-4">
                            <div>
                                <h4 className="font-semibold mb-2">Modern Relevance</h4>
                                <p className="text-sm text-muted-foreground">{results.modernRelevance}</p>
                            </div>
                             <div>
                                <h4 className="font-semibold mb-2">Unresolved Questions</h4>
                                 <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                    {results.unresolvedQuestions.map((q, i) => <li key={i}>{q}</li>)}
                                 </ul>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Card>

                <Card>
                    <AccordionItem value="related" className="border-b-0">
                        <AccordionTrigger className="p-6">
                            <CardTitle className="flex items-center gap-2 text-lg"><HelpCircle className="text-primary"/> Suggested Related Topics</CardTitle>
                        </AccordionTrigger>
                        <AccordionContent className="p-6 pt-0">
                           <div className="space-y-2">
                            {results.suggestedRelatedTopics.map((topic, i) => (
                                <button key={i} onClick={() => handleRelatedTopicClick(topic)} className="w-full text-left p-2 rounded-md hover:bg-muted transition-colors flex justify-between items-center group">
                                    <span className="text-sm">{topic}</span>
                                    <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                            ))}
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                </Card>
            </Accordion>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <ModuleScreen
      themeId="research"
      header={
        <ModuleHeader
          icon={"🔬"}
          title="IKS Research Engine"
          subtitle="A deep academic research assistant for Indian Knowledge Systems."
          level={depthLevel}
        />
      }
      content={content}
    />
  );
}
