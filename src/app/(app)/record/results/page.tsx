"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { VoiceDiagnosticOutput } from '@/ai/flows/voice-diagnostic-analysis';
import DoshaChart from '@/components/charts/DoshaChart';
import GunaChart from '@/components/charts/GunaChart';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Lightbulb, Heart, BookOpen, Share2, Save, MessageSquare } from 'lucide-react';

const mockGunaData = [
    { name: 'Sattva', value: 65, fill: 'hsl(var(--primary))' },
    { name: 'Rajas', value: 25, fill: 'hsl(var(--secondary))' },
    { name: 'Tamas', value: 10, fill: 'hsl(var(--muted))' },
];

export default function ResultsPage() {
  const [result, setResult] = useState<VoiceDiagnosticOutput | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const storedResult = sessionStorage.getItem('voiceAnalysisResult');
    if (storedResult) {
      try {
        setResult(JSON.parse(storedResult));
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not read analysis results.",
        });
        router.push('/record');
      }
    } else {
        // For development: if no result, go back. In production, could show an error.
        router.push('/record');
    }
  }, [router, toast]);
  
  if (!result) {
    return null; // Or a loading spinner
  }

  // Mock parsing of dosha imbalance string like "Vata ↑"
  const doshaName = result.doshaImbalance.split(' ')[0];
  const mockDoshaData = [
    { name: 'Vata', value: doshaName === 'Vata' ? 62 : 21, fill: 'var(--chart-1)' },
    { name: 'Pitta', value: doshaName === 'Pitta' ? 62 : 17, fill: 'var(--chart-2)' },
    { name: 'Kapha', value: doshaName === 'Kapha' ? 62 : 21, fill: 'var(--chart-3)' },
  ];

  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">Your Diagnostic Results</h1>
        <p className="text-muted-foreground">Insights from your inner voice.</p>
      </header>

      {/* Dosha & Guna Status */}
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Dosha & Guna Status</CardTitle>
          <CardDescription>
            Current Imbalance: <Badge>{result.doshaImbalance}</Badge>
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div className="h-48">
                <DoshaChart data={mockDoshaData} />
            </div>
            <div className="h-48">
                <GunaChart data={mockGunaData} />
            </div>
        </CardContent>
      </Card>

      {/* Yogic Mind Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><Heart className="text-primary"/>Yogic Mind Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-2 text-sm">
            {result.mindAnalysis.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        </CardContent>
      </Card>
      
      {/* Vedanta Perspective */}
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><Lightbulb className="text-primary"/>Vedanta Perspective</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="italic text-center text-lg">"{result.vedanticInsight}"</p>
        </CardContent>
      </Card>

      {/* Final Ritual */}
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><BookOpen className="text-primary"/>Your Personalized Ritual</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-3 text-sm">
            {result.personalizedRitual.map((step, index) => <li key={index}>{step}</li>)}
          </ol>
        </CardContent>
         <CardFooter className="flex gap-2 bg-muted/50 p-4">
          <Button className="flex-1">
            <CheckCircle className="mr-2 h-4 w-4" /> Start Ritual
          </Button>
        </CardFooter>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline"><Save className="mr-2 h-4 w-4"/>Save Session</Button>
        <Button variant="outline"><Share2 className="mr-2 h-4 w-4"/>Share Insight</Button>
        <Button variant="outline" className="col-span-2"><MessageSquare className="mr-2 h-4 w-4"/>Add Reflection Note</Button>
      </div>
    </div>
  );
}
