"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { DoshaQuiz } from './DoshaQuiz';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Logo } from '../Logo';
import { AnimatePresence, motion } from 'framer-motion';

const guidanceStyles = [
  { id: "vedantic", label: "Vedantic" },
  { id: "yogic", label: "Yogic Psychology" },
  { id: "ayurveda", label: "Ayurveda-rooted" },
  { id: "mantra", label: "Mantra/Energy" },
  { id: "mixed", label: "Mixed/Intuitive" },
];

const sankalpaExamples = [
    "Clarity & stability",
    "Mental discipline",
    "Emotional healing",
];

const totalSteps = 5;

export default function OnboardingClient() {
  const [step, setStep] = useState(1);
  const [language, setLanguage] = useState('english');
  const [doshaResult, setDoshaResult] = useState(null);
  const [sankalpa, setSankalpa] = useState('');
  const [guidance, setGuidance] = useState<string[]>([]);
  const router = useRouter();

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(s => s + 1);
    } else {
      router.push('/home');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(s => s - 1);
    }
  };
  
  const handleGuidanceChange = (styleId: string) => {
    setGuidance(prev => 
      prev.includes(styleId) 
        ? prev.filter(s => s !== styleId) 
        : [...prev, styleId]
    );
  };

  const progressValue = (step / totalSteps) * 100;

  const renderStep = () => {
    switch (step) {
      case 1: // Language Selection
        return (
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Language Selection</CardTitle>
              <CardDescription>Choose your preferred language.</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={language} onValueChange={setLanguage}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="english" id="english" />
                  <Label htmlFor="english">English</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="hindi" id="hindi" />
                  <Label htmlFor="hindi">Hindi</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="sanskrit" id="sanskrit" />
                  <Label htmlFor="sanskrit">Sanskrit</Label>
                </div>
              </RadioGroup>
            </CardContent>
            <CardFooter>
              <Button onClick={handleNext} className="w-full">Next</Button>
            </CardFooter>
          </Card>
        );
      case 2: // Tridosha Assessment
        return <DoshaQuiz onComplete={(result) => { setDoshaResult(result); handleNext(); }} />;
      case 3: // Sankalpa Setup
        return (
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Sankalpa Setup</CardTitle>
              <CardDescription>What transformation do you seek?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input 
                placeholder="e.g., 'I am calm and centered'" 
                value={sankalpa}
                onChange={(e) => setSankalpa(e.target.value)}
              />
              <p className="text-sm text-muted-foreground">Examples:</p>
              <div className="flex flex-wrap gap-2">
                {sankalpaExamples.map(ex => (
                    <Button key={ex} variant="outline" size="sm" onClick={() => setSankalpa(ex)}>
                        {ex}
                    </Button>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleNext} className="w-full" disabled={!sankalpa}>Next</Button>
            </CardFooter>
          </Card>
        );
      case 4: // Preferred Guidance Style
        return (
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Guidance Style</CardTitle>
              <CardDescription>Choose 1-2 preferred styles.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {guidanceStyles.map((style) => (
                <div key={style.id} className="flex items-center space-x-2">
                  <Checkbox 
                    id={style.id} 
                    checked={guidance.includes(style.id)}
                    onCheckedChange={() => handleGuidanceChange(style.id)}
                  />
                  <Label htmlFor={style.id}>{style.label}</Label>
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button onClick={handleNext} className="w-full" disabled={guidance.length === 0}>Next</Button>
            </CardFooter>
          </Card>
        );
      case 5: // Finish Screen
        return (
          <Card className="w-full max-w-md text-center">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Setup Complete!</CardTitle>
              <CardDescription>Your journey begins now.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-semibold">Your Dosha Profile:</p>
                {doshaResult && (
                  <p className="text-muted-foreground">
                    Vata: {doshaResult.vata}%, Pitta: {doshaResult.pitta}%, Kapha: {doshaResult.kapha}%
                  </p>
                )}
              </div>
              <div>
                <p className="font-semibold">Your Sankalpa:</p>
                <p className="text-muted-foreground">{sankalpa}</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleNext} className="w-full">Begin Journey</Button>
            </CardFooter>
          </Card>
        );
      default:
        return null;
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
    }),
  };

  const [direction, setDirection] = useState(0);

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setStep(step + newDirection);
  };


  return (
    <div className="flex flex-col items-center justify-between min-h-screen bg-background p-4 sm:p-6">
      <div className="w-full max-w-md flex items-center gap-4">
        {step > 1 && <Button variant="ghost" size="sm" onClick={handleBack}>Back</Button>}
        <Progress value={progressValue} className="w-full" />
      </div>
      
      <div className="flex-1 flex items-center justify-center w-full overflow-hidden">
        {renderStep()}
      </div>
      
      <div className="h-16"></div>
    </div>
  );
}
