import { createCheckoutSession } from '@/app/actions/stripe';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const proFeatures = [
    "AI-Powered Content Generation",
    "Brand Voice Analysis",
    "Custom Marketing Frameworks",
    "Visual Content Calendar",
    "GoHighLevel Integration",
    "Export to CSV",
    "Bring Your Own API Keys",
    "Priority Support"
]

export default function PricingPage({ searchParams }: { searchParams: { error: string, canceled: string }}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] py-12 px-4">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">One Plan to Rule Them All</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          No complicated tiers. Just one simple, all-inclusive plan that gives you unlimited access to every feature we offer.
        </p>
      </div>

      <Card className="w-full max-w-md bg-card/50 border-primary/50 shadow-lg shadow-primary/10">
        <CardHeader className="text-center p-8">
          <CardTitle className="text-3xl font-bold">Pro Plan</CardTitle>
          <CardDescription className="text-lg text-muted-foreground pt-2">
            Everything you need to automate your social media.
          </CardDescription>
          <div className="mt-4">
            <span className="text-5xl font-bold text-foreground">$49</span>
            <span className="text-muted-foreground">/month</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 p-8 pt-0">
          <ul className="space-y-3">
            {proFeatures.map(feature => (
              <li key={feature} className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-foreground/80">{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="p-8 pt-0">
          <form action={createCheckoutSession} className="w-full">
            <Button size="lg" className="w-full">
              Get Started Now
            </Button>
            {searchParams?.error && <p className="text-destructive text-sm text-center mt-4">{searchParams.error}</p>}
            {searchParams?.canceled && <p className="text-accent text-sm text-center mt-4">Checkout process was canceled.</p>}
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
