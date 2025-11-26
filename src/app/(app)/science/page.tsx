import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function SciencePage() {
  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">Science</h1>
        <p className="text-muted-foreground">Modern validation of ancient practices.</p>
      </header>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search in Science..." className="pl-10 h-12"/>
      </div>
      
      <div className="text-center py-16 text-muted-foreground">
        <p>Science content coming soon.</p>
      </div>

    </div>
  );
}
