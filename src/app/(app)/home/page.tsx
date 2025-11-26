import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Microscope, BrainCircuit, Shield, Sun } from 'lucide-react';
import { Logo } from '@/components/Logo';

const modules = [
  {
    name: "Knowledge",
    description: "Ancient wisdom, modern insights.",
    icon: BookOpen,
    href: "/library",
  },
  {
    name: "Shastra",
    description: "Explore the sciences of light.",
    icon: Sun,
    href: "#",
  },
  {
    name: "Psychology",
    description: "Understand your mental patterns.",
    icon: BrainCircuit,
    href: "#",
  },
    {
    name: "Ayurveda",
    description: "Balance your body and mind.",
    icon: Shield,
    href: "#",
  },
  {
    name: "Science",
    description: "Modern validation of ancient practices.",
    icon: Microscope,
    href: "#",
  }
];

export default function HomePage() {
  return (
    <div className="container mx-auto max-w-lg p-4 space-y-8">
      <header className="py-4 text-center">
        <Logo className="w-16 h-16 mx-auto mb-2 text-primary" />
        <h1 className="text-3xl font-headline font-bold text-foreground">BrahmaSetu</h1>
        <p className="text-muted-foreground">Your bridge to ancient wisdom.</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {modules.map((mod) => (
          <Link href={mod.href} key={mod.name} className="block">
            <Card className="hover:bg-accent/50 transition-colors cursor-pointer group">
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-4">
                  <mod.icon className="w-8 h-8 text-primary" />
                  <div>
                    <CardTitle className="font-headline text-xl">{mod.name}</CardTitle>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{mod.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

       <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="font-headline text-xl">Quick Diagnostic</CardTitle>
          <CardDescription>Express your state. Get instant insight.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm">BrahmaSetu will analyze your prana, mind, and emotional patterns from your voice.</p>
        </CardContent>
        <CardFooter>
          <Button asChild className="w-full">
            <Link href="/record">Record Voice <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
