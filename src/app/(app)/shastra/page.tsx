"use client";

import { useState } from "react";
import { ModuleScreen } from "@/components/layout/ModuleScreen";
import { ModuleHeader } from "@/components/layout/ModuleHeader";
import { ModuleTabs, TabDef } from "@/components/layout/ModuleTabs";
import { getMantraGuideResponseAction } from "@/app/actions";
import { MantrasTab } from "./tabs/MantrasTab";
import { TeachingsTab } from "./tabs/TeachingsTab";
import { RitualsTab } from "./tabs/RitualsTab";
import { ShastraAskTab } from "./tabs/ShastraAskTab";

const tabs: TabDef[] = [
  { id: "mantras", label: "Mantras" },
  { id: "teachings", label: "Teachings" },
  { id: "rituals", label: "Rituals" },
  { id: "ask", label: "Ask" },
];

export default function ShastraPage() {
  const [activeTab, setActiveTab] = useState("mantras");
  
  return (
    <ModuleScreen
      themeId="shastra"
      header={
        <ModuleHeader
          icon={<span>🕉️</span>}
          title="Shastra Engine"
          subtitle="Enter the world of mantras, rituals, and teachings."
          level="Student"
        />
      }
      tabs={<ModuleTabs tabs={tabs} value={activeTab} onChange={setActiveTab} />}
      content={<ShastraContent tab={activeTab} />}
    />
  );
}

function ShastraContent({ tab }: { tab: string }) {
  if (tab === "teachings") return <TeachingsTab />;
  if (tab === "rituals") return <RitualsTab />;
  if (tab === "ask") return <ShastraAskTab />;
  return <MantrasTab />;
}