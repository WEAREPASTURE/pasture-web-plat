"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode
} from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

interface ComingSoonContextType {
  showComingSoon: boolean;
  setShowComingSoon: (show: boolean) => void;
  isLoading: boolean;
  updateComingSoonSetting: (enabled: boolean) => Promise<void>;
}

const ComingSoonContext = createContext<ComingSoonContextType>({
  showComingSoon: true,
  setShowComingSoon: () => {},
  isLoading: true,
  updateComingSoonSetting: async () => {}
});

// Helper function to check if a route should be exempt
const isExemptRoute = (path: string) => {
  path = path.toLowerCase();
  
  // CRITICAL: Login pages, admin routes, and trader routes must ALWAYS be accessible
  return (
    path === "/" ||
    path === "/auth/login" || 
    path === "/login" ||
    path === "/signin" ||
    path.includes("login") ||
    path.includes("signin") ||
    path.startsWith("/admin") ||
    path.startsWith("/trader") ||
    path.startsWith("/auth") ||
    path.startsWith("/api") ||
    path.startsWith("/authenticate") ||
    path.startsWith("/firebase-test") ||
    path.startsWith("/coming-soon") ||
    path.startsWith("/shop") ||
    path.startsWith("/blog") ||
    path.startsWith("/about") ||
    path.startsWith("/contact") ||
    path.startsWith("/careers") ||
    path.startsWith("/press") ||
    path.startsWith("/help")
  );
};

export function ComingSoonProvider({ children }: { children: ReactNode }) {
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();
  const { user, profile, loading: authLoading } = useAuth();

  // Update the coming soon setting via API route
  const updateComingSoonSetting = async (enabled: boolean) => {
    try {
      const response = await fetch('/api/admin/update-coming-soon', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ enabled })
      });

      const result = await response.json();
      
      if (result.success) {
        // Update local state
        setShowComingSoon(enabled);
        console.log('Coming soon setting updated successfully:', result.message);
      } else {
        throw new Error(result.error || 'Failed to update setting');
      }
    } catch (error) {
      console.error("Error updating coming soon setting:", error);
      throw error;
    }
  };

  // Handle route changes and user status
  useEffect(() => {
    console.log('ComingSoon: Checking route', { pathname, authLoading, isLoading, user: !!user, profile: profile?.role });
    
    if (authLoading) {
      // Still loading auth, wait
      console.log('ComingSoon: Waiting for auth to load');
      return;
    }

    // Immediately exempt admin users
    if (user && profile?.role === "admin") {
      console.log('ComingSoon: Admin user detected, disabling coming soon');
      setIsLoading(false);
      setShowComingSoon(false);
      return;
    }

    // Immediately exempt certain routes
    if (isExemptRoute(pathname)) {
      console.log('ComingSoon: Exempt route detected:', pathname, 'disabling coming soon');
      setIsLoading(false);
      setShowComingSoon(false);
      return;
    }

    // For non-exempt routes, enable coming soon page
    console.log('ComingSoon: Non-exempt route, enabling coming soon');
    setIsLoading(false);
    setShowComingSoon(true);
  }, [pathname, user, profile, authLoading]);

  return (
    <ComingSoonContext.Provider
      value={{
        showComingSoon,
        setShowComingSoon,
        isLoading,
        updateComingSoonSetting
      }}
    >
      {children}
    </ComingSoonContext.Provider>
  );
}

export const useComingSoon = () => useContext(ComingSoonContext);
