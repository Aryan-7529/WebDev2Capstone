import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PROPERTY_TYPES = ['All', 'House', 'Apartment', 'Condo', 'Townhouse', 'Penthouse', 'Villa'];

export default function SearchBar({ variant = 'hero' }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [priceRange, setPriceRange] = useState('any');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (type !== 'All') params.set('type', type);
    if (priceRange !== 'any') params.set('price', priceRange);
    navigate(`/listings?${params.toString()}`);
  };

  const isHero = variant === 'hero';

  return (
    <form
      className={`search-bar ${isHero ? 'search-bar--hero' : 'search-bar--compact'}`}
      onSubmit={handleSearch}
      id="search-bar"
    >
      {/* Location / Query */}
      <div className="search-bar__field search-bar__field--main">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Search city, neighborhood, or address..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-bar__input"
          id="search-input"
        />
      </div>

      {/* Property Type */}
      <div className="search-bar__field">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="search-bar__select"
          id="search-type"
        >
          {PROPERTY_TYPES.map(t => (
            <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div className="search-bar__field">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
        </svg>
        <select
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          className="search-bar__select"
          id="search-price"
        >
          <option value="any">Any Price</option>
          <option value="0-300000">Under $300K</option>
          <option value="300000-500000">$300K – $500K</option>
          <option value="500000-1000000">$500K – $1M</option>
          <option value="1000000-2000000">$1M – $2M</option>
          <option value="2000000-99999999">$2M+</option>
        </select>
      </div>

      {/* Search Button */}
      <button type="submit" className="btn-primary search-bar__btn" id="search-submit">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        Search
      </button>
    </form>
  );
}
