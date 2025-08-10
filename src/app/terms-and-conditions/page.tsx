export default function TermsAndConditionsPage() {
    const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.";
  
    return (
      <div className="bg-background text-foreground py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h1 className="text-4xl font-bold mb-8 text-primary font-headline">Terms and Conditions</h1>
          <div className="space-y-8 text-lg text-foreground/80 leading-relaxed">
            <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
  
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold mb-4 text-primary/90 font-headline">1. Agreement to Terms</h2>
              <p>{lorem}</p>
            </section>
  
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold mb-4 text-primary/90 font-headline">2. User Accounts</h2>
              <p>{lorem}</p>
               <p>{lorem}</p>
            </section>
  
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold mb-4 text-primary/90 font-headline">3. Subscriptions and Payment</h2>
              <p>{lorem}</p>
            </section>
  
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold mb-4 text-primary/90 font-headline">4. Governing Law</h2>
              <p>These Terms shall be governed and construed in accordance with the laws of the land, without regard to its conflict of law provisions.</p>
            </section>

             <section className="space-y-4">
              <h2 className="text-2xl font-semibold mb-4 text-primary/90 font-headline">5. Contact Us</h2>
              <p>If you have any questions about these Terms, please contact us at contact@contentpilot.ai.</p>
            </section>
          </div>
        </div>
      </div>
    );
  }
  