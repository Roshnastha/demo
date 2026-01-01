'use client';
import { ReactNode, useEffect, useState } from 'react';
import { useRole } from './RoleContext';
import { useRouter } from 'next/navigation';

export const ProtectedRoute = ({ children, allowedRoles }: { children: ReactNode, allowedRoles: ('user'|'publisher')[] }) => {
  const { role } = useRole();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (role && allowedRoles.includes(role)) setAuthorized(true);
    else router.push('/');
  }, [role, allowedRoles, router]);

  if (!authorized) return null;
  return <>{children}</>;
};
