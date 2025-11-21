'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/auth';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await authService.signup(name, email, password);
      router.push('/profile');
    } catch (err: any) {
      setError(err.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-200px)] max-w-md items-center justify-center px-6 py-16">
      <div className="card-premium w-full space-y-8 p-10">
        <div className="text-center">
          <p className="mb-3 text-xs font-light uppercase tracking-[0.4em] text-muted">Get started</p>
          <h1 className="text-4xl font-light text-black">Create account</h1>
          <p className="mt-3 text-sm font-light text-muted">
            Join HangoutX to discover amazing places around you.
          </p>
        </div>

        {error && (
          <div className="rounded-apple bg-red-50 border border-red-200 p-4">
            <p className="text-sm font-light text-red-600">{error}</p>
          </div>
        )}

        <form onSubmit={handleEmailSignup} className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-light text-black">Full name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-apple border border-black/10 bg-white px-4 py-3 text-sm font-light text-black transition-all focus:border-black/20 focus:outline-none"
              placeholder="John Doe"
            />
          </div>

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
            <p className="mt-1 text-xs font-light text-muted">At least 6 characters</p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-light text-black">Confirm password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="text-center text-xs font-light text-muted">
          Already have an account?{' '}
          <Link href="/login" className="text-black underline transition-opacity hover:opacity-70">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
