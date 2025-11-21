import { Review } from '@/types';
import { RatingPill } from '../ratings/RatingPill';

interface Props {
  reviews: Review[];
}

export const ReviewFeed = ({ reviews }: Props) => (
  <section className="space-y-6">
    <div>
      <h3 className="text-3xl font-light text-black">Latest reviews</h3>
      <p className="mt-2 text-sm font-light text-muted">Real-time sentiment synced with backend.</p>
    </div>
    <div className="space-y-4">
      {reviews.map((review) => (
        <article key={review._id} className="card-premium p-6">
          <div className="flex items-center justify-between">
            <p className="text-base font-light text-black">{review.userName}</p>
            <RatingPill rating={review.rating} />
          </div>
          <p className="mt-3 text-sm font-light leading-relaxed text-muted">{review.comment}</p>
          <p className="mt-3 text-xs font-light text-muted">
            {new Date(review.createdAt).toLocaleDateString()}
          </p>
        </article>
      ))}
    </div>
  </section>
);
