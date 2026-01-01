import { ReactNode } from 'react';
import { RoleProvider } from './components/RoleContext';
import './globals.css';

export const metadata = {
  title: 'News Portal',
  description: 'Next.js News Portal with User and Publisher Dashboards',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <RoleProvider>
          {children}
        </RoleProvider>
      </body>
    </html>
  );
}
