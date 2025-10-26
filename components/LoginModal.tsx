"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  redirectTo?: string;
}

export default function LoginModal({ isOpen, onClose, redirectTo }: LoginModalProps) {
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
      console.log('Login modal redirect: User authenticated, role:', profile.role);
      
      // Close modal first
      onClose();
      
      // Use a small delay to ensure modal closes before redirect
      setTimeout(() => {
        if (redirectTo) {
          router.push(redirectTo);
        } else if (profile.role === 'admin') {
          router.push('/admin');
        } else if (profile.role === 'vendor') {
          router.push('/trader');
        } else {
          router.push('/');
        }
      }, 100);
    }
  }, [user, profile, loading, router, redirectTo, onClose]);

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
      console.log('Attempting sign in...');
      await signIn(email, password);
      console.log('Sign in successful, waiting for redirect...');
      // Redirect will be handled by useEffect
    } catch (err: any) {
      console.error('Sign in failed:', err);
      setError(err.message || 'Failed to sign in. Please check your credentials.');
    } finally {
      setIsSigningIn(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-md bg-white rounded-xl p-8 shadow-lg mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Sign In</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>
        
        <form onSubmit={handleSignIn} className="space-y-6">
          <div className="grid gap-2">
            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
            <input
              id="email"
              type="email"
              placeholder="admin@pasture.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isSigningIn}
              className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <div className="grid gap-2">
            <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="admin123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isSigningIn}
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isSigningIn}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-100 border border-red-300 rounded-md text-red-800 text-sm">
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
          <button
            onClick={() => {
              onClose();
              router.push('/auth/register');
            }}
            className="text-primary hover:underline"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
