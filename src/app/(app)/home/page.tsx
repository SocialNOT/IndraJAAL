import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Play, BookOpen, BarChart2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const recommendedReads = PlaceHolderImages.filter(img => ['vedanta-wisdom', 'daily-shloka', 'ayurveda-tip'].includes(img.id));

export default function HomePage() {
  return (
    <div className="container mx-auto max-w-lg p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-3xl font-headline font-bold text-foreground">Home</h1>
        <p className="text-muted-foreground">Your daily path to balance</p>
      </header>

      {/* Today's Ritual Card */}
      <Card className="overflow-hidden shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-xl">Today's Ritual: Morning Prana Reset</CardTitle>
          <CardDescription>8 min &bull; Energizing & Centering</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm">A short ritual to awaken your vital energy and set a clear intention for the day.</p>
        </CardContent>
        <CardFooter className="flex gap-2 bg-muted/50 p-4">
          <Button className="flex-1">
            <Play className="mr-2 h-4 w-4" /> Start Ritual
          </Button>
          <Button variant="outline" className="flex-1">
            Play Audio Only
          </Button>
        </CardFooter>
      </Card>

      {/* Quick Diagnostic Card */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="font-headline text-xl">Quick Diagnostic</CardTitle>
          <CardDescription>Express your state. Get instant insight.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm">BrahmaSetu will analyze your prana, mind, and emotional patterns from your voice.</p>
        </CardContent>
        <CardFooter>
          <Button asChild className="w-full">
            <Link href="/record">Record Voice <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </CardFooter>
      </Card>
      
      <div className="grid grid-cols-2 gap-4">
        {/* Multi-Agent Insight Card */}
        <Card className="col-span-2 shadow-md">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-lg">
                    <BarChart2 className="w-5 h-5 text-primary"/>
                    Agent Insight
                </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
                <p>"Your mind is settling into Sattva."</p>
                <p className="text-muted-foreground">"Pitta increased slightly due to workload yesterday."</p>
            </CardContent>
        </Card>

        {/* Streak Indicators */}
        <Card className="shadow-md text-center">
            <CardHeader className="p-4">
                <CardTitle className="text-3xl font-bold">3</CardTitle>
                <CardDescription>Ritual Streak</CardDescription>
            </CardHeader>
        </Card>
        <Card className="shadow-md text-center">
            <CardHeader className="p-4">
                <CardTitle className="text-3xl font-bold">2</CardTitle>
                <CardDescription>Mindfulness Streak</CardDescription>
            </CardHeader>
        </Card>
      </div>


      {/* Recommended Reads */}
      <div>
        <h2 className="text-xl font-headline font-bold mb-3 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary"/>
            Recommended Reads
        </h2>
        <Carousel opts={{ align: "start", loop: true }}>
          <CarouselContent>
            {recommendedReads.map((read, index) => (
              <CarouselItem key={index} className="basis-2/3">
                <Card className="overflow-hidden">
                  <Image src={read.imageUrl} alt={read.description} width={400} height={300} className="aspect-[4/3] object-cover" data-ai-hint={read.imageHint}/>
                  <div className="p-3">
                    <h3 className="font-semibold truncate">
                        {read.id === 'vedanta-wisdom' && "Today's Vedanta Wisdom"}
                        {read.id === 'daily-shloka' && "Daily Shloka"}
                        {read.id === 'ayurveda-tip' && "One Ayurveda Tip"}
                    </h3>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

    </div>
  );
}
