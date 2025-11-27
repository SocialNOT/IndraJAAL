"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ModuleScreen } from "@/components/layout/ModuleScreen";
import { ModuleHeader } from "@/components/layout/ModuleHeader";
import { ModuleTabs, TabDef } from "@/components/layout/ModuleTabs";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AnimatePresence, motion } from "framer-motion";
import * as Icons from "lucide-react";
import { libraryCategories, homeLibrary } from "@/lib/data/home-library";
import { ArrowLeft, BookOpen, BrainCircuit, Loader, Languages, Copy, Download, RefreshCw, Settings, User, MessageSquare, Send, CornerDownLeft, Mic } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BookSummaryOutput } from "@/ai/flows/book-summary-generation";
import { generateBookSummaryAction, translateTextAction, type TranslateTextInput, type TranslateTextOutput, getUniversalGuideResponseAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { categoryToModuleMap, type BookCategory } from "@/lib/data/module-mapping";
import ReactMarkdown from 'react-markdown';
import { ThemeToggle } from "../ThemeToggle";


const tabs: TabDef[] = [
  { id: "explore", label: "Explore" },
  { id: "paths", label: "Paths" },
  { id: "universe", label: "Universe" },
  { id: "begin", label: "Begin" }
];

const paths = [
    { title: "Path of Knowledge", description: "For the seeker of truth and wisdom." },
    { title: "Path of Healing", description: "For those looking to restore balance." },
    { title: "Path of Inner Mastery", description: "For the practitioner of yoga and meditation." },
    { title: "Path of Devotion", description: "For the heart-centered seeker." },
    { title: "Path of Logic & Debate", description: "For the analytical mind." },
];

export function HomeModule() {
  const [activeTab, setActiveTab] = useState("explore");
  const [activeTopics, setActiveTopics] = useState<string[]>([]);
  const [activeChatTopic, setActiveChatTopic] = useState<string | null>(null);


  const addTopic = (topic: string) => {
    if (!activeTopics.includes(topic)) {
      setActiveTopics(prev => [topic, ...prev]);
    }
    setActiveChatTopic(topic);
    setActiveTab("universe");
  };

  const selectChat = (topic: string) => {
    setActiveChatTopic(topic);
  }

  const exitChat = () => {
    setActiveChatTopic(null);
  }

  return (
    <ModuleScreen
      themeId="home"
      header={
        <div className="flex items-center justify-between w-full">
            <ModuleHeader
              icon={<span>🕉️</span>}
              title={activeChatTopic ? `Chat: ${activeChatTopic}` : "IndraJAAL"}
              subtitle={activeChatTopic ? "Continuing your journey..." : "Your mentor for navigating ancient wisdom."}
            />
            <div className="flex items-center">
              <ThemeToggle />
              <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                          <Settings className="h-5 w-5" />
                      </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                          <Link href="/profile">
                              <User className="mr-2 h-4 w-4" />
                              <span>Profile</span>
                          </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                          <Settings className="mr-2 h-4 w-4" />
                          <span>Settings</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                           <MessageSquare className="mr-2 h-4 w-4" />
                          <span>Feedback</span>
                      </DropdownMenuItem>
                  </DropdownMenuContent>
              </DropdownMenu>
            </div>
        </div>
      }
      tabs={<ModuleTabs tabs={tabs} value={activeTab} onChange={setActiveTab} />}
      content={
        <HomeContent 
            tab={activeTab} 
            activeTopics={activeTopics} 
            addTopic={addTopic}
            activeChatTopic={activeChatTopic}
            selectChat={selectChat}
            exitChat={exitChat}
        />
      }
    />
  );
}

type HomeContentProps = {
  tab: string;
  activeTopics: string[];
  addTopic: (topic: string) => void;
  activeChatTopic: string | null;
  selectChat: (topic: string) => void;
  exitChat: () => void;
};


function HomeContent({ tab, activeTopics, addTopic, activeChatTopic, selectChat, exitChat }: HomeContentProps) {
  
  const CurrentView = () => {
    if (tab === "universe" && activeChatTopic) {
        return <ChatView topic={activeChatTopic} onExit={exitChat} />
    }

    switch(tab) {
        case "paths":
            return <PathsTab />;
        case "universe":
            return <UniverseTab topics={activeTopics} onSelectChat={selectChat} />;
        case "begin":
            return <BeginTab />;
        case "explore":
        default:
            return <ExploreTab onContinueReading={addTopic} />;
    }
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeChatTopic ? `chat-${activeChatTopic}` : tab}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.25 }}
      >
        <CurrentView />
      </motion.div>
    </AnimatePresence>
  );
}

