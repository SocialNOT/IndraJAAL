
"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ModuleScreen } from "@/components/layout/ModuleScreen";
import { ModuleHeader } from "@/components/layout/ModuleHeader";
import { ModuleTabs, TabDef } from "@/components/layout/ModuleTabs";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AnimatePresence, motion } from "framer-motion";
import * as Icons from "lucide-react";
import { libraryCategories, homeLibrary } from "@/lib/data/home-library";
import { ArrowLeft, BookOpen, BrainCircuit, Loader, Languages, Copy, Download, RefreshCw, Settings, User, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BookSummaryOutput } from "@/ai/flows/book-summary-generation";
import { generateBookSummaryAction, translateTextAction, type TranslateTextInput, type TranslateTextOutput } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";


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

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("explore");

  return (
    <ModuleScreen
      themeId="home"
      header={
        <div className="flex items-center justify-between w-full">
            <ModuleHeader
              icon={<span>🕉️</span>}
              title="IndraJAAL"
              subtitle="Your mentor for navigating ancient wisdom."
            />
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
      }
      tabs={<ModuleTabs tabs={tabs} value={activeTab} onChange={setActiveTab} />}
      content={<HomeContent tab={activeTab} />}
    />
  );
}

function HomeContent({ tab }: { tab: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.25 }}
      >
        {tab === "paths" && <PathsTab />}
        {tab === "universe" && <UniverseTab />}
        {tab === "begin" && <BeginTab />}
        {tab === "explore" && <ExploreTab />}
      </motion.div>
    </AnimatePresence>
  );
}

type Book = typeof homeLibrary[0];

