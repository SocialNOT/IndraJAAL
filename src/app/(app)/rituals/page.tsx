import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const rituals = {
    pranayama: [
        { name: "Nadi Shodhana", duration: "10 min", dosha: "Vata", guna: "Sattva" },
        { name: "Bhastrika", duration: "5 min", dosha: "Kapha", guna: "Rajas" },
    ],
    meditation: [
        { name: "Mindfulness of Breath", duration: "15 min", dosha: "Pitta", guna: "Sattva" },
        { name: "Walking Meditation", duration: "20 min", dosha: "Kapha", guna: "Rajas" },
    ],
    mantra: [
        { name: "Om Chanting", duration: "5 min", dosha: "Vata", guna: "Sattva" },
    ],
    yoga: [
        { name: "Sun Salutation", duration: "15 min", dosha: "Kapha", guna: "Rajas" },
    ],
    lifestyle: [
        { name: "Abhyanga (Self-Massage)", duration: "10 min", dosha: "Vata", guna: "Sattva" },
    ]
}


export default function RitualsPage() {
  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">Rituals</h1>
        <p className="text-muted-foreground">Your library of practices</p>
      </header>

      <Card className="overflow-hidden shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-xl">Today's Ritual: Morning Prana Reset</CardTitle>
          <CardDescription>8 min &bull; Energizing & Centering</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm">A short ritual to awaken your vital energy and set a clear intention for the day.</p>
        </CardContent>
        <CardFooter className="flex gap-2 bg-muted/50 p-4">
          <Button className="flex-1">
            <Play className="mr-2 h-4 w-4" /> Start Ritual
          </Button>
        </CardFooter>
      </Card>

      <div>
        <h2 className="text-xl font-headline font-bold mb-3">
            Your Ritual Library
        </h2>
        <Tabs defaultValue="pranayama" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="pranayama">Pranayama</TabsTrigger>
                <TabsTrigger value="meditation">Meditation</TabsTrigger>
                <TabsTrigger value="mantra">Mantra</TabsTrigger>
                <TabsTrigger value="yoga">Yoga</TabsTrigger>
                <TabsTrigger value="lifestyle">Lifestyle</TabsTrigger>
            </TabsList>
            {Object.entries(rituals).map(([category, items]) => (
                <TabsContent key={category} value={category}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                        {items.map(item => (
                             <Card key={item.name}>
                                <CardHeader>
                                    <CardTitle className="text-lg">{item.name}</CardTitle>
                                    <CardDescription>{item.duration}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge variant="secondary">{item.dosha}</Badge>
                                        <Badge variant="outline">{item.guna}</Badge>
                                    </div>
                                </CardContent>
                             </Card>
                        ))}
                    </div>
                </TabsContent>
            ))}
        </Tabs>
      </div>

    </div>
  );
}
