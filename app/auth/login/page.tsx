"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const { signIn, loading, user, profile } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Redirect based on user role after successful login
  useEffect(() => {
    if (user && profile && !loading) {
      console.log('Login redirect: User authenticated, role:', profile.role);
      // Small delay to ensure auth state is stable
      const timer = setTimeout(() => {
        if (profile.role === 'admin') {
          console.log('Redirecting to admin dashboard');
          router.push('/admin');
        } else if (profile.role === 'vendor') {
          console.log('Redirecting to trader dashboard');
          router.push('/trader');
        } else {
          console.log('Redirecting to home page');
          router.push('/'); // Default redirect for customers
        }
      }, 500); // Increased delay to ensure state is stable
      
      return () => clearTimeout(timer);
    }
  }, [user, profile, loading, router]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSigningIn(true);

    if (!email || !password) {
      setError('Please enter both email and password.');
      setIsSigningIn(false);
      return;
    }

    try {
      await signIn(email, password);
      // Redirect based on user role will be handled by useEffect after profile loads
    } catch (err: any) {
      setError(err.message || 'Failed to sign in. Please check your credentials.');
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 dark:bg-gray-900">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome Back!</h1>
          <p className="text-gray-600 dark:text-gray-400">Sign in to your Pasture account to continue.</p>
        </div>
        
        <form onSubmit={handleSignIn} className="space-y-6">
          <div className="grid gap-2">
            <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
            <input
              id="email"
              type="email"
              placeholder="admin@pasture.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isSigningIn}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <div className="grid gap-2">
            <label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="admin123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isSigningIn}
                className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isSigningIn}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-800 rounded-md text-red-800 dark:text-red-200 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSigningIn}
            className="w-full bg-primary text-white font-medium py-2 px-4 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isSigningIn ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        
        <div className="mt-6 text-center text-sm">
          Don&apos;t have an account?{' '}
          <Link href="/auth/register" className="text-primary hover:underline">
            Register
          </Link>
        </div>
        
        <div className="mt-4 text-center text-sm">
          <Link href="/" className="text-gray-500 hover:underline flex items-center justify-center gap-1">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
