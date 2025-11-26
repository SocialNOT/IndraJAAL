"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mic, Upload, Hourglass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getVoiceAnalysis } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

type State = 'idle' | 'recording' | 'processing';

export default function RecordPage() {
  const [state, setState] = useState<State>('idle');
  const router = useRouter();
  const { toast } = useToast();

  const handleRecord = async () => {
    setState('recording');
    
    // Simulate recording for a few seconds
    setTimeout(async () => {
      setState('processing');
      try {
        const result = await getVoiceAnalysis();
        sessionStorage.setItem('voiceAnalysisResult', JSON.stringify(result));
        router.push('/record/results');
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: error instanceof Error ? error.message : "An unknown error occurred.",
        });
        setState('idle');
      }
    }, 2000); // Simulate 2s recording
  };

  return (
    <div className="container mx-auto max-w-lg h-full flex flex-col items-center justify-between p-4">
      <header className="w-full py-4 text-center">
        <h1 className="text-3xl font-headline font-bold text-foreground">Record Your Inner Voice</h1>
        <p className="text-muted-foreground mt-2">Speak about your emotional state, challenges, or how your day felt.</p>
      </header>

      <div className="flex-1 flex items-center justify-center">
        <motion.div
            animate={{ scale: state === 'recording' ? 1.1 : 1 }}
            transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
            <Button
                size="icon"
                className="w-48 h-48 rounded-full bg-primary/20 text-primary hover:bg-primary/30 shadow-lg border-8 border-background"
                onClick={handleRecord}
                disabled={state !== 'idle'}
                aria-label={state === 'idle' ? 'Start recording' : state}
            >
            {state === 'idle' && <Mic className="w-24 h-24" />}
            {state === 'recording' && <Mic className="w-24 h-24" />}
            {state === 'processing' && <Hourglass className="w-24 h-24 animate-spin" />}
            </Button>
        </motion.div>
      </div>

      <div className="w-full space-y-4 text-center pb-4">
        <div className="text-muted-foreground">
          {state === 'idle' && 'Tap the mic to start recording'}
          {state === 'recording' && 'Recording... tap to stop'}
          {state === 'processing' && 'Processing your inner voice...'}
        </div>
        <Button variant="outline" className="w-full max-w-xs" disabled={state !== 'idle'}>
          <Upload className="mr-2 h-4 w-4" /> Upload audio file
        </Button>
      </div>
    </div>
  );
}
