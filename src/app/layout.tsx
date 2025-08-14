import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import { Roboto } from 'next/font/google';
import { ParallaxWrapper } from '@/components/ParallaxWrapper';

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ContentPilot AI - Your AI Co-Pilot for Social Media Content',
  description: 'Create and schedule a week of social media content in minutes with ContentPilot AI.',
  icons: {
    icon: 'https://umwvwdiphmjchbwagtlc.supabase.co/storage/v1/object/public/site-logos/ContentPilot%20AI%20(1)%20(1).png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={roboto.className}>
        <ParallaxWrapper>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster />
        </ParallaxWrapper>
      </body>
    </html>
  );
}
