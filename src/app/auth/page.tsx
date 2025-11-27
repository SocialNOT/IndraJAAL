'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth, useUser, initiateEmailSignUp, initiateEmailSignIn, initiateAnonymousSignIn } from '@/firebase';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Logo } from '@/components/Logo';
import { Mail, User as UserIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const authSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters long.'),
});

type AuthFormValues = z.infer<typeof authSchema>;

type AuthMode = 'login' | 'signup';

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>('login');
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<AuthFormValues>({
    resolver: zodResolver(authSchema),
    defaultValues: { email: '', password: '' },
  });

  useEffect(() => {
    if (!isUserLoading && user) {
      router.replace('/'); // Redirect to home if user is logged in
    }
  }, [user, isUserLoading, router]);

  const onSubmit: SubmitHandler<AuthFormValues> = async (data) => {
    try {
      if (mode === 'login') {
        await initiateEmailSignIn(auth, data.email, data.password);
        toast({ title: 'Welcome back!' });
      } else {
        await initiateEmailSignUp(auth, data.email, data.password);
        toast({ title: 'Account created!', description: "Welcome to IndraJAAL." });
      }
      // The onAuthStateChanged listener in the provider will handle redirection
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Authentication Failed',
        description: error.message || 'An unexpected error occurred.',
      });
    }
  };

  const handleAnonymousSignIn = async () => {
    try {
        await initiateAnonymousSignIn(auth);
        toast({ title: 'Welcome, Guest!', description: 'Your session is temporary.' });
    } catch (error: any) {
         toast({
            variant: 'destructive',
            title: 'Guest Sign-In Failed',
            description: error.message || 'An unexpected error occurred.',
        });
    }
  }

  if (isUserLoading || user) {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <Logo className="h-16 w-16 animate-pulse text-primary" />
        </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6">
      <div className="w-full max-w-sm">
        <div className="mb-10 text-center">
          <Logo className="mx-auto mb-4 h-16 w-16 text-primary" />
          <h1 className="font-headline text-3xl font-bold text-foreground">Welcome to IndraJAAL</h1>
          <p className="mt-2 text-muted-foreground">
            {mode === 'login' ? 'Sign in to continue your journey.' : 'Create an account to begin.'}
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="name@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </Button>
          </form>
        </Form>
        
        <div className="mt-4 text-center text-sm">
          {mode === 'login' ? (
            <p>
              No account?{' '}
              <Button variant="link" className="p-0 h-auto" onClick={() => setMode('signup')}>
                Sign up
              </Button>
            </p>
          ) : (
             <p>
              Already have an account?{' '}
              <Button variant="link" className="p-0 h-auto" onClick={() => setMode('login')}>
                Log in
              </Button>
            </p>
          )}
        </div>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or</span>
          </div>
        </div>

        <Button variant="outline" className="w-full" onClick={handleAnonymousSignIn}>
          <UserIcon className="mr-2 h-4 w-4" />
          Continue as Guest
        </Button>
      </div>
    </div>
  );
}
