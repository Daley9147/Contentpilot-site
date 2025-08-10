import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  CalendarDays,
  KeyRound,
  Lightbulb,
  MicVocal,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const howItWorksSteps = [
  {
    step: 1,
    title: 'Define Your Brand Voice',
    description:
      'Provide a URL to your website, and we analyze its content to perfectly capture your brand’s unique tone and personality.',
  },
  {
    step: 2,
    title: 'Create a Marketing Framework',
    description:
      'Set a weekly theme and key talking points to guide the AI, ensuring your content is always on-brand and relevant.',
  },
  {
    step: 3,
    title: 'Generate Your Content',
    description:
      'Our advanced AI generates a comprehensive 7-day social media plan from your simple brief in just minutes.',
  },
  {
    step: 4,
    title: 'Stage and Schedule',
    description:
      'Use our intuitive drag-and-drop calendar to review, edit, and visually schedule your posts for the week ahead.',
  },
  {
    step: 5,
    title: 'Export Your Schedule',
    description:
      'Seamlessly export your content schedule to your favorite platforms, starting with direct integration to GoHighLevel.',
  },
];

const features = [
  {
    icon: <MicVocal className="w-8 h-8 text-primary" />,
    title: 'Brand Voice',
    description:
      "Set your brand's tone and personality by providing a website URL. Our AI learns your voice for authentic content.",
  },
  {
    icon: <Lightbulb className="w-8 h-8 text-primary" />,
    title: 'Marketing Framework',
    description:
      'Define a weekly theme and talking points. Guide the AI to create focused, high-impact marketing content.',
  },
  {
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    title: 'AI Content Generation',
    description:
      "Leveraging Google's Gemini, our AI generates a 7-day plan from a simple brief, saving you hours of work.",
  },
  {
    icon: <CalendarDays className="w-8 h-8 text-primary" />,
    title: 'Staging & Calendar',
    description:
      'A drag-and-drop visual scheduler for reviewing, editing, and scheduling posts. Plan your week with ease.',
  },
  {
    icon: <UploadCloud className="w-8 h-8 text-primary" />,
    title: 'Export & Publishing',
    description:
      'Direct integration with GoHighLevel. Upcoming: Facebook, Instagram, LinkedIn, and X publishing.',
  },
  {
    icon: <KeyRound className="w-8 h-8 text-primary" />,
    title: 'BYO Keys',
    description:
      'Flexibility for advanced users. Connect your own AI model API keys for customized content generation.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32 lg:py-40 bg-background">
          <div className="container px-4 md:px-6 text-center">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-foreground font-headline">
              Your AI Co-Pilot for Social Media Content
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mt-6">
              ContentPilot AI helps you create and schedule a week of engaging social media content in minutes, not hours. Reclaim your time and elevate your brand presence effortlessly.
            </p>
             <div className="mt-8">
               <Image
                src="https://umwvwdiphmjchbwagtlc.supabase.co/storage/v1/object/public/site-logos/AI%20Content%20Creation%20in%20Neon%20Swirls.png"
                alt="AI Content Creation"
                width={1200}
                height={600}
                className="mx-auto rounded-xl shadow-2xl"
              />
            </div>
            <div className="mt-8">
              <Link href="/pricing">
                <Button size="lg">Choose Your Plan</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">A 5-Step Path to Effortless Content</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our streamlined workflow makes content creation intuitive and incredibly fast.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-5 lg:gap-10 mt-12">
              {howItWorksSteps.map((step) => (
                <div key={step.step} className="relative flex flex-col items-center text-center p-4">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border-2 border-primary mb-4">
                    <span className="text-2xl font-bold text-primary">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Everything You Need to Succeed</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Powerful features designed to automate your social media marketing and supercharge your growth.
                </p>
            </div>
            <div className="mx-auto grid max-w-sm items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3 mt-12">
              {features.map((feature) => (
                 <Card key={feature.title} className="bg-card/50 hover:bg-card transition-colors duration-300 transform hover:-translate-y-1">
                  <CardHeader className="flex flex-row items-center gap-4">
                    {feature.icon}
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* Pricing Preview Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">Simple, All-Inclusive Pricing</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Get access to all our powerful features with the Pro Plan. No hidden fees, no tiers.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
               <Link href="/pricing">
                <Button size="lg" className="w-full">View Pro Plan</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
