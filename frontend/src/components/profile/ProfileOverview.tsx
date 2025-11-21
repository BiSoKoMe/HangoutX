import Image from 'next/image';
import { UserProfile } from '@/types';

interface Props {
  profile: UserProfile;
}

export const ProfileOverview = ({ profile }: Props) => (
  <div className="card-premium p-8">
    <div className="flex items-center gap-6">
      <Image
        src={profile.avatarUrl ?? 'https://i.pravatar.cc/120'}
        alt={profile.name}
        width={80}
        height={80}
        className="size-20 rounded-full border border-black/10 object-cover"
      />
      <div>
        <p className="text-2xl font-light text-black">{profile.name}</p>
        <p className="mt-1 text-sm font-light text-muted">{profile.email}</p>
        <p className="mt-2 text-xs font-light text-muted">
          {profile.favorites.length} saved places
        </p>
      </div>
    </div>
    <div className="mt-8 space-y-3 border-t border-black/5 pt-8">
      {profile.bookings.map((booking) => (
        <div key={booking._id} className="rounded-apple bg-black/5 p-4">
          <p className="text-base font-light text-black">{booking.placeName}</p>
          <p className="mt-1 text-sm font-light text-muted">
            {new Date(booking.schedule).toLocaleString()}
          </p>
          <p className="mt-2 text-xs font-light uppercase tracking-wider text-muted">
            {booking.status}
          </p>
        </div>
      ))}
    </div>
  </div>
);
