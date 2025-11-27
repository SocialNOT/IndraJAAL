
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ModuleScreen } from "@/components/layout/ModuleScreen";
import { ModuleHeader } from "@/components/layout/ModuleHeader";
import { ModuleTabs, TabDef } from "@/components/layout/ModuleTabs";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AnimatePresence, motion } from "framer-motion";
import * as Icons from "lucide-react";
import { libraryCategories, homeLibrary } from "@/lib/data/home-library";
import { ArrowLeft } from "lucide-react";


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
        <ModuleHeader
          icon={<span>🕉️</span>}
          title="BrahmaSetu"
          subtitle="Your mentor for navigating ancient wisdom."
          level="Seeker"
        />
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

function ExploreTab() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const books = selectedCategory
    ? homeLibrary.filter(book => book.category === selectedCategory)
    : [];

  return (
    <AnimatePresence mode="wait">
      {selectedCategory ? (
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
            onBack={() => setSelectedCategory(null)}
          />
        </motion.div>
      ) : (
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
      )}
    </AnimatePresence>
  );
}

function BookshelfView({ category, books, onBack }: { category: string; books: typeof homeLibrary, onBack: () => void }) {
  return (
    <div className="space-y-4">
       <Button variant="ghost" onClick={onBack} className="mb-2">
        <ArrowLeft className="mr-2" /> Back to Categories
      </Button>
      <h2 className="text-xl font-headline font-bold text-foreground">{category}</h2>
      <div className="space-y-2">
        {books.map((book, index) => (
          <motion.div
            key={book.title}
            initial={{ opacity: 0, y: 20, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: index * 0.07, type: "spring", stiffness: 300, damping: 25 }}
            className="origin-bottom"
          >
            <Card className="p-3 transition-colors hover:bg-muted/50 cursor-pointer">
              <h3 className="text-sm font-semibold">{book.title}</h3>
            </Card>
          </motion.div>
        ))}
      </div>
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
