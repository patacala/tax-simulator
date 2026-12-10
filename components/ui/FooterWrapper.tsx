'use client';

import { usePathname } from 'next/navigation';
import LandingFooter from '@/components/landing/LandingFooter';

export default function FooterWrapper() {
  const pathname = usePathname();
  const isAppPage = pathname?.startsWith('/app');
  
  if (isAppPage) {
    return null;
  }
  
  return <LandingFooter />;
} 