"use client"

import React from 'react';
import { useComingSoon } from '@/contexts/ComingSoonContext';
import { ComingSoonPage } from './ComingSoonPage';

interface ComingSoonOverlayProps {
  children: React.ReactNode;
}

const ComingSoonOverlay: React.FC<ComingSoonOverlayProps> = ({ children }) => {
  const { showComingSoon, isLoading } = useComingSoon();

  console.log('ComingSoonOverlay render:', { showComingSoon, isLoading });

  // Show loading state while checking settings
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show coming soon page if enabled
  if (showComingSoon) {
    console.log('ComingSoonOverlay: Showing coming soon page');
    return <ComingSoonPage />;
  }

  // Show normal site content
  console.log('ComingSoonOverlay: Showing normal content');
  return <>{children}</>;
};

export default ComingSoonOverlay;
