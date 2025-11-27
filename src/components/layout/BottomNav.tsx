"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Sun, BrainCircuit, Shield, Microscope, Home, FlaskConical } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from "framer-motion";
import { useState } from 'react';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/research', label: 'Research', icon: FlaskConical },
  { href: '/knowledge', label: 'Knowledge', icon: BookOpen },
  { href: '/shastra', label: 'Shastra', icon: Sun },
  { href: '/psychology', label: 'Psychology', icon: BrainCircuit },
  { href: '/ayurveda', label: 'Ayurveda', icon: Shield },
  { href: '/science', label: 'Science', icon: Microscope },
];

export default function BottomNav() {
  const pathname = usePathname();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-sm border-t border-border/50 z-50">
      <nav className="flex justify-around items-center h-full max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const isHovered = hoveredItem === item.href;

          return (
            <Link 
              key={item.label} 
              href={item.href} 
              className="relative flex-1 h-full flex items-center justify-center group"
              onMouseEnter={() => setHoveredItem(item.href)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => setHoveredItem(item.href)}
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
            </Link>
          );
        })}
      </nav>
    </footer>
  );
}
