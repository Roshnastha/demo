'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/ui/button';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useRoleContext } from '@/components/RoleContext';

export default function Home() {
  const router = useRouter();
  const { role, setRole } = useRoleContext();

  const handleLogin = (selectedRole: 'user' | 'publisher') => {
    setRole(selectedRole);
    if (selectedRole === 'user') {
      router.push('/user/dashboard');
    } else {
      router.push('/publisher/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center bg-background px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
          Welcome to News Portal
        </h1>
        <p className="text-muted-foreground mb-8 text-center max-w-lg">
          Choose your role to log in and access your personalized dashboard.
        </p>
        <div className="flex flex-col md:flex-row gap-4">
          <Button onClick={() => handleLogin('user')}>Login as User</Button>
          <Button onClick={() => handleLogin('publisher')}>Login as Publisher</Button>
        </div>
      </main>

      <Footer />
    </div>
  );
}
