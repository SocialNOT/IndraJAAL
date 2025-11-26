"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { homeLibrary, libraryCategories } from '@/lib/data/home-library';
import CategoriesGrid from '@/components/CategoriesGrid';
import { ModuleScreen } from '@/components/layout/ModuleScreen';
import { ModuleHeader } from '@/components/layout/ModuleHeader';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function HomePage() {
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

  const content = (
      <AnimatePresence mode="wait">
        {selectedCategory ? (
          <motion.div
            key="books"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <div className="space-y-3 h-[calc(100vh-12rem)] overflow-y-auto">
              {filteredLibrary.map((item) => (
                <Card key={item.title} className="hover:bg-muted/50 cursor-pointer transition-colors" onClick={() => handleBookClick(item.title)}>
                  <CardHeader>
                    <CardTitle className="text-sm font-headline">{item.title}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="categories"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: 50 }}
            className="h-[calc(100vh-10rem)] overflow-y-auto"
          >
            <CategoriesGrid categories={libraryCategories} onCategoryClick={handleCategoryClick} />
          </motion.div>
        )}
      </AnimatePresence>
  );

  return (
    <ModuleScreen
      themeId="home"
      header={
        <ModuleHeader
          icon={
            selectedCategory ? (
              <button onClick={handleBackToCategories} className="flex items-center justify-center w-full h-full">
                <ArrowLeft/>
              </button>
            ) : "🏠"
          }
          title={selectedCategory || "IKS Library"}
          subtitle={selectedCategory ? "Select a text to explore" : "Your gateway to Indian Knowledge Systems."}
        />
      }
      content={content}
    />
  );
}
