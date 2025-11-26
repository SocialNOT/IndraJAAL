import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const categories = [
    "Ayurveda",
    "Yoga Sutras",
    "Vedanta",
    "Mantra & Sound",
    "Prana & Chakras",
    "Mind Training",
    "Stories & Parables"
]

export default function LibraryPage() {
  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">Library</h1>
        <p className="text-muted-foreground">Explore ancient wisdom.</p>
      </header>

        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search Ayurveda, Vedanta, Yoga..." className="pl-10 h-12"/>
        </div>

      <div className="grid grid-cols-2 gap-4">
        {categories.map(category => (
            <Card key={category} className="hover:bg-accent/50 transition-colors cursor-pointer">
                <CardHeader>
                    <CardTitle className="text-lg font-headline">{category}</CardTitle>
                </CardHeader>
            </Card>
        ))}
      </div>
    </div>
  );
}