function ExploreTab() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const books = selectedCategory
    ? homeLibrary.filter(book => book.category === selectedCategory)
    : [];
  
  const handleSelectBook = (book: Book) => {
    setSelectedBook(book);
  };

  const handleBackToBookshelf = () => {
    setSelectedBook(null);
  }

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSelectedBook(null);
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
      ) : !selectedBook ? (
        <motion.div
          key="bookshelf"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
        >
          <BookshelfView
            category={selectedCategory}
            books={books}
            onSelectBook={handleSelectBook}
            onBack={handleBackToCategories}
          />
        </motion.div>
      ) : (
         <motion.div
          key="book-view"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
            <BookView book={selectedBook} onBack={handleBackToBookshelf} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function BookshelfView({ category, books, onSelectBook, onBack }: { category: string; books: Book[], onSelectBook: (book: Book) => void; onBack: () => void }) {
  return (
    <div className="space-y-4">
      <Button variant="ghost" onClick={onBack} className="mb-2">
        <ArrowLeft className="mr-2" /> Back to Categories
      </Button>
      <h2 className="text-xl font-headline font-bold text-foreground">{category}</h2>
      <div className="grid grid-cols-2 gap-4">
        {books.map((book, index) => (
          <motion.div
            key={book.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            className="cursor-pointer group"
            onClick={() => onSelectBook(book)}
          >
            <div className="relative aspect-[3/4] p-4 flex items-end justify-center rounded-md bg-muted/50 border shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
              <div
                className="absolute inset-0 rounded-md bg-card/80 transition-colors duration-300 group-hover:bg-card"
                style={{
                  clipPath: 'polygon(0 5%, 100% 0, 100% 95%, 0% 100%)',
                  transform: 'rotate(-2deg)'
                }}
              />
              <div
                className="absolute inset-0 rounded-md bg-card/60 transition-colors duration-300 group-hover:bg-card/80"
                style={{
                  clipPath: 'polygon(0 3%, 100% 0, 100% 97%, 0% 100%)',
                  transform: 'rotate(2deg)'
                }}
              />
              <div className="relative z-10 text-center">
                <h3 className="text-xs font-semibold text-foreground break-words line-clamp-3 p-1">
                  {book.title}
                </h3>
              </div>
            </div>

            <div className="text-center mt-2">
              <p className="text-xs text-muted-foreground font-medium truncate">{book.author || 'Ancient Seers'}</p>
              <p className="text-xs text-primary font-semibold group-hover:underline">Read Now</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

const indianLanguages = [
    "Hindi", "Bengali", "Tamil", "Telugu", "Marathi", "Gujarati", "Kannada", "Malayalam", "Punjabi",
];

function BookView({ book, onBack }: { book: Book, onBack: () => void }) {
    const [summary, setSummary] = useState<BookSummaryOutput | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isTranslating, setIsTranslating] = useState(false);
    const { toast } = useToast();

    const getSummary = useCallback(async () => {
        setIsLoading(true);
        try {
            const result = await generateBookSummaryAction({ title: book.title, author: book.author });
            setSummary(result);
        } catch (error) {
            console.error("Failed to get book summary:", error);
            toast({
                variant: "destructive",
                title: "AI Error",
                description: "IndraJAAL was unable to generate a summary for this text.",
            });
        } finally {
            setIsLoading(false);
        }
    }, [book, toast]);

    useEffect(() => {
        if (book) {
            getSummary();
        }
    }, [book, getSummary]);

    const handleCopy = () => {
        if (summary) {
            const textToCopy = `Title: ${book.title}\n\nSummary:\n${summary.summary}\n\nKey Findings:\n${summary.keyFindings.join('\n- ')}`;
            navigator.clipboard.writeText(textToCopy);
            toast({ title: "Copied to clipboard!" });
        }
    };

    const handleDownload = () => {
        if (summary) {
            const textToDownload = `Title: ${book.title}\nAuthor: ${book.author || 'Ancient Seers'}\n\nSummary:\n${summary.summary}\n\nKey Findings:\n- ${summary.keyFindings.join('\n- ')}`;
            const blob = new Blob([textToDownload], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${book.title.replace(/ /g, '_')}_summary.txt`;
            a.click();
            URL.revokeObjectURL(url);
            toast({ title: "Download started." });
        }
    };
    
    const handleTranslate = async (language: string) => {
        if (!summary) return;
        setIsTranslating(true);
        try {
            const fullText = `Summary:\n${summary.summary}\n\nKey Findings:\n${summary.keyFindings.join('\n- ')}`;
            const result = await translateTextAction({ textToTranslate: fullText, targetLanguage: language });
            
            // Simple parsing of the translated text
            const [summaryPart, findingsPart] = result.translatedText.split('Key Findings:');
            const translatedSummary = summaryPart.replace('Summary:', '').trim();
            const translatedFindings = findingsPart ? findingsPart.trim().split('\n- ').filter(s => s) : [];

            setSummary({
                summary: translatedSummary,
                keyFindings: translatedFindings,
            });

            toast({ title: `Translated to ${language}` });

        } catch (error) {
             toast({
                variant: "destructive",
                title: "Translation Error",
                description: "Could not translate the text.",
            });
        } finally {
            setIsTranslating(false);
        }
    };


    return (
        <div className="space-y-4 pb-8">
            <Button variant="ghost" onClick={onBack} className="mb-2">
                <ArrowLeft className="mr-2" /> Back to Bookshelf
            </Button>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">{book.title}</CardTitle>
                    <CardDescription>{book.category}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center space-y-4 py-8">
                           <Loader className="animate-spin text-primary" />
                           <p className="text-muted-foreground text-sm">IndraJAAL is reading...</p>
                        </div>
                    ) : summary ? (
                        <>
                            <div>
                                <h4 className="font-semibold text-sm mb-2">Summary</h4>
                                <p className="text-muted-foreground text-sm">
                                    {summary.summary}
                                </p>
                            </div>
                             <div>
                                <h4 className="font-semibold text-sm mb-2">Key Findings</h4>
                                <ul className="list-disc list-inside text-muted-foreground text-sm space-y-1">
                                    {summary.keyFindings.map((finding, index) => (
                                        <li key={index}>{finding}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex items-center justify-center gap-2 pt-4">
                               <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8" disabled={isTranslating}>
                                            <Languages className="w-4 h-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="center">
                                        {indianLanguages.map(lang => (
                                            <DropdownMenuItem key={lang} onSelect={() => handleTranslate(lang)}>
                                                {lang}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCopy}>
                                    <Copy className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleDownload}>
                                    <Download className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={getSummary}>
                                    <RefreshCw className={cn("w-4 h-4", (isLoading || isTranslating) && "animate-spin")} />
                                </Button>
                            </div>
                        </>
                    ) : (
                         <div className="text-muted-foreground text-center py-8">
                            Could not load summary.
                         </div>
                    )}
                </CardContent>
                <CardFooter className="flex flex-col gap-2">
                   <Button className="w-full" disabled={isLoading}>
                        <BrainCircuit className="mr-2" /> Read with IndraJAAL
                    </Button>
                    <Button variant="outline" className="w-full" disabled={isLoading}>
                        <BookOpen className="mr-2" /> View Original Source
                    </Button>
                </CardFooter>
            </Card>
        </div>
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

function UniverseTab() {
    return (
        <div className="flex items-center justify-center h-64">
            <p className="text-muted-foreground text-center">
                Knowledge Constellation coming soon.
            </p>
        </div>
    )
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
