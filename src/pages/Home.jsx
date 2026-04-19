import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchFeaturedProperties } from '../features/properties/propertySlice';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import SkeletonCard from '../components/SkeletonCard';
import { stats as siteStats, testimonials } from '../services/mockData';

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated.current) {
        hasAnimated.current = true;
        let start = 0;
        const duration = 2000;
        const step = (timestamp) => {
          if (!start) start = timestamp;
          const progress = Math.min((timestamp - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < rating ? 'var(--color-gold)' : 'none'} stroke="var(--color-gold)" strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function Home() {
  const dispatch = useDispatch();
  const { featured, featuredStatus } = useSelector(state => state.properties);

  useEffect(() => {
    if (featuredStatus === 'idle') {
      dispatch(fetchFeaturedProperties());
    }
  }, [dispatch, featuredStatus]);

  return (
    <main className="home" id="home-page">
      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="hero__overlay"></div>
        <div className="hero__content container-main">
          <span className="hero__tag">Premium Real Estate Platform</span>
          <h1 className="hero__title">Find Your <span className="hero__accent">Dream Home</span></h1>
          <p className="hero__subtitle">
            Discover exceptional properties in the most sought-after locations. 
            Your perfect home is just a search away.
          </p>
          <SearchBar variant="hero" />
          <div className="hero__trust">
            <div className="hero__trust-item">
              <strong>2,847+</strong>
              <span>Properties Listed</span>
            </div>
            <div className="hero__trust-divider"></div>
            <div className="hero__trust-item">
              <strong>1,253+</strong>
              <span>Happy Clients</span>
            </div>
            <div className="hero__trust-divider"></div>
            <div className="hero__trust-item">
              <strong>45+</strong>
              <span>Cities Covered</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="section featured-section" id="featured-properties">
        <div className="container-main">
          <div className="section__header">
            <div>
              <h2 className="section-title">Featured Properties</h2>
              <p className="section-subtitle">Handpicked premium listings for you</p>
            </div>
            <Link to="/listings" className="btn-secondary">
              View All
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="property-grid">
            {featuredStatus === 'loading' && Array.from({ length: 8 }, (_, i) => <SkeletonCard key={i} />)}
            {featuredStatus === 'succeeded' && featured.map(p => <PropertyCard key={p.id} property={p} />)}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section stats-section" id="stats-section">
        <div className="container-main">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-card__number">
                <AnimatedCounter target={siteStats.propertiesListed} suffix="+" />
              </div>
              <div className="stat-card__label">Properties Listed</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__number">
                <AnimatedCounter target={siteStats.happyClients} suffix="+" />
              </div>
              <div className="stat-card__label">Happy Clients</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__number">
                <AnimatedCounter target={siteStats.citiesCovered} suffix="+" />
              </div>
              <div className="stat-card__label">Cities Covered</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__number">
                <AnimatedCounter target={siteStats.awardsWon} />
              </div>
              <div className="stat-card__label">Awards Won</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section" id="testimonials-section">
        <div className="container-main">
          <div className="section__header" style={{ justifyContent: 'center', textAlign: 'center' }}>
            <div>
              <h2 className="section-title">What Our Clients Say</h2>
              <p className="section-subtitle">Trusted by thousands of homebuyers</p>
            </div>
          </div>
          <div className="testimonials-grid">
            {testimonials.map(t => (
              <div className="testimonial-card" key={t.id}>
                <StarRating rating={t.rating} />
                <p className="testimonial-card__text">"{t.text}"</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">{t.name.split(' ').map(n => n[0]).join('')}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section" id="cta-section">
        <div className="container-main">
          <div className="cta-card">
            <h2>Ready to Find Your Dream Home?</h2>
            <p>Browse thousands of premium properties and find the perfect place to call home.</p>
            <div className="cta-card__actions">
              <Link to="/listings" className="btn-primary">
                Browse Listings
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link to="/dashboard" className="btn-secondary" style={{ borderColor: 'white', color: 'white' }}>
                List Your Property
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
