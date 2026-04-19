import { useDispatch, useSelector } from 'react-redux';
import { setFilters, clearFilters } from '../features/properties/propertySlice';

const PROPERTY_TYPES = ['All', 'House', 'Apartment', 'Condo', 'Townhouse', 'Penthouse', 'Villa'];
const STATUSES = ['All', 'For Sale', 'For Rent', 'New'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'sqft', label: 'Largest First' },
];

export default function FilterSidebar({ onClose }) {
  const dispatch = useDispatch();
  const filters = useSelector(state => state.properties.filters);

  const update = (key, value) => {
    dispatch(setFilters({ [key]: value }));
  };

  const handleClear = () => {
    dispatch(clearFilters());
  };

  return (
    <aside className="filter-sidebar" id="filter-sidebar">
      <div className="filter-sidebar__header">
        <h3>Filters</h3>
        <div className="filter-sidebar__header-actions">
          <button className="filter-sidebar__clear" onClick={handleClear}>Clear All</button>
          {onClose && (
            <button className="filter-sidebar__close" onClick={onClose} aria-label="Close filters">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Sort */}
      <div className="filter-sidebar__group">
        <label className="filter-sidebar__label">Sort By</label>
        <select
          value={filters.sort}
          onChange={(e) => update('sort', e.target.value)}
          className="filter-sidebar__select"
          id="filter-sort"
        >
          {SORT_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Property Type */}
      <div className="filter-sidebar__group">
        <label className="filter-sidebar__label">Property Type</label>
        <div className="filter-sidebar__chips">
          {PROPERTY_TYPES.map(t => (
            <button
              key={t}
              className={`filter-chip ${filters.type === t ? 'active' : ''}`}
              onClick={() => update('type', t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Status */}
      <div className="filter-sidebar__group">
        <label className="filter-sidebar__label">Status</label>
        <div className="filter-sidebar__chips">
          {STATUSES.map(s => (
            <button
              key={s}
              className={`filter-chip ${filters.status === s ? 'active' : ''}`}
              onClick={() => update('status', s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Bedrooms */}
      <div className="filter-sidebar__group">
        <label className="filter-sidebar__label">Min Bedrooms</label>
        <div className="filter-sidebar__chips">
          {[0, 1, 2, 3, 4, 5].map(n => (
            <button
              key={n}
              className={`filter-chip ${filters.bedrooms === n ? 'active' : ''}`}
              onClick={() => update('bedrooms', n)}
            >
              {n === 0 ? 'Any' : `${n}+`}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="filter-sidebar__group">
        <label className="filter-sidebar__label">Min Price</label>
        <input
          type="number"
          placeholder="$0"
          value={filters.minPrice || ''}
          onChange={(e) => update('minPrice', Number(e.target.value))}
          className="filter-sidebar__input"
          id="filter-min-price"
        />
      </div>
      <div className="filter-sidebar__group">
        <label className="filter-sidebar__label">Max Price</label>
        <input
          type="number"
          placeholder="No max"
          value={filters.maxPrice || ''}
          onChange={(e) => update('maxPrice', Number(e.target.value))}
          className="filter-sidebar__input"
          id="filter-max-price"
        />
      </div>
    </aside>
  );
}