type Book = typeof homeLibrary[0];

function ExploreTab({ onContinueReading }: { onContinueReading: (topic: string) => void }) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedBookId, setExpandedBookId] = useState<string | null>(null);

  const books = selectedCategory
    ? homeLibrary.filter(book => book.category === selectedCategory)
    : [];

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setExpandedBookId(null);
  }
  
  const handleToggleBook = (bookTitle: string) => {
    setExpandedBookId(prev => prev === bookTitle ? null : bookTitle);
  }

  return (
    <AnimatePresence mode="wait">
      {!selectedCategory ? (
        <motion.div
          key="grid"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 30 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-2 gap-3"
        >
          {libraryCategories.map((cat, index) => {
            const Icon = Icons[cat.icon as keyof typeof Icons] || Icons.Book;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileTap={{ scale: 0.97 }}
                whileHover={{ scale: 1.02, boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}
                className="cursor-pointer"
                onClick={() => setSelectedCategory(cat.name)}
              >
                <Card className="p-3 h-full flex flex-col justify-center">
                  <Icon className="w-6 h-6 text-primary mb-2" />
                  <h3 className="text-sm font-semibold">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground">{cat.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      ) : (
        <motion.div
          key="bookshelf"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
        >
            <div className="space-y-4">
                <Button variant="ghost" onClick={handleBackToCategories} className="mb-2">
                    <ArrowLeft className="mr-2" /> Back to Categories
                </Button>
                <h2 className="text-xl font-headline font-bold text-foreground">{selectedCategory}</h2>
                <div className="grid grid-cols-1 gap-3">
                    {books.map((book, index) => (
                        <motion.div
                            key={book.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.07 }}
                            className="group"
                        >
                            <BookshelfItem
                                book={book}
                                isExpanded={expandedBookId === book.title}
                                onToggle={() => handleToggleBook(book.title)}
                                onContinueReading={onContinueReading}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function BookshelfItem({ book, isExpanded, onToggle, onContinueReading }: { book: Book; isExpanded: boolean, onToggle: () => void; onContinueReading: (topic: string) => void; }) {
    const [summary, setSummary] = useState<BookSummaryOutput | null>(null);
    const [translatedSummary, setTranslatedSummary] = useState<BookSummaryOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isTranslating, setIsTranslating] = useState(false);
    const { toast } = useToast();
    const router = useRouter();

    const getSummary = useCallback(async (forceRegenerate = false) => {
        if (summary && !forceRegenerate) return;
        setIsLoading(true);
        setTranslatedSummary(null);
        try {
            const result = await generateBookSummaryAction({ title: book.title, author: book.author });
            setSummary(result);
        } catch (error) {
            toast({ variant: "destructive", title: "AI Error", description: "IndraJAAL was unable to generate a summary." });
        } finally {
            setIsLoading(false);
        }
    }, [book.title, book.author, summary, toast]);

    useEffect(() => {
        if (isExpanded) {
            getSummary();
        }
    }, [isExpanded, getSummary]);

    const handleCopy = () => {
        const textToCopy = summary ? `${summary.summary}\n\nKey Findings:\n${summary.keyFindings.join('\n')}` : '';
        navigator.clipboard.writeText(textToCopy);
        toast({ title: "Copied", description: "Summary copied to clipboard." });
    }

    const handleTranslate = async (language: string) => {
        if (!summary) return;
        setIsTranslating(true);
        try {
            const [translatedSummaryText, ...translatedFindings] = await Promise.all([
                translateTextAction({ textToTranslate: summary.summary, targetLanguage: language }),
                ...summary.keyFindings.map(finding => translateTextAction({ textToTranslate: finding, targetLanguage: language }))
            ]);

            setTranslatedSummary({
                summary: translatedSummaryText.translatedText,
                keyFindings: translatedFindings.map(f => f.translatedText),
            });

        } catch (error) {
             toast({ variant: "destructive", title: "Translation Error", description: "Could not translate the summary." });
        } finally {
            setIsTranslating(false);
        }
    }

    const handleContinueReading = () => {
        const targetModule = categoryToModuleMap[book.category as BookCategory] || 'research';
        onContinueReading(book.title)
    };

    const displaySummary = translatedSummary || summary;

    return (
        <Card className="p-3 bg-muted/30 hover:bg-muted/60 transition-colors overflow-hidden">
            <div onClick={onToggle} className="cursor-pointer">
                <p className="text-[10px] text-primary font-bold uppercase tracking-wider">{book.category}</p>
                <h3 className="text-md font-semibold text-foreground break-words">
                    {book.title}
                </h3>
                <p className="text-xs text-muted-foreground font-medium">{book.author || 'Ancient Seers'}</p>
            </div>
            
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        key="content"
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                            open: { opacity: 1, height: "auto", marginTop: '1rem' },
                            collapsed: { opacity: 0, height: 0, marginTop: '0rem' },
                        }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                    >
                        {isLoading || isTranslating ? (
                            <div className="flex items-center justify-center space-x-2 py-4">
                               <Loader className="animate-spin text-primary h-4 w-4" />
                               <p className="text-muted-foreground text-xs">
                                 {isTranslating ? 'Translating...' : 'IndraJAAL is reading...'}
                               </p>
                            </div>
                        ) : displaySummary ? (
                            <div className="space-y-3 pt-2 text-xs text-muted-foreground">
                                <div>
                                    <h4 className="font-semibold text-foreground mb-1">Summary</h4>
                                    <p>{displaySummary.summary}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-foreground mb-1">Key Findings</h4>
                                    <ul className="list-disc list-inside space-y-1">
                                        {displaySummary.keyFindings.map((finding, index) => (
                                            <li key={index}>{finding}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="flex items-center gap-2 border-t pt-2 mt-2">
                                     <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-7 w-7">
                                                <Languages className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem onSelect={() => handleTranslate('Hindi')}>Hindi</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => handleTranslate('Bengali')}>Bengali</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => handleTranslate('Tamil')}>Tamil</DropdownMenuItem>
                                            <DropdownMenuSeparator/>
                                            <DropdownMenuItem onSelect={() => setTranslatedSummary(null)}>Show Original</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleCopy}>
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => getSummary(true)}>
                                        <RefreshCw className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => toast({title: "Coming Soon", description: "Full text download will be available soon."})}>
                                        <Download className="h-4 w-4" />
                                    </Button>
                                    <Button variant="default" size="sm" className="ml-auto h-7" onClick={handleContinueReading}>
                                        <BookOpen className="mr-2 h-4 w-4" />
                                        Continue Reading
                                    </Button>
                                </div>
                            </div>
                        ) : (
                             <div className="text-muted-foreground text-center py-4 text-xs">
                                Could not load summary.
                             </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </Card>
    )
}


function PathsTab() {
  return (
    <div className="space-y-3">
      {paths.map((path, index) => (
         <motion.div
            key={path.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                <h3 className="text-sm font-semibold">{path.title}</h3>
                <p className="text-xs text-muted-foreground">{path.description}</p>
            </Card>
        </motion.div>
      ))}
    </div>
  );
}

function UniverseTab({ topics, onSelectChat }: { topics: string[], onSelectChat: (topic: string) => void }) {
    if (topics.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-center">
                <BrainCircuit className="w-12 h-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-semibold">Your Universe is Forming</h3>
                <p className="text-muted-foreground text-sm max-w-xs mt-2">
                    As you read and engage with texts, your personal knowledge universe will grow here. Start exploring to begin.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            <h2 className="text-lg font-headline font-bold">Your Active Topics</h2>
            {topics.map((topic, index) => (
                <motion.div
                    key={topic}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => onSelectChat(topic)}
                >
                    <Card className="p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                        <h3 className="font-semibold text-sm">{topic}</h3>
                        <p className="text-xs text-muted-foreground">Tap to continue your chat with IndraJAAL.</p>
                    </Card>
                </motion.div>
            ))}
        </div>
    );
}

type Message = {
    role: 'user' | 'model';
    content: string;
};

function ChatView({ topic, onExit }: { topic: string; onExit: () => void; }) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const callAI = useCallback(async (query: string, existingMessages: Message[]) => {
        setIsLoading(true);
        const newMessages: Message[] = [...existingMessages, { role: 'user', content: query }];
        setMessages(newMessages);

        try {
            const result = await getUniversalGuideResponseAction({ query });
            setMessages(prev => [...prev, { role: 'model', content: result.response }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'model', content: "Sorry, I encountered an error. Please try again." }]);
        } finally {
            setIsLoading(false);
        }
    }, []);
    
    useEffect(() => {
      // Auto-scroll to bottom
      if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
      }
    }, [messages]);

    useEffect(() => {
        // Initial message from AI
        const initialQuery = `Tell me more about ${topic}.`;
        callAI(initialQuery, []);
    }, [topic, callAI]);

    const handleSend = () => {
        if (input.trim()) {
            callAI(input, messages);
            setInput('');
        }
    };

    return (
        <div className="h-full flex flex-col">
            <Button variant="ghost" onClick={onExit} className="mb-2 self-start">
                <ArrowLeft className="mr-2" /> Back to Universe
            </Button>
            
            <div ref={scrollAreaRef} className="flex-1 overflow-y-auto space-y-4 pr-2 -mr-2">
                {messages.map((msg, index) => (
                    <div key={index} className={cn("flex items-start gap-3", msg.role === 'user' ? 'justify-end' : '')}>
                        {msg.role === 'model' && <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-bold">🕉️</div>}
                        <div className={cn(
                            "p-3 rounded-lg max-w-sm prose prose-sm",
                            msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                        )}>
                            <ReactMarkdown>{msg.content}</ReactMarkdown>
                        </div>
                    </div>
                ))}
                {isLoading && (
                     <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-bold">🕉️</div>
                        <div className="p-3 rounded-lg bg-muted">
                            <Loader className="animate-spin text-muted-foreground h-5 w-5" />
                        </div>
                    </div>
                )}
            </div>

            <div className="mt-4 flex items-center gap-2">
                <Input 
                    value={input} 
                    onChange={e => setInput(e.target.value)}
                    placeholder="Ask a follow-up question..."
                    onKeyDown={e => e.key === 'Enter' && handleSend()}
                    disabled={isLoading}
                />
                <Button onClick={() => router.push('/record')} variant="ghost" size="icon" disabled={isLoading}>
                    <Mic />
                </Button>
                <Button onClick={handleSend} disabled={isLoading}>
                    <Send />
                </Button>
            </div>
             <p className="text-xs text-muted-foreground mt-2 text-center">
               IndraJAAL may provide inaccurate information.
            </p>
        </div>
    );
}


function BeginTab() {
  return (
    <div className="space-y-6">
        <Card className="p-4">
            <h3 className="font-semibold mb-3">What draws you today?</h3>
            <RadioGroup defaultValue="curiosity" className="gap-3">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="wisdom" id="wisdom" />
                    <Label htmlFor="wisdom" className="font-normal">Wisdom</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="healing" id="healing" />
                    <Label htmlFor="healing" className="font-normal">Healing</Label>
                </div>
                 <div className="flex items-center space-x-2">
                    <RadioGroupItem value="curiosity" id="curiosity" />
                    <Label htmlFor="curiosity" className="font-normal">Curiosity</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="peace" id="peace" />
                    <Label htmlFor="peace" className="font-normal">Peace</Label>
                </div>
            </RadioGroup>
        </Card>

        <Card className="p-4">
            <h3 className="font-semibold mb-3">How deep do you wish to go?</h3>
            <RadioGroup defaultValue="light" className="gap-3">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="light" id="light" />
                    <Label htmlFor="light" className="font-normal">Light Exploration</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="focused" id="focused" />
                    <Label htmlFor="focused" className="font-normal">Focused Study</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="immersion" id="immersion" />
                    <Label htmlFor="immersion" className="font-normal">Total Immersion</Label>
                </div>
            </RadioGroup>
        </Card>
        <Button className="w-full">Personalize My Journey</Button>
    </div>
  );
}
