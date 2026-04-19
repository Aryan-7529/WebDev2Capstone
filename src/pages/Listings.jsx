import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { fetchProperties, setFilters, setPage } from '../features/properties/propertySlice';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import PropertyCard from '../components/PropertyCard';
import SkeletonCard from '../components/SkeletonCard';
import FilterSidebar from '../components/FilterSidebar';

export default function Listings() {
  const dispatch = useDispatch();
  const { listings, filters, status, total, hasMore } = useSelector(state => state.properties);
  const [searchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  // Sync URL params to filters on mount
  useEffect(() => {
    const q = searchParams.get('q');
    const type = searchParams.get('type');
    const price = searchParams.get('price');
    const updates = {};
    if (q) updates.query = q;
    if (type) updates.type = type;
    if (price) {
      const [min, max] = price.split('-').map(Number);
      updates.minPrice = min;
      updates.maxPrice = max;
    }
    if (Object.keys(updates).length > 0) {
      dispatch(setFilters(updates));
    }
  }, []);  // eslint-disable-line react-hooks/exhaustive-deps

  // Fetch on filter changes
  useEffect(() => {
    dispatch(fetchProperties(filters));
  }, [dispatch, filters]);

  // Infinite scroll
  const loadMore = useCallback(() => {
    if (hasMore && status !== 'loading') {
      dispatch(setPage(filters.page + 1));
      dispatch(fetchProperties({ ...filters, page: filters.page + 1 }));
    }
  }, [dispatch, filters, hasMore, status]);

  const sentinelRef = useInfiniteScroll(loadMore, { hasMore, isLoading: status === 'loading' });

  return (
    <main className="listings-page" id="listings-page">
      <div className="container-main">
        {/* Page Header */}
        <div className="listings-page__header">
          <div>
            <h1 className="section-title">Property Listings</h1>
            <p className="section-subtitle">
              {total} {total === 1 ? 'property' : 'properties'} found
            </p>
          </div>
          <button
            className="btn-secondary listings-page__filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
            id="toggle-filters"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="21" x2="4" y2="14" />
              <line x1="4" y1="10" x2="4" y2="3" />
              <line x1="12" y1="21" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12" y2="3" />
              <line x1="20" y1="21" x2="20" y2="16" />
              <line x1="20" y1="12" x2="20" y2="3" />
              <line x1="1" y1="14" x2="7" y2="14" />
              <line x1="9" y1="8" x2="15" y2="8" />
              <line x1="17" y1="16" x2="23" y2="16" />
            </svg>
            Filters
          </button>
        </div>

        {/* Active Filters */}
        {(filters.type !== 'All' || filters.status !== 'All' || filters.query || filters.bedrooms > 0) && (
          <div className="listings-page__active-filters" id="active-filters">
            {filters.query && <span className="filter-tag">Search: "{filters.query}" <button onClick={() => dispatch(setFilters({ query: '' }))}>×</button></span>}
            {filters.type !== 'All' && <span className="filter-tag">{filters.type} <button onClick={() => dispatch(setFilters({ type: 'All' }))}>×</button></span>}
            {filters.status !== 'All' && <span className="filter-tag">{filters.status} <button onClick={() => dispatch(setFilters({ status: 'All' }))}>×</button></span>}
            {filters.bedrooms > 0 && <span className="filter-tag">{filters.bedrooms}+ Beds <button onClick={() => dispatch(setFilters({ bedrooms: 0 }))}>×</button></span>}
          </div>
        )}

        <div className="listings-page__layout">
          {/* Sidebar */}
          <div className={`listings-page__sidebar ${showFilters ? 'open' : ''}`}>
            <FilterSidebar onClose={() => setShowFilters(false)} />
          </div>

          {/* Results */}
          <div className="listings-page__results">
            {status === 'loading' && listings.length === 0 ? (
              <div className="property-grid">
                {Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : listings.length === 0 ? (
              <div className="listings-page__empty" id="no-results">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-warm-gray)" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
                <h3>No properties found</h3>
                <p>Try adjusting your filters or search terms.</p>
              </div>
            ) : (
              <>
                <div className="property-grid">
                  {listings.map(p => <PropertyCard key={p.id} property={p} />)}
                </div>
                {status === 'loading' && (
                  <div className="property-grid" style={{ marginTop: '1.5rem' }}>
                    {Array.from({ length: 3 }, (_, i) => <SkeletonCard key={`load-${i}`} />)}
                  </div>
                )}
                <div ref={sentinelRef} style={{ height: 1 }} />
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
