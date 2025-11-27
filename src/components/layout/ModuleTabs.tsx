
"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";

export type TabDef = { id: string; label: string };

type Props = {
  tabs: TabDef[];
  value: string;
  onChange: (val: string) => void;
};

export function ModuleTabs({ tabs, value, onChange }: Props) {
  const [indicatorProps, setIndicatorProps] = useState({ left: 0, width: 0 });
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!listRef.current) return;
    const active = listRef.current.querySelector<HTMLButtonElement>(`button[data-value="${value}"]`);
    if (active) {
      const rect = active.getBoundingClientRect();
      const parentRect = listRef.current.getBoundingClientRect();
      setIndicatorProps({ left: rect.left - parentRect.left, width: rect.width });
    }
  }, [value, tabs.length]);

  return (
    <Tabs value={value} onValueChange={onChange} className="my-2">
      <div ref={listRef} className="relative">
        <TabsList className="grid w-full grid-flow-col auto-cols-[minmax(0,_1fr)] rounded-full bg-muted/60 p-1 h-auto">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              data-value={tab.id}
              className="relative z-10 text-xs sm:text-sm h-8"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <motion.div
          className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-background shadow-md"
          animate={{ left: indicatorProps.left, width: indicatorProps.width }}
          transition={{ type: "spring", stiffness: 220, damping: 25 }}
        />
      </div>
    </Tabs>
  );
}

    