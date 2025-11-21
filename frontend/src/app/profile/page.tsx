'use client';

import { useEffect, useState } from 'react';
import { ProfileOverview } from '@/components/profile/ProfileOverview';
import { getProfile } from '@/lib/api';
import { UserProfile } from '@/types';

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      const data = await getProfile();
      setProfile(data);
      setLoading(false);
    };
    loadProfile();
  }, []);

  if (loading || !profile) {
    return <div className="text-center text-muted">Loading...</div>;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-6 py-16">
      <div className="reveal-on-scroll">
        <p className="mb-3 text-xs font-light uppercase tracking-[0.4em] text-muted">Profile</p>
        <h1 className="text-5xl font-light text-black md:text-6xl">Your hangout plan</h1>
        <p className="mt-4 text-lg font-light text-muted">
          Synced with Firebase Auth + backend bookings.
        </p>
      </div>
      <div className="reveal-on-scroll">
        <ProfileOverview profile={profile} />
      </div>
    </div>
  );
}
