import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Home, User } from 'lucide-react';

const menuItems = [
  {
    name: "Home",
    description: "Return to the main dashboard.",
    icon: Home,
    href: "/home",
  },
  {
    name: "Profile",
    description: "View your profile and progress.",
    icon: User,
    href: "/profile",
  },
];

export default function MorePage() {
  return (
    <div className="container mx-auto max-w-lg p-4 space-y-8">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">More</h1>
        <p className="text-muted-foreground">Settings and other options.</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {menuItems.map((item) => (
          <Link href={item.href} key={item.name} className="block">
            <Card className="hover:bg-accent/50 transition-colors cursor-pointer group">
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-4">
                  <item.icon className="w-8 h-8 text-primary" />
                  <div>
                    <CardTitle className="font-headline text-xl">{item.name}</CardTitle>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
