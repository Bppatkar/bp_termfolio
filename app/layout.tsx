import type { Metadata } from 'next';
import { Geist, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import ThemeProvider from '@/components/theme/ThemeProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HelloIntro from '@/components/portfolio/HelloIntro';
import AppleDock from '@/components/portfolio/AppleDock';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Bhanu Pratap Patkar | Full-Stack & Systems Engineer',
  description:
    'Software Engineer specializing in Next.js, TypeScript, MERN, System Design (LLD/HLD), Redis, Docker, AWS EC2, GenAI orchestration, and JavaScript DSA.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${jetbrainsMono.variable} antialiased flex flex-col min-h-dvh selection:bg-emerald-500/25 selection:text-emerald-300`}
      >
        <ThemeProvider>
          <HelloIntro/>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <AppleDock />
        </ThemeProvider>
      </body>
    </html>
  );
}
