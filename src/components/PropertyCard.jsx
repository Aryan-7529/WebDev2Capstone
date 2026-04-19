import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toggleFavorite, selectIsFavorite } from '../features/favorites/favoritesSlice';

export default function PropertyCard({ property }) {
  const dispatch = useDispatch();
  const isFav = useSelector(state => selectIsFavorite(state, property.id));

  return (
    <div className="property-card" id={`property-card-${property.id}`}>
      {/* Image */}
      <div className="property-card__image-wrap">
        <Link to={`/property/${property.id}`}>
          <img
            src={property.image}
            alt={property.title}
            className="property-card__image"
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        <div className="property-card__badges">
          <span className={`badge ${property.status === 'For Sale' ? 'badge-sale' : property.status === 'New' ? 'badge-new' : 'badge-rent'}`}>
            {property.status}
          </span>
        </div>

        {/* Favorite */}
        <button
          className={`property-card__fav ${isFav ? 'active' : ''}`}
          onClick={() => dispatch(toggleFavorite(property))}
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
          id={`fav-btn-${property.id}`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={isFav ? 'var(--color-terracotta)' : 'none'} stroke={isFav ? 'var(--color-terracotta)' : 'white'} strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="property-card__content">
        <div className="property-card__price">{property.priceFormatted}</div>
        <Link to={`/property/${property.id}`} className="property-card__title">
          {property.title}
        </Link>
        <p className="property-card__address">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {property.address}, {property.location.city}, {property.location.state}
        </p>

        {/* Stats */}
        <div className="property-card__stats">
          <span className="property-card__stat">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 4v16h20V4zM2 12h20M8 12v8" />
            </svg>
            {property.bedrooms} Beds
          </span>
          <span className="property-card__stat">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 12h16a2 2 0 012 2v4H2v-4a2 2 0 012-2zM6 12V6a2 2 0 012-2h1" />
            </svg>
            {property.bathrooms} Baths
          </span>
          <span className="property-card__stat">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18M9 21V9" />
            </svg>
            {property.sqft.toLocaleString()} sqft
          </span>
        </div>
      </div>
    </div>
  );
}
