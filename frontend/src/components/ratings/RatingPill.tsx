interface Props {
  rating: number;
}

export const RatingPill = ({ rating }: Props) => (
  <span className="inline-flex items-center rounded-full bg-black/5 px-3 py-1 text-xs font-light text-black">
    ★ {rating.toFixed(1)}
  </span>
);
