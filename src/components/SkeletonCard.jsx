export default function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-card__image skeleton-shimmer"></div>
      <div className="skeleton-card__content">
        <div className="skeleton-card__line skeleton-shimmer" style={{ width: '40%', height: '1.5rem' }}></div>
        <div className="skeleton-card__line skeleton-shimmer" style={{ width: '75%', height: '1rem', marginTop: '0.5rem' }}></div>
        <div className="skeleton-card__line skeleton-shimmer" style={{ width: '90%', height: '0.875rem', marginTop: '0.5rem' }}></div>
        <div className="skeleton-card__stats">
          <div className="skeleton-card__line skeleton-shimmer" style={{ width: '30%', height: '0.875rem' }}></div>
          <div className="skeleton-card__line skeleton-shimmer" style={{ width: '30%', height: '0.875rem' }}></div>
          <div className="skeleton-card__line skeleton-shimmer" style={{ width: '30%', height: '0.875rem' }}></div>
        </div>
      </div>
    </div>
  );
}
