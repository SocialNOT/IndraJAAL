"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/Logo";
import { Mail, Phone } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
  const router = useRouter();

  const handleContinue = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    router.push('/onboarding');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <Logo className="w-16 h-16 mx-auto mb-4 text-primary" />
          <h1 className="text-3xl font-headline font-bold text-foreground">Welcome to BrahmaSetu</h1>
          <p className="text-muted-foreground mt-2">Begin your journey of transformation.</p>
        </div>

        <div className="space-y-4">
          <Button variant="outline" className="w-full justify-center h-12 text-base" onClick={handleContinue}>
            <svg role="img" viewBox="0 0 24 24" className="w-5 h-5 mr-3"><path fill="currentColor" d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.05 1.05-2.86 2.25-5.08 2.25-4.49 0-8.16-3.6-8.16-8.12s3.67-8.12 8.16-8.12c2.56 0 4.2.98 5.2 1.95l2.62-2.62C18.6.87 15.9 0 12.48 0 5.6 0 0 5.54 0 12.37s5.6 12.37 12.48 12.37c3.34 0 5.8-1.07 7.74-3.03 2-2 2.62-4.7 2.62-7.37v-.5H12.48z"></path></svg>
            Continue with Google
          </Button>
          <Button variant="outline" className="w-full justify-center h-12 text-base" onClick={handleContinue}>
            <Phone className="w-5 h-5 mr-3" />
            Continue with Phone OTP
          </Button>
          <Button variant="outline" className="w-full justify-center h-12 text-base" onClick={handleContinue}>
            <Mail className="w-5 h-5 mr-3" />
            Continue with Email
          </Button>
        </div>

        <div className="flex items-center my-6">
          <Checkbox id="terms" className="mr-2" />
          <Label htmlFor="terms" className="text-sm text-muted-foreground">
            I agree to the <Link href="#" className="underline text-foreground">Terms</Link> and <Link href="#" className="underline text-foreground">Privacy Policy</Link>.
          </Label>
        </div>

        <div className="text-center">
          <Link href="/onboarding" className="text-sm text-muted-foreground hover:text-foreground underline">
            Continue as Guest
          </Link>
        </div>
      </div>
    </div>
  );
}
