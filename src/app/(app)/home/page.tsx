'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { homeLibrary, libraryCategories } from '@/lib/data/home-library';
import { AnimatePresence, motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Logo } from '@/components/Logo';
import CategoriesGrid from '@/components/CategoriesGrid';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('explore');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const router = useRouter();

  const handleBookClick = (bookTitle: string) => {
    sessionStorage.setItem('selectedBook', bookTitle);
    router.push('/library');
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
  };
  
  const handleBackToCategories = () => {
    setSelectedCategory(null);
  };

  const filteredLibrary = selectedCategory ? homeLibrary.filter(item => item.category === selectedCategory) : [];

  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4 text-center">
        <Logo className="w-12 h-12 mx-auto mb-2 text-primary" />
        <h1 className="text-3xl font-headline font-bold text-foreground">BrahmaSetu</h1>
        <p className="text-muted-foreground text-sm">Your primary mentor for navigating ancient wisdom.</p>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-1">
          <TabsTrigger value="explore">Explore</TabsTrigger>
        </TabsList>
        <TabsContent value="explore">
          <AnimatePresence mode="wait">
            {selectedCategory ? (
              <motion.div
                key="books"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
              >
                <Card className="h-[calc(100vh-18rem)]">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{selectedCategory}</CardTitle>
                      <button onClick={handleBackToCategories} className="text-sm text-primary hover:underline">Back</button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3 h-[calc(100vh-23.5rem)] overflow-y-auto p-4">
                    {filteredLibrary.map((item) => (
                      <Card key={item.title} className="hover:bg-muted/50 cursor-pointer transition-colors" onClick={() => handleBookClick(item.title)}>
                        <CardHeader>
                          <CardTitle className="text-base font-headline">{item.title}</CardTitle>
                          <CardDescription className="text-xs">{item.description}</CardDescription>
                        </CardHeader>
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="categories"
                initial={{ opacity: 0, x: 0 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                className="h-[calc(100vh-18rem)] overflow-y-auto"
              >
                <CategoriesGrid categories={libraryCategories} onCategoryClick={handleCategoryClick} />
              </motion.div>
            )}
          </AnimatePresence>
        </TabsContent>
      </Tabs>
    </div>
  );
}
