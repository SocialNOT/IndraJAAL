"use client";

import { useState } from "react";
import { ModuleScreen } from "@/components/layout/ModuleScreen";
import { ModuleHeader } from "@/components/layout/ModuleHeader";
import { ModuleTabs, TabDef } from "@/components/layout/ModuleTabs";
import { TopicsTab } from "./tabs/TopicsTab";
import { ScienceResearchTab } from "./tabs/ScienceResearchTab";
import { CompareTab } from "./tabs/CompareTab";
import { LabTab } from "./tabs/LabTab";

const tabs: TabDef[] = [
  { id: "topics", label: "Topics" },
  { id: "research", label: "Research" },
  { id: "compare", label: "Compare" },
  { id: "lab", label: "Lab" }
];

export default function SciencePage() {
  const [activeTab, setActiveTab] = useState("topics");

  return (
    <ModuleScreen
      themeId="science"
      header={
        <ModuleHeader
          icon={<span>⚛️</span>}
          title="Science Engine"
          subtitle="Understand the world through evidence and experiment."
          level="Student"
        />
      }
      tabs={<ModuleTabs tabs={tabs} value={activeTab} onChange={setActiveTab} />}
      content={<ScienceContent tab={activeTab} />}
    />
  );
}

function ScienceContent({ tab }: { tab: string }) {
  if (tab === "research") return <ScienceResearchTab />;
  if (tab === "compare") return <CompareTab />;
  if (tab === "lab") return <LabTab />;
  return <TopicsTab />;
}
