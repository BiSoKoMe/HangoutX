import { AdminMetrics } from '@/components/admin/AdminMetrics';

const mockMetrics = [
  { label: 'Listings', value: 248, caption: 'Active venues across 5 city clusters' },
  { label: 'Bookings (30d)', value: '1,240', caption: 'Processed via QPay' },
  { label: 'VIP Deals', value: 38, caption: 'Live offers curated with partners' },
];

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-muted">Dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Business control center</h1>
        <p className="text-sm text-slate-500">
          Manage listings, monitor bookings, launch VIP deals. Protected routes require Firebase
          admin tokens.
        </p>
      </div>
      <AdminMetrics metrics={mockMetrics} />
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">Next steps</h3>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
          <li>Connect your venue calendar for live availability.</li>
          <li>Upload VIP deals with redemption limits and promo codes.</li>
          <li>Review ratings and respond to comments from this panel.</li>
        </ul>
      </div>
    </div>
  );
}

