This is the Gemini CLI. We are setting up the context for our chat.
  Today's date is Monday, August 11, 2025.
  My operating system is: Windows
  I'm currently working in the directory: /home/user/studio
  Here is the folder structure of the current working directories:

  Showing up to 200 items (files + folders). Folders or files indicated with ... contain more items not shown, were ignored, or the display limit (200 items) was reached.

/home/user/studio/
├───.gitignore
├───.modified
├───apphosting.yaml
├───components.json
├───next.config.ts
├───package-lock.json
├───package.json
├───postcss.config.mjs
├───README.md
├───tailwind.config.ts
├───tsconfig.json
├───.git/...
├───.idx/
│   ├───dev.nix
│   └───icon.png
├───.next/
│   ├───build/...
│   ├───cache/...
│   ├───server/...
│   ├───static/...
│   └───types/...
├───docs/
│   └───blueprint.md
├───node_modules/...
└───src/
    ├───ai/
    │   ├───dev.ts
    │   ├───genkit.ts
    │   └───flows/
    │       └───generate-content-preview.ts
    ├───app/
    │   ├───favicon.ico
    │   ├───globals.css
    │   ├───layout.tsx
    │   ├───page.tsx
    │   ├───actions/
    │   │   ├───auth.ts
    │   │   └───stripe.ts
    │   ├───login/
    │   │   └───page.tsx
    │   ├───pricing/
    │   │   └───page.tsx
    │   ├───privacy-policy/
    │   │   └───page.tsx
    │   ├───signup/
    │   │   └───page.tsx
    │   └───terms-and-conditions/
    │       └───page.tsx
    ├───components/
    │   ├───Footer.tsx
    │   ├───Header.tsx
    │   └───ui/
    │       ├───accordion.tsx
    │       ├───alert-dialog.tsx
    │       ├───alert.tsx
    │       ├───avatar.tsx
    │       ├───badge.tsx
    │       ├───button.tsx
    │       ├───calendar.tsx
    │       ├───card.tsx
    │       ├───carousel.tsx
    │       ├───chart.tsx
    │       ├───checkbox.tsx
    │       ├───collapsible.tsx
    │       ├───dialog.tsx
    │       ├───dropdown-menu.tsx
    │       ├───form.tsx
    │       ├───input.tsx
    │       ├───label.tsx
    │       ├───menubar.tsx
    │       ├───popover.tsx
    │       ├───progress.tsx
    │       ├───radio-group.tsx
    │       ├───scroll-area.tsx
    │       ├───select.tsx
    │       ├───separator.tsx
    │       ├───sheet.tsx
    │       ├───sidebar.tsx
    │       ├───skeleton.tsx
    │       ├───slider.tsx
    │       ├───switch.tsx
    │       ├───table.tsx
    │       ├───tabs.tsx
    │       ├───textarea.tsx
    │       ├───toast.tsx
    │       ├───toaster.tsx
    │       └───tooltip.tsx
    ├───hooks/
    │   ├───use-mobile.tsx
    │   └───use-toast.ts
    └───lib/
        ├───constants.ts
        ├───utils.ts
        └───supabase/
            └───server.ts
