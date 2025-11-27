"use client";

import { useState } from "react";
import { ModuleScreen } from "@/components/layout/ModuleScreen";
import { ModuleHeader } from "@/components/layout/ModuleHeader";
import { ModuleTabs, TabDef } from "@/components/layout/ModuleTabs";
import { DoshaTab } from "@/app/(app)/ayurveda/tabs/DoshaTab";
import { LifestyleTab } from "@/app/(app)/ayurveda/tabs/LifestyleTab";
import { FoodTab } from "@/app/(app)/ayurveda/tabs/FoodTab";
import { AyurvedaLearnTab } from "@/app/(app)/ayurveda/tabs/AyurvedaLearnTab";

const tabs: TabDef[] = [
  { id: "dosha", label: "Dosha" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "food", label: "Food" },
  { id: "learn", label: "Learn" }
];

export function AyurvedaModule() {
  const [active, setActive] = useState("dosha");

  return (
    <ModuleScreen
      themeId="ayurveda"
      header={
        <ModuleHeader
          icon={<span>🌿</span>}
          title="Ayurveda Engine"
          subtitle="Learn balance through body, mind, and elements."
          level="Student"
        />
      }
      tabs={<ModuleTabs tabs={tabs} value={active} onChange={setActive} />}
      content={<AyurvedaContent tab={active} />}
    />
  );
}

function AyurvedaContent({ tab }: { tab: string }) {
  if (tab === "lifestyle") return <LifestyleTab />;
  if (tab === "food") return <FoodTab />;
  if (tab === "learn") return <AyurvedaLearnTab />;
  return <DoshaTab />;
}
