"use client";

import { useState } from "react";
import { ModuleScreen } from "@/components/layout/ModuleScreen";
import { ModuleHeader } from "@/components/layout/ModuleHeader";
import { ModuleTabs, TabDef } from "@/components/layout/ModuleTabs";
import { StartersTab } from "@/app/(app)/knowledge/tabs/StartersTab";
import { LibraryTab } from "@/app/(app)/knowledge/tabs/LibraryTab";
import { ConceptsTab } from "@/app/(app)/knowledge/tabs/ConceptsTab";
import { MapTab } from "@/app/(app)/knowledge/tabs/MapTab";

const tabs: TabDef[] = [
  { id: "starters", label: "Starters" },
  { id: "library", label: "Library" },
  { id: "concepts", label: "Concepts" },
  { id: "map", label: "Map" }
];

export function KnowledgeModule() {
  const [activeTab, setActiveTab] = useState("starters");

  return (
    <ModuleScreen
      themeId="knowledge"
      header={
        <ModuleHeader
          icon={<span>📘</span>}
          title="Knowledge Engine"
          subtitle="Ordered wisdom, clearly explained."
          level="Structured"
        />
      }
      tabs={<ModuleTabs tabs={tabs} value={activeTab} onChange={setActiveTab} />}
      content={<KnowledgeContent tab={activeTab} />}
    />
  );
}

function KnowledgeContent({ tab }: { tab: string }) {
  if (tab === "library") return <LibraryTab />;
  if (tab === "concepts") return <ConceptsTab />;
  if (tab === "map") return <MapTab />;
  return <StartersTab />;
}
