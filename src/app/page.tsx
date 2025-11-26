"use client";

import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";

export default function SplashPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-8 text-center">
      <div className="flex-1 flex flex-col items-center justify-center">
        <Logo className="w-24 h-24 mb-6 text-primary" />
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-foreground">
          BrahmaSetu
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Ancient Indian Knowledge meets Modern AI
        </p>
      </div>
      <div className="w-full max-w-xs">
        <Button 
          size="lg" 
          className="w-full font-bold text-lg" 
          onClick={() => router.push('/auth')}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
