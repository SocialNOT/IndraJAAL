"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from "@/components/ui/label";

const questions = [
  {
    text: "What is your natural body frame?",
    options: [
      { text: "Light, thin, and slender", vata: 3, pitta: 1, kapha: 1 },
      { text: "Medium, muscular, and athletic", vata: 1, pitta: 3, kapha: 1 },
      { text: "Heavy, broad, and well-built", vata: 1, pitta: 1, kapha: 3 },
    ],
  },
  {
    text: "How is your appetite and digestion?",
    options: [
      { text: "Irregular, variable, sometimes forget to eat", vata: 3, pitta: 1, kapha: 1 },
      { text: "Strong, sharp, get irritable if I miss a meal", vata: 1, pitta: 3, kapha: 1 },
      { text: "Slow, steady, enjoy food but can skip meals", vata: 1, pitta: 1, kapha: 3 },
    ],
  },
  {
    text: "How do you typically sleep?",
    options: [
      { text: "Light, interrupted, prone to insomnia", vata: 3, pitta: 1, kapha: 1 },
      { text: "Sound, but can wake up feeling hot or thirsty", vata: 1, pitta: 3, kapha: 1 },
      { text: "Deep, long, and can feel groggy upon waking", vata: 1, pitta: 1, kapha: 3 },
    ],
  },
  {
    text: "How do you react to stress?",
    options: [
      { text: "Become anxious, worried, or overwhelmed", vata: 3, pitta: 1, kapha: 1 },
      { text: "Become irritable, impatient, or angry", vata: 1, pitta: 3, kapha: 1 },
      { text: "Withdraw, become lethargic, or seek comfort", vata: 1, pitta: 1, kapha: 3 },
    ],
  },
    {
    text: "Which climate do you prefer?",
    options: [
      { text: "Warm and humid", vata: 3, pitta: 1, kapha: 1 },
      { text: "Cool and well-ventilated", vata: 1, pitta: 3, kapha: 1 },
      { text: "Warm and dry", vata: 1, pitta: 1, kapha: 3 },
    ],
  },
];

type DoshaScores = { vata: number; pitta: number; kapha: number };
type QuizProps = { onComplete: (result: DoshaScores) => void; };

export function DoshaQuiz({ onComplete }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<DoshaScores>({ vata: 0, pitta: 0, kapha: 0 });
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleNext = () => {
    if (selectedOption === null) return;

    const question = questions[currentQuestionIndex];
    const option = question.options[parseInt(selectedOption)];

    const newScores = {
      vata: scores.vata + option.vata,
      pitta: scores.pitta + option.pitta,
      kapha: scores.kapha + option.kapha,
    };

    setScores(newScores);
    setSelectedOption(null);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      const total = newScores.vata + newScores.pitta + newScores.kapha;
      onComplete({
        vata: Math.round((newScores.vata / total) * 100),
        pitta: Math.round((newScores.pitta / total) * 100),
        kapha: Math.round((newScores.kapha / total) * 100),
      });
    }
  };

  const question = questions[currentQuestionIndex];

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Tridosha Assessment</CardTitle>
        <CardDescription>Question {currentQuestionIndex + 1} of {questions.length}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="font-semibold mb-4">{question.text}</p>
        <RadioGroup onValueChange={setSelectedOption} value={selectedOption ?? undefined}>
          {question.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-2 p-3 rounded-md border has-[:checked]:bg-accent has-[:checked]:text-accent-foreground has-[:checked]:border-accent transition-colors">
              <RadioGroupItem value={String(index)} id={`q${currentQuestionIndex}-o${index}`} />
              <Label htmlFor={`q${currentQuestionIndex}-o${index}`} className="flex-1 cursor-pointer">{option.text}</Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter>
        <Button onClick={handleNext} className="w-full" disabled={selectedOption === null}>
          {currentQuestionIndex < questions.length - 1 ? "Next" : "Finish"}
        </Button>
      </CardFooter>
    </Card>
  );
}
