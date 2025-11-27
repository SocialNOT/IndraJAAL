'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

import DoshaChart from '@/components/charts/DoshaChart';
import GunaChart from '@/components/charts/GunaChart';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Edit, Save, Settings, Loader2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [isEditingSankalpa, setIsEditingSankalpa] = useState(false);
  const [sankalpa, setSankalpa] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null); // Replace 'any' with a UserProfile type

  const userProfileRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'userProfiles', user.uid);
  }, [user, firestore]);
  
  // For now, we will fetch the profile on mount and not listen for real-time updates.
  useEffect(() => {
    if (user && firestore) {
      const fetchProfile = async () => {
        const { getDoc } = await import('firebase/firestore');
        if (!userProfileRef) return;
        const docSnap = await getDoc(userProfileRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setUserProfile(data);
          setSankalpa(data.sankalpa || '');
        } else {
          // You might want to create a profile if it doesn't exist
          const newProfile = {
            userId: user.uid,
            sankalpa: "My journey begins.",
            createdAt: serverTimestamp(),
          };
          setDoc(userProfileRef, newProfile);
          setUserProfile(newProfile);
          setSankalpa(newProfile.sankalpa);
        }
      };
      fetchProfile();
    }
  }, [user, firestore, userProfileRef]);


  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/auth');
    }
  }, [user, isUserLoading, router]);

  const handleSaveSankalpa = async () => {
    if (!userProfileRef) return;
    setIsSaving(true);
    try {
      await setDoc(userProfileRef, { sankalpa }, { merge: true });
      toast({ title: 'Sankalpa Updated!' });
      setIsEditingSankalpa(false);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error saving',
        description: error.message,
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isUserLoading || !user || !userProfile) {
    return <ProfileSkeleton />;
  }

  return (
    <div className="container mx-auto max-w-lg space-y-6 p-4">
      <header className="flex items-center justify-between py-4">
        <div>
          <h1 className="font-headline text-3xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground">Your personal space</p>
        </div>
        <Button variant="ghost" size="icon">
          <Settings />
        </Button>
      </header>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={user.photoURL || profileAvatar?.imageUrl} alt="User Avatar" data-ai-hint={profileAvatar?.imageHint} />
            <AvatarFallback>{user.email ? user.email.charAt(0).toUpperCase() : 'U'}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="font-headline text-2xl">{user.displayName || user.email || 'Guest'}</CardTitle>
            <CardDescription>Joined {user.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'recently'}</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="font-semibold">Sankalpa:</p>
            {!isEditingSankalpa && (
              <Button variant="ghost" size="sm" onClick={() => setIsEditingSankalpa(true)}>
                <Edit className="mr-2 h-4 w-4" /> Edit
              </Button>
            )}
          </div>
          {isEditingSankalpa ? (
            <div className="flex items-center gap-2">
              <Input
                value={sankalpa}
                onChange={(e) => setSankalpa(e.target.value)}
                placeholder="Set your intention..."
              />
              <Button onClick={handleSaveSankalpa} disabled={isSaving}>
                {isSaving ? <Loader2 className="animate-spin" /> : <Save className="h-4 w-4" />}
              </Button>
            </div>
          ) : (
            <p className="italic text-muted-foreground">"{sankalpa}"</p>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-lg">Progress & Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="py-8 text-center text-muted-foreground">Progress charts coming soon.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-lg">Saved Items</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="py-8 text-center text-muted-foreground">Your saved rituals, mantras, and articles will appear here.</p>
        </CardContent>
      </Card>
    </div>
  );
}

function ProfileSkeleton() {
    return (
         <div className="container mx-auto max-w-lg space-y-6 p-4">
            <header className="py-4">
                <Skeleton className="h-9 w-3/4 mb-2" />
                <Skeleton className="h-5 w-1/2" />
            </header>
            <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-32" />
                        <Skeleton className="h-4 w-24" />
                    </div>
                </CardHeader>
                <CardContent>
                     <Skeleton className="h-5 w-1/3" />
                </CardContent>
            </Card>
             <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Skeleton className="h-52 w-full" />
                <Skeleton className="h-52 w-full" />
            </div>
             <Skeleton className="h-40 w-full" />
        </div>
    )
}
