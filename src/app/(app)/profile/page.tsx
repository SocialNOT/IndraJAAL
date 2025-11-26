import DoshaChart from "@/components/charts/DoshaChart";
import GunaChart from "@/components/charts/GunaChart";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Edit, Save, Settings } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const profileAvatar = PlaceHolderImages.find(img => img.id === 'profile-avatar');

const mockDoshaData = [
    { name: 'Vata', value: 40, fill: 'var(--chart-1)' },
    { name: 'Pitta', value: 35, fill: 'var(--chart-2)' },
    { name: 'Kapha', value: 25, fill: 'var(--chart-3)' },
];

const mockGunaData = [
    { name: 'Sattva', value: 65, fill: 'hsl(var(--primary))' },
    { name: 'Rajas', value: 25, fill: 'hsl(var(--secondary))' },
    { name: 'Tamas', value: 10, fill: 'hsl(var(--muted))' },
];

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4 flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-headline font-bold text-foreground">Profile</h1>
            <p className="text-muted-foreground">Your personal space</p>
        </div>
        <Button variant="ghost" size="icon">
            <Settings />
        </Button>
      </header>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
            <Avatar className="w-16 h-16">
                <AvatarImage src={profileAvatar?.imageUrl} alt="User Avatar" data-ai-hint={profileAvatar?.imageHint} />
                <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div>
                <CardTitle className="text-2xl font-headline">User Name</CardTitle>
                <CardDescription>Joined May 2024</CardDescription>
            </div>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
                <p className="font-semibold">Sankalpa:</p>
                <Button variant="ghost" size="sm"><Edit className="w-4 h-4 mr-2" /> Edit</Button>
            </div>
            <p className="italic text-muted-foreground">"Clarity & stability"</p>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-lg">Dosha Profile</CardTitle>
            </CardHeader>
            <CardContent className="h-40">
                <DoshaChart data={mockDoshaData} />
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-lg">Guna Profile</CardTitle>
            </CardHeader>
            <CardContent className="h-40">
                <GunaChart data={mockGunaData} />
            </CardContent>
        </Card>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle className="font-headline text-lg">Progress & Analytics</CardTitle>
        </CardHeader>
        <CardContent>
            {/* Placeholder for charts */}
            <p className="text-muted-foreground text-center py-8">Progress charts coming soon.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle className="font-headline text-lg">Saved Items</CardTitle>
        </CardHeader>
        <CardContent>
             <p className="text-muted-foreground text-center py-8">Your saved rituals, mantras, and articles will appear here.</p>
        </CardContent>
      </Card>


    </div>
  );
}
