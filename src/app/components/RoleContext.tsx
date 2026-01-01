'use client';

import { createContext, useContext } from 'react';

const RoleContext = createContext<string | null>(null);

export function RoleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleContext.Provider value="user">
      {children}
    </RoleContext.Provider>
  );
}

export function useRoleContext() {
  return useContext(RoleContext);
}