we need to create a gemini.md file take whatever you need from the info below a modern, responsive, and professional marketing website for a SaaS application called ContentPilot AI. The primary goals of this website are to attract new customers, explain the product's features, and guide them through a Stripe-powered subscription and signup process.
This website will be a separate project from the main application but will connect to the same Supabase backend for user authentication.
1. Technology Stack
•Framework: Next.js (latest version) with the App Router.
•Language: TypeScript.
•Styling: Tailwind CSS with ShadCN UI for components.
•Authentication: Supabase. The website will need to connect to an existing Supabase project. Use environment variables for NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.
•Payments: Stripe Checkout for handling monthly subscriptions.
2. Styling (CRITICAL)
The website's design must be clean, professional, and use a dark mode theme. Implement these styles in src/app/globals.css:
•Font: "Roboto". Please import it from next/font/google in the root layout.
•.
3. Website Pages & Structure
Please create the following pages:
•A. Homepage (/)
oHeader: A clean header with the ContentPilot AI logo, navigation links ("Features", "Pricing"), a "Login" button, and a primary "Sign Up" button.
oHero Section: A powerful headline (e.g., "Your AI Co-Pilot for Social Media Content"), a brief paragraph explaining the value proposition, and a primary call-to-action (CTA) button ("Choose Your Plan").
o"How It Works" Section: A visually appealing section that outlines the 5-step workflow for users:
1.Define Your Brand Voice
2.Create a Marketing Framework
3.Generate Your Content
4.Stage and Schedule
5.Export Your Schedule
o"Features" Section: A detailed breakdown of the core features. Use cards or a similar layout for each feature:
Brand Voice: Explain how users create profiles to define their brand's personality, ensuring authentic AI content.
Marketing Framework: Describe how users set a weekly theme, talking points, and daily post structure to strategically guide the AI.
AI Content Generation: Mention that the app uses Google's Gemini 2.5 Flash to create a full 7-day content plan from a simple brief.
Staging & Calendar: Detail the drag-and-drop calendar where users review, edit, generate images, and schedule their posts.
Export & Publishing: Explain the current GoHighLevel integration and mention that direct-to-social publishing (Facebook, Instagram) is coming soon.
Pricing Section: A simple preview of the pricing plan that links to the full pricing page.
Footer: Include links to legal pages and social media.
B. Pricing Page (/pricing)
Display a single subscription plan (e.g., "Pro Plan") in a card.
List the key features included in the plan.
Include a prominent CTA button: "Get Started Now".
Crucially, this button should trigger a Server Action that creates a Stripe Checkout session and redirects the user to the Stripe payment page.
C. Authentication Pages (/login and /signup)
Create standard, user-friendly forms for both login and signup.
These forms must integrate with the existing Supabase Authentication service. The signup form should create a new user in your auth.users table.
Upon successful login or signup, the user must be redirected to the main application, which will be hosted on a subdomain (e.g., https://app.contentpilot.ai).
D. Legal Pages (/privacy-policy, /terms-and-conditions)
Create placeholder pages for this content.
4. Integration with the Main Application (CRITICAL)
This is the most important part of the prompt. The website must be built with the following integrations in mind:
•Shared Supabase Backend: The website will use the same Supabase project as the application. The Server Actions for login and signup will interact directly with your Supabase database.
•Stripe Checkout Flow:
oCreate a Server Action that uses the Stripe Node.js library to create a checkout session.
oThe success_url for the Stripe session should be the URL of the main application (e.g., https://app.contentpilot.ai/welcome).
oThe cancel_url should redirect back to the pricing page.
oImportant: The prompt should state that this website is only responsible for initiating the checkout. A Stripe webhook endpoint in the main application project will handle the checkout.session.completed event to create a subscription record in the database. You do not need to build the webhook in this project.
•Environment Variables: The project will require the following environment variables:
oNEXT_PUBLIC_SUPABASE_URL
oNEXT_PUBLIC_SUPABASE_ANON_KEY
oSTRIPE_SECRET_KEY
oSTRIPE_PRICE_ID (for the subscription plan)
Please generate the complete Next.js project based on these detailed requirements.

Database table created
-- Create the subscriptions table
CREATE TABLE public.subscriptions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    stripe_customer_id text UNIQUE,
    stripe_subscription_id text UNIQUE,
    status text,
    created_at timestamptz DEFAULT now() NOT NULL,
    updated_at timestamptz DEFAULT now() NOT NULL
);

-- Create an index on the user_id column
CREATE INDEX subscriptions_user_id_idx ON public.subscriptions (user_id);

-- Add comments to the columns
COMMENT ON COLUMN public.subscriptions.status IS 'The status of the subscription, e.g., active, canceled, trialing';


User Journey
This journey involves two main actors: the Marketing Website (the new project you'll build) and the ContentPilot AI App (this existing project). They work together using a shared Supabase database.
________________________________________
1.The User Lands: A potential customer arrives at your marketing homepage (e.g., www.contentpilot.ai). They see the hero section, features, and pricing, all styled in a dark mode theme.
2.Chooses a Plan: Convinced by the value proposition, the user navigates to the /pricing page and clicks the "Get Started Now" button.
________________________________________
3.Redirect to Stripe: Clicking the button triggers a Server Action on your marketing website. This action securely communicates with Stripe and creates a Stripe Checkout Session. The user is immediately redirected to a secure, Stripe-hosted payment page.
4.Payment & Signup: On the Stripe page, the user enters their email and payment information. This is where they also create a password for their new account.
5.Successful Subscription: The user clicks "Subscribe." Stripe processes the payment and creates two records in Stripe's system: a Customer and an active Subscription.
________________________________________
This is the most critical and automated part of the journey, where the magic happens.
6.Stripe Sends a Webhook: Immediately after the successful payment, Stripe sends an automated notification called a webhook. This webhook is a secure, server-to-server message sent to a special API endpoint you will have in your main application (e.g., https://app.contentpilot.ai/api/stripe-webhook).
7.Application Listens and Acts: Your ContentPilot AI application's webhook endpoint receives the message from Stripe. The message contains the user's email, their new stripe_customer_id, and their stripe_subscription_id.
8.Database is Updated: The webhook code does two things:
oIt first uses the email to find the user that was just created in your Supabase auth.users table.
oIt then inserts a new row into your public.subscriptions table, linking the user_id to their Stripe IDs and setting their status to "active".
The Key Takeaway: The webhook is the bridge. It allows the payment system (Stripe) to automatically tell your application's database that a user has paid and should be granted access.
________________________________________
9.Redirect to the App: After the successful payment, Stripe automatically redirects the user to the success_url you defined—this will be the URL of your main application, https://app.contentpilot.ai.
10.The Bouncer at the Door (Middleware): As the user hits the app, your application's middleware runs instantly. It performs a two-step check:
oCheck 1: Are you logged in? Yes. Supabase authentication is seamless across subdomains, so the user is already authenticated.
oCheck 2: Do you have an active subscription? The middleware queries the subscriptions table for the user's ID and finds the row with the "active" status that the webhook just created.
11.Access Granted: Since the user is authenticated and has an active subscription, the middleware allows them to proceed.
________________________________________
12.The User Sees the Dashboard: The user is now inside the ContentPilot AI application and can start using the features they just paid for.
From the user's perspective, this entire process is one smooth flow from the homepage to payment to using the app, without any friction.

and how will the user access the app next time

Excellent question. The experience for a returning user is much simpler and is the key to a professional-feeling application.
Here’s the journey for a returning, subscribed user, which relies on the security middleware we'll build into the application.
Think of it like having a Two-Key System to enter a member's club:
1.Key 1: Your Identity (Authentication): Proving you are who you say you are.
2.Key 2: Your Membership Card (Subscription): Proving you have an active, paid membership.
Here’s how a returning user uses these two keys:
________________________________________
1.Click "Login": The user clicks the "Login" button in the header of your marketing site.
2.Enter Credentials: They are taken to the /login page (on the marketing site) and enter their email and password.
3.Authentication Success: The marketing site sends their credentials to Supabase, which confirms their identity. Supabase then places a secure authentication cookie in their browser.
4.Redirect to the App: The marketing site immediately redirects the user to the application at app.contentpilot.ai.
________________________________________
1.Hits the App URL: The user types app.contentpilot.ai directly into their browser.
2.The Bouncer Steps In (Middleware): The application's middleware immediately checks if the user is logged in. Since they aren't, it instantly redirects them to the login page on your marketing site (www.contentpilot.ai/login).
3.Authentication Flow: From here, the user follows the same login steps as in Scenario 1, and upon success, they are redirected back to the app.
________________________________________
This is where the second key is checked. The moment the user is redirected to app.contentpilot.ai (after logging in), the application's middleware runs instantly and performs its two-key check:
1.Is the user logged in?
oAnswer: Yes. The Supabase cookie is valid. The middleware knows their user_id.
2.Does this user have an active subscription?
oAction: The middleware takes the user_id and does a quick, server-side lookup in the subscriptions table we just created.
oQuery: SELECT status FROM subscriptions WHERE user_id = [the_user's_id]
oAnswer: Yes. The query finds their subscription record, and the status column reads "active".
Access Granted.
Because both checks pass, the user is allowed through, and the application's main dashboard loads.
This is where the system's logic shines. If a user's subscription has been canceled or a payment failed, the status in your subscriptions table would be something like "canceled" or "past_due".
In that case, the journey would be:
1.User logs in successfully (Authentication passes).
2.Middleware checks their subscription status.
3.The database reports their subscription is not "active".
4.Access Denied. The middleware redirects them away from the app and over to your pricing page (www.contentpilot.ai/pricing), perhaps with a message like "Your subscription has expired. Please choose a plan to continue."
This ensures that only paying customers can ever access the application, making the entire system secure and automated.
