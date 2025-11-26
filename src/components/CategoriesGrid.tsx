'use client';

import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';

type Category = {
  name: string;
  icon: keyof typeof Icons;
};

type CategoriesGridProps = {
  categories: Category[];
  onCategoryClick: (categoryName: string) => void;
};

const gridLayouts = [
  // 3-item row
  {
    fr: ['1fr', '1fr', '1fr'],
    aspect: ['1/1', '1/1', '1/1']
  },
  // 2-item row
  {
    fr: ['1.5fr', '1fr'],
    aspect: ['1/1', '1/1']
  },
  // 3-item row
  {
    fr: ['1fr', '1fr', '1fr'],
    aspect: ['1/1', '1/1', '1/1']
  },
  // 2-item row
  {
    fr: ['1fr', '1.5fr'],
    aspect: ['1/1', '1/1']
  },
];

const getLayoutForIndex = (index: number) => {
  if (index < 3) return gridLayouts[0]; // First row of 3
  if (index < 5) return gridLayouts[1]; // Second row of 2
  if (index < 8) return gridLayouts[2]; // Third row of 3
  if (index < 10) return gridLayouts[3]; // Fourth row of 2
  return { fr: [], aspect: [] };
};

const getGridItemStyle = (index: number) => {
  let layout;
  let itemIndexInRow;
  if (index < 3) {
    layout = gridLayouts[0];
    itemIndexInRow = index;
  } else if (index < 5) {
    layout = gridLayouts[1];
    itemIndexInRow = index - 3;
  } else if (index < 8) {
    layout = gridLayouts[2];
    itemIndexInRow = index - 5;
  } else {
    layout = gridLayouts[3];
    itemIndexInRow = index - 8;
  }
  
  return {
    gridColumn: `span ${layout.fr[itemIndexInRow]?.replace('fr', '') || 1}`,
    aspectRatio: layout.aspect[itemIndexInRow] || '1/1',
  };
};

export default function CategoriesGrid({ categories, onCategoryClick }: CategoriesGridProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0 },
  };

  return (
    <motion.div
      className="grid grid-cols-3 gap-2 p-2"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {categories.map((category, index) => {
        const Icon = Icons[category.icon] as React.ElementType || Icons.Book;
        const isRowOfTwo = (index >= 3 && index <= 4) || (index >= 8 && index <= 9);
        const colSpan = isRowOfTwo ? (index === 3 || index === 9 ? 'col-span-2' : 'col-span-1') : 'col-span-1';
        
        let gridClasses = 'col-span-1 aspect-square';
        if (index === 3) gridClasses = 'col-span-2 aspect-video';
        if (index === 4) gridClasses = 'col-span-1 aspect-square';
        if (index >= 5 && index <= 7) gridClasses = 'col-span-1 aspect-square';
        if (index === 8) gridClasses = 'col-span-1 aspect-square';
        if (index === 9) gridClasses = 'col-span-2 aspect-video';


        return (
          <motion.div
            key={category.name}
            variants={itemVariants}
            className={cn(
              'col-span-1',
               // 3-item row
              index < 3 ? 'aspect-square' : '',
              // 2-item row
              index === 3 ? 'col-span-2' : '',
              index === 4 ? 'col-span-1' : '',
              // 3-item row
              index >= 5 && index < 8 ? 'aspect-square' : '',
              // 2-item row
              index === 8 ? 'col-span-1' : '',
              index === 9 ? 'col-span-2' : ''
            )}
          >
            <Card
              className="h-full w-full flex flex-col items-center justify-center hover:bg-muted/50 cursor-pointer transition-colors text-center p-2"
              onClick={() => onCategoryClick(category.name)}
            >
              <Icon className="w-8 h-8 text-primary mb-2" />
              <CardTitle className="text-sm font-headline">{category.name}</CardTitle>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
