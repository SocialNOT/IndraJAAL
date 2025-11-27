"use client";

import { useState } from "react";
import { ModuleScreen } from "@/components/layout/ModuleScreen";
import { ModuleHeader } from "@/components/layout/ModuleHeader";
import { ModuleTabs, TabDef } from "@/components/layout/ModuleTabs";
import { ConceptsTab } from "@/app/(app)/psychology/tabs/ConceptsTab";
import { PracticesTab } from "@/app/(app)/psychology/tabs/PracticesTab";
import { JournalTab } from "@/app/(app)/psychology/tabs/JournalTab";
import { ReflectTab } from "@/app/(app)/psychology/tabs/ReflectTab";

const tabs: TabDef[] = [
  { id: "concepts", label: "Concepts" },
  { id: "practices", label: "Practices" },
  { id: "journal", label: "Journal" },
  { id: "reflect", label: "Reflect" }
];

export function PsychologyModule() {
  const [active, setActive] = useState("concepts");

  return (
    <ModuleScreen
      themeId="psychology"
      header={
        <ModuleHeader
          icon={<span>🧠</span>}
          title="Psychology Engine"
          subtitle="Understand your patterns, gently."
          level="Reflective"
        />
      }
      tabs={<ModuleTabs tabs={tabs} value={active} onChange={setActive} />}
      content={<PsychologyContent tab={active} />}
    />
  );
}

function PsychologyContent({ tab }: { tab: string }) {
  if (tab === "practices") return <PracticesTab />;
  if (tab === "journal") return <JournalTab />;
  if (tab === "reflect") return <ReflectTab />;
  return <ConceptsTab />;
}
