import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPropertyById, clearCurrentProperty } from '../features/properties/propertySlice';
import { toggleFavorite, selectIsFavorite } from '../features/favorites/favoritesSlice';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../services/mockData';

export default function PropertyDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentProperty: property, detailStatus } = useSelector(state => state.properties);
  const isFav = useSelector(state => property ? selectIsFavorite(state, property.id) : false);
  const [activeImage, setActiveImage] = useState(0);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    dispatch(fetchPropertyById(id));
    window.scrollTo(0, 0);
    return () => dispatch(clearCurrentProperty());
  }, [dispatch, id]);

  if (detailStatus === 'loading' || !property) {
    return (
      <main className="detail-page" id="property-detail-page">
        <div className="container-main">
          <div className="detail-loading">
            <div className="skeleton-shimmer" style={{ width: '100%', height: 400, borderRadius: 14 }}></div>
            <div className="skeleton-shimmer" style={{ width: '60%', height: 32, marginTop: 24, borderRadius: 8 }}></div>
            <div className="skeleton-shimmer" style={{ width: '40%', height: 20, marginTop: 12, borderRadius: 8 }}></div>
          </div>
        </div>
      </main>
    );
  }

  const related = properties.filter(p => p.id !== property.id && p.type === property.type).slice(0, 3);

  return (
    <main className="detail-page" id="property-detail-page">
      <div className="container-main">
        {/* Breadcrumb */}
        <nav className="detail-page__breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/listings">Listings</Link>
          <span>/</span>
          <span>{property.title}</span>
        </nav>

        {/* Gallery */}
        <div className="detail-gallery" id="property-gallery">
          <div className="detail-gallery__main">
            <img src={property.gallery[activeImage]} alt={property.title} />
            <div className="detail-gallery__badges">
              <span className={`badge ${property.status === 'For Sale' ? 'badge-sale' : property.status === 'New' ? 'badge-new' : 'badge-rent'}`}>
                {property.status}
              </span>
            </div>
          </div>
          <div className="detail-gallery__thumbs">
            {property.gallery.map((img, i) => (
              <button
                key={i}
                className={`detail-gallery__thumb ${i === activeImage ? 'active' : ''}`}
                onClick={() => setActiveImage(i)}
              >
                <img src={img} alt={`View ${i + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="detail-page__layout">
          {/* Main Content */}
          <div className="detail-page__main">
            {/* Header */}
            <div className="detail-header">
              <div>
                <h1 className="detail-header__title">{property.title}</h1>
                <p className="detail-header__address">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                  </svg>
                  {property.address}, {property.location.city}, {property.location.state}
                </p>
              </div>
              <div className="detail-header__price">{property.priceFormatted}</div>
            </div>

            {/* Quick Stats */}
            <div className="detail-stats">
              <div className="detail-stat">
                <span className="detail-stat__value">{property.bedrooms}</span>
                <span className="detail-stat__label">Bedrooms</span>
              </div>
              <div className="detail-stat">
                <span className="detail-stat__value">{property.bathrooms}</span>
                <span className="detail-stat__label">Bathrooms</span>
              </div>
              <div className="detail-stat">
                <span className="detail-stat__value">{property.sqft.toLocaleString()}</span>
                <span className="detail-stat__label">Sq Ft</span>
              </div>
              <div className="detail-stat">
                <span className="detail-stat__value">{property.yearBuilt}</span>
                <span className="detail-stat__label">Year Built</span>
              </div>
            </div>

            {/* Description */}
            <div className="detail-section">
              <h2>About This Property</h2>
              <p>{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="detail-section">
              <h2>Amenities</h2>
              <div className="detail-amenities">
                {property.amenities.map(a => (
                  <span key={a} className="detail-amenity">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-forest)" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {a}
                  </span>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="detail-section">
              <h2>Location</h2>
              <div className="detail-map" id="property-map">
                <MapContainer
                  center={[property.location.lat, property.location.lng]}
                  zoom={14}
                  style={{ height: 350, width: '100%', borderRadius: 14 }}
                  scrollWheelZoom={false}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={[property.location.lat, property.location.lng]}>
                    <Popup>{property.title}</Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="detail-page__sidebar">
            {/* Agent Card */}
            <div className="agent-card" id="agent-card">
              <div className="agent-card__avatar">{property.agent.avatar}</div>
              <h3 className="agent-card__name">{property.agent.name}</h3>
              <p className="agent-card__role">Listing Agent</p>
              <div className="agent-card__contact">
                <p>{property.agent.phone}</p>
                <p>{property.agent.email}</p>
              </div>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setShowContact(!showContact)}>
                Contact Agent
              </button>
              <button
                className={`btn-secondary ${isFav ? 'active' : ''}`}
                style={{ width: '100%', justifyContent: 'center', marginTop: '0.75rem' }}
                onClick={() => dispatch(toggleFavorite(property))}
                id="detail-fav-btn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill={isFav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                </svg>
                {isFav ? 'Saved' : 'Save Property'}
              </button>
            </div>

            {showContact && (
              <div className="contact-form" id="contact-form">
                <h3>Send a Message</h3>
                <input type="text" placeholder="Your Name" className="contact-form__input" />
                <input type="email" placeholder="Email Address" className="contact-form__input" />
                <input type="tel" placeholder="Phone Number" className="contact-form__input" />
                <textarea placeholder="I'm interested in this property..." className="contact-form__textarea" rows={4}></textarea>
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Send Message</button>
              </div>
            )}
          </aside>
        </div>

        {/* Related Properties */}
        {related.length > 0 && (
          <section className="detail-related" id="related-properties">
            <h2 className="section-title">Similar Properties</h2>
            <div className="property-grid">
              {related.map(p => <PropertyCard key={p.id} property={p} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
