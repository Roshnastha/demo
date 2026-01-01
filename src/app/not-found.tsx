'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center bg-background px-4">
        <h1 className="text-6xl font-extrabold text-red-600 mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Page Not Found</h2>
        <p className="text-muted-foreground mb-6 text-center max-w-md">
          The page you are looking for does not exist or has been moved. Please check the URL or go back to the homepage.
        </p>
        <Button onClick={() => router.push('/')} className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Go Back Home
        </Button>
      </main>

      <Footer />
    </div>
  );
}
