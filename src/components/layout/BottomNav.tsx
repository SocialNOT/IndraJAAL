"use client";

import { usePathname } from 'next/navigation';
import { BookOpen, Sun, BrainCircuit, Shield, Microscope, Home, FlaskConical, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from "framer-motion";
import { useState } from 'react';
import type { ModuleId } from '@/app/page';
import { useRouter } from 'next/navigation';


const navItems: { id: ModuleId, label: string, icon: React.ElementType }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'research', label: 'Research', icon: FlaskConical },
  { id: 'knowledge', label: 'Knowledge', icon: BookOpen },
  { id: 'shastra', label: 'Shastra', icon: Sun },
  { id: 'psychology', label: 'Psychology', icon: BrainCircuit },
  { id: 'ayurveda', label: 'Ayurveda', icon: Shield },
  { id: 'science', label: 'Science', icon: Microscope },
];

type BottomNavProps = {
    activeModule: ModuleId;
    setActiveModule: (id: ModuleId) => void;
}

export default function BottomNav({ activeModule, setActiveModule }: BottomNavProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const router = useRouter();


  const handleNavigation = (id: ModuleId | 'more') => {
      if (id === 'more') {
        router.push('/more');
      } else {
        setActiveModule(id);
      }
  }

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-sm border-t border-border/50 z-50">
      <nav className="flex justify-around items-center h-full max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = activeModule === item.id;
          const isHovered = hoveredItem === item.id;

          return (
            <div 
              key={item.label} 
              onClick={() => handleNavigation(item.id)}
              className="relative flex-1 h-full flex items-center justify-center group cursor-pointer"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div
                className={cn(
                  "flex flex-col items-center justify-center gap-1 transition-colors duration-200",
                )}
              >
                <item.icon className={cn(
                    "w-5 h-5 transition-colors",
                    (isActive || isHovered) ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                )} />
                <span className={cn(
                  "text-[10px] font-medium transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100",
                  isActive || isHovered ? "opacity-100" : "opacity-0",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}>{item.label}</span>
              </div>
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-active-indicator"
                  className="absolute bottom-0 h-0.5 w-8 rounded-full bg-primary"
                />
              )}
            </div>
          );
        })}
        <div 
            onClick={() => handleNavigation('more')}
            className="relative flex-1 h-full flex items-center justify-center group cursor-pointer"
            onMouseEnter={() => setHoveredItem('more')}
            onMouseLeave={() => setHoveredItem(null)}
        >
             <div className="flex flex-col items-center justify-center gap-1 transition-colors duration-200">
                <MoreHorizontal className={cn(
                    "w-5 h-5 transition-colors text-muted-foreground group-hover:text-primary",
                    usePathname() === '/more' && 'text-primary'
                )} />
                 <span className={cn(
                  "text-[10px] font-medium transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100 opacity-0",
                   (hoveredItem === 'more' || usePathname() === '/more') && 'opacity-100',
                   usePathname() === '/more' ? "text-primary" : "text-muted-foreground"
                )}>More</span>
            </div>
             {usePathname() === '/more' && (
                <motion.div
                  layoutId="bottom-nav-active-indicator"
                  className="absolute bottom-0 h-0.5 w-8 rounded-full bg-primary"
                />
              )}
        </div>
      </nav>
    </footer>
  );
}
