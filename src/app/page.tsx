"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HomeModule } from "@/components/modules/HomeModule";
import { ResearchModule } from "@/components/modules/ResearchModule";
import { KnowledgeModule } from "@/components/modules/KnowledgeModule";
import { ShastraModule } from "@/components/modules/ShastraModule";
import { PsychologyModule } from "@/components/modules/PsychologyModule";
import { AyurvedaModule } from "@/components/modules/AyurvedaModule";
import { ScienceModule } from "@/components/modules/ScienceModule";
import BottomNav from "@/components/layout/BottomNav";

export type ModuleId =
  | "home"
  | "research"
  | "knowledge"
  | "shastra"
  | "psychology"
  | "ayurveda"
  | "science";

const moduleComponents: Record<ModuleId, React.ComponentType<any>> = {
  home: HomeModule,
  research: ResearchModule,
  knowledge: KnowledgeModule,
  shastra: ShastraModule,
  psychology: PsychologyModule,
  ayurveda: AyurvedaModule,
  science: ScienceModule,
};

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>("home");

  const CurrentModule = moduleComponents[activeModule];

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-background text-foreground">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeModule}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="h-full w-full"
        >
          <CurrentModule />
        </motion.div>
      </AnimatePresence>
      <BottomNav activeModule={activeModule} setActiveModule={setActiveModule} />
    </div>
  );
}
