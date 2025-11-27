"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Sun, BrainCircuit, Shield, Microscope, Home, FlaskConical } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from "framer-motion";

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

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-sm border-t border-border/50 z-50">
      <nav className="flex justify-around items-center h-full max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.label} href={item.href} className="relative flex-1 h-full flex items-center justify-center">
              <div
                className={cn(
                  "flex flex-col items-center justify-center gap-1 transition-colors duration-200",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className={cn("w-5 h-5")} />
                <span className="text-[10px] font-medium hidden md:inline">{item.label}</span>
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
