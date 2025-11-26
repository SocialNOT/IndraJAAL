"use client";

import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BottomNav from "./BottomNav";
import { FloatingOrb } from "./FloatingOrb";


type ModuleScreenProps = {
  themeId:
    | "home"
    | "research"
    | "knowledge"
    | "shastra"
    | "psychology"
    | "ayurveda"
    | "science";
  header: ReactNode;
  tabs?: ReactNode;
  content: ReactNode;
};

export function ModuleScreen({ themeId, header, tabs, content }: ModuleScreenProps) {
  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-background text-foreground">

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/90 via-background/85 to-background/95" />

      <div className="relative z-10 flex h-full flex-col">
        <header className="px-4 pt-4 pb-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={themeId + "-header"}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {header}
            </motion.div>
          </AnimatePresence>
        </header>

        {tabs && (
          <div className="px-4 pb-2">{tabs}</div>
        )}

        <main className="relative flex-1 overflow-y-auto px-4 pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={themeId + "-content"}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {content}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      
      <FloatingOrb themeId={themeId} />

      <BottomNav />
    </div>
  );
}
