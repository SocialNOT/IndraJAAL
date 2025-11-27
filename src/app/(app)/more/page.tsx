'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Home, User, LogOut } from 'lucide-react';
import { useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';

const menuItems = [
  {
    name: "Home",
    description: "Return to the main dashboard.",
    icon: Home,
    href: "/",
  },
  {
    name: "Profile",
    description: "View your profile and progress.",
    icon: User,
    href: "/profile",
  },
];

export default function MorePage() {
  const auth = useAuth();
  const { user } = useUser();
  const router = useRouter();

  const handleSignOut = async () => {
    await auth.signOut();
    router.push('/auth');
  };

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

        {user && (
           <Card className="hover:bg-accent/50 transition-colors cursor-pointer group" onClick={handleSignOut}>
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-4">
                  <LogOut className="w-8 h-8 text-destructive" />
                  <div>
                    <CardTitle className="font-headline text-xl">Sign Out</CardTitle>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">End your current session.</p>
              </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}
