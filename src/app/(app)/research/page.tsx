"use client";

import { useState } from "react";
import { ModuleScreen } from "@/components/layout/ModuleScreen";
import { ModuleHeader } from "@/components/layout/ModuleHeader";
import { ModuleTabs, TabDef } from "@/components/layout/ModuleTabs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const tabs: TabDef[] = [
  { id: "overview", label: "Overview" },
  { id: "ask", label: "Ask" },
  { id: "sources", label: "Sources" },
  { id: "insights", label: "Insights" }
];

export default function ResearchPage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <ModuleScreen
      themeId="research"
      header={
        <ModuleHeader
          icon={<span>🔬</span>}
          title="IKS Research Engine"
          subtitle="Investigate topics across time and tradition."
          level="Scholar"
        />
      }
      tabs={<ModuleTabs tabs={tabs} value={activeTab} onChange={setActiveTab} />}
      content={<ResearchContent tab={activeTab} />}
    />
  );
}

function ResearchContent({ tab }: { tab: string }) {
  switch (tab) {
    case "ask":
      return <AskTab />;
    case "sources":
      return <SourcesTab />;
    case "insights":
      return <InsightsTab />;
    default:
      return <OverviewTab />;
  }
}

function OverviewTab() {
  const presetTopics = [
    "Origins of Ayurveda",
    "Darshanas and their core differences",
    "History of Yoga practice",
    "Evolution of Vedic ritual"
  ];

  return (
    <div className="space-y-4 pb-4">
      <div className="space-y-2">
        <label className="text-xs font-medium">What do you want to research?</label>
        <Input placeholder="e.g. Samkhya and Yoga relationship" />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium">Focus area</label>
        <div className="flex flex-wrap gap-2">
          {["Philosophy", "Medicine", "Astronomy", "Ritual", "Law", "Arts"].map((tag) => (
            <button
              key={tag}
              className="rounded-full border px-3 py-1 text-xs text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium">Depth</label>
        <div className="flex gap-2">
          {["Basic", "Intermediate", "Scholar"].map((lvl) => (
            <button
              key={lvl}
              className="flex-1 rounded-full border px-3 py-1 text-xs hover:bg-accent hover:text-accent-foreground transition-colors data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
              data-active={lvl === "Scholar"}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium">Try a preset topic</label>
        <div className="grid grid-cols-2 gap-2">
          {presetTopics.map((topic) => (
            <Card key={topic} className="p-2 cursor-pointer hover:bg-muted/50">
              <p className="text-[11px] leading-snug">{topic}</p>
            </Card>
          ))}
        </div>
      </div>

      <Button className="w-full mt-2 text-sm font-semibold">
        Start Research
      </Button>
    </div>
  );
}

function AskTab() {
  return (
    <div className="space-y-4 pb-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium">Analyze a file or speak:</span>
        <div className="flex gap-2">
          <UploadButton label="Text" />
          <UploadButton label="PDF" />
          <UploadButton label="Audio" />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium">Ask a research-level question</label>
        <Textarea
          rows={4}
          className="resize-none text-sm"
          placeholder="e.g. Compare Charaka Samhita and Sushruta Samhita in terms of surgery vs internal medicine..."
        />
      </div>

      <Button className="w-full text-sm font-semibold">
        🔎 Research this
      </Button>

      <div className="mt-3 space-y-2">
        <p className="text-xs text-muted-foreground">Latest answer</p>
        <Card className="p-3 space-y-2">
          <h3 className="text-sm font-semibold">No research run yet</h3>
          <p className="text-xs text-muted-foreground">
            Once you run a query, your structured research summary will appear here with key findings, citations and suggested next questions.
          </p>
        </Card>
      </div>
    </div>
  );
}

function UploadButton({ label }: { label: string }) {
  return (
    <button className="flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] hover:bg-accent transition-colors">
      <span>⬆</span>
      <span>{label}</span>
    </button>
  );
}

function SourcesTab() {
  const sampleSources = [
    { id: "SRC-CH-001", title: "Charaka Samhita – Sutra Sthana", type: "Scripture" },
    { id: "SRC-SU-004", title: "Sushruta Samhita – Sharira Sthana", type: "Scripture" }
  ];

  return (
    <div className="space-y-3 pb-4">
      <div className="flex justify-between items-center">
        <span className="text-xs font-medium">Sources used</span>
        <div className="flex gap-2">
          {["All", "Scripture", "Modern", "Other"].map((f) => (
            <button key={f} className="rounded-full border px-2 py-1 text-[11px] hover:bg-accent transition-colors data-[active=true]:bg-primary data-[active=true]:text-primary-foreground" data-active={f === 'All'}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {sampleSources.map((src) => (
          <Card key={src.id} className="p-3">
            <p className="text-[11px] font-mono text-muted-foreground">{src.id}</p>
            <h3 className="text-sm font-semibold">{src.title}</h3>
            <p className="mt-1 inline-flex rounded-full bg-muted px-2 py-0.5 text-[10px] uppercase tracking-wide">
              {src.type}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function InsightsTab() {
  return (
    <div className="space-y-3 pb-4">
      <p className="text-xs text-muted-foreground">
        Once you run a research query, your distilled insights will be collected here.
      </p>

      <Card className="p-3 space-y-2">
        <h3 className="text-sm font-semibold">No insights yet</h3>
        <p className="text-xs text-muted-foreground">
          Insights will include: key distinctions, historical timelines, patterns across texts, and unanswered questions that invite deeper study.
        </p>
      </Card>
    </div>
  );
}