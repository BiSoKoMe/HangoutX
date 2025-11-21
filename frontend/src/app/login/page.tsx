'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await authService.login(email, password);
      router.push('/profile');
    } catch (err: any) {
      setError(err.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-200px)] max-w-md items-center justify-center px-6 py-16">
      <div className="card-premium w-full space-y-8 p-10">
        <div className="text-center">
          <p className="mb-3 text-xs font-light uppercase tracking-[0.4em] text-muted">Welcome back</p>
          <h1 className="text-4xl font-light text-black">Sign in</h1>
          <p className="mt-3 text-sm font-light text-muted">
            Continue to HangoutX to discover amazing places.
          </p>
        </div>

        {error && (
          <div className="rounded-apple bg-red-50 border border-red-200 p-4">
            <p className="text-sm font-light text-red-600">{error}</p>
          </div>
        )}

        <form onSubmit={handleEmailLogin} className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-light text-black">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-apple border border-black/10 bg-white px-4 py-3 text-sm font-light text-black transition-all focus:border-black/20 focus:outline-none"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-light text-black">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-apple border border-black/10 bg-white px-4 py-3 text-sm font-light text-black transition-all focus:border-black/20 focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="text-center text-xs font-light text-muted">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="text-black underline transition-opacity hover:opacity-70">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
