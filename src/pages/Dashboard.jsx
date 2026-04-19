import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFavorite, clearFavorites } from '../features/favorites/favoritesSlice';
import PropertyCard from '../components/PropertyCard';

export default function Dashboard() {
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.items);
  const [activeTab, setActiveTab] = useState('favorites');
  const [myListings, setMyListings] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '', type: 'House', price: '', bedrooms: '', bathrooms: '', sqft: '', address: '', description: '',
  });
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setMyListings(prev => prev.map(l => l.id === editingId ? { ...l, ...formData, price: Number(formData.price), priceFormatted: `$${Number(formData.price).toLocaleString()}` } : l));
      setEditingId(null);
    } else {
      const newListing = {
        ...formData,
        id: Date.now(),
        price: Number(formData.price),
        priceFormatted: `$${Number(formData.price).toLocaleString()}`,
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        sqft: Number(formData.sqft),
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
        status: 'For Sale',
        location: { city: 'New York', state: 'NY' },
      };
      setMyListings(prev => [...prev, newListing]);
    }
    setFormData({ title: '', type: 'House', price: '', bedrooms: '', bathrooms: '', sqft: '', address: '', description: '' });
    setShowForm(false);
  };

  const handleEdit = (listing) => {
    setFormData({
      title: listing.title, type: listing.type, price: listing.price,
      bedrooms: listing.bedrooms, bathrooms: listing.bathrooms,
      sqft: listing.sqft, address: listing.address || '', description: listing.description || '',
    });
    setEditingId(listing.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setMyListings(prev => prev.filter(l => l.id !== id));
  };

  return (
    <main className="dashboard-page" id="dashboard-page">
      <div className="container-main">
        <h1 className="section-title">Dashboard</h1>
        <p className="section-subtitle">Manage your favorites and listings</p>

        {/* Tabs */}
        <div className="dashboard-tabs" id="dashboard-tabs">
          <button className={`dashboard-tab ${activeTab === 'favorites' ? 'active' : ''}`} onClick={() => setActiveTab('favorites')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </svg>
            My Favorites ({favorites.length})
          </button>
          <button className={`dashboard-tab ${activeTab === 'listings' ? 'active' : ''}`} onClick={() => setActiveTab('listings')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            My Listings ({myListings.length})
          </button>
        </div>

        {/* Favorites Tab */}
        {activeTab === 'favorites' && (
          <div className="dashboard-content" id="favorites-content">
            {favorites.length > 0 && (
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                <button className="btn-secondary" style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }} onClick={() => dispatch(clearFavorites())}>
                  Clear All
                </button>
              </div>
            )}
            {favorites.length === 0 ? (
              <div className="dashboard-empty">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-warm-gray)" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                </svg>
                <h3>No favorites yet</h3>
                <p>Browse listings and save your favorite properties here.</p>
                <Link to="/listings" className="btn-primary">Browse Listings</Link>
              </div>
            ) : (
              <div className="property-grid">
                {favorites.map(p => <PropertyCard key={p.id} property={p} />)}
              </div>
            )}
          </div>
        )}

        {/* Listings Tab */}
        {activeTab === 'listings' && (
          <div className="dashboard-content" id="listings-content">
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
              <button className="btn-primary" onClick={() => { setShowForm(!showForm); setEditingId(null); }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg>
                Add Listing
              </button>
            </div>

            {showForm && (
              <form className="dashboard-form" onSubmit={handleSubmit} id="listing-form">
                <h3>{editingId ? 'Edit Listing' : 'Add New Listing'}</h3>
                <div className="dashboard-form__grid">
                  <input type="text" placeholder="Property Title" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required className="dashboard-form__input" />
                  <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} className="dashboard-form__input">
                    {['House', 'Apartment', 'Condo', 'Townhouse', 'Penthouse', 'Villa'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <input type="number" placeholder="Price ($)" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required className="dashboard-form__input" />
                  <input type="number" placeholder="Bedrooms" value={formData.bedrooms} onChange={e => setFormData({ ...formData, bedrooms: e.target.value })} required className="dashboard-form__input" />
                  <input type="number" placeholder="Bathrooms" value={formData.bathrooms} onChange={e => setFormData({ ...formData, bathrooms: e.target.value })} required className="dashboard-form__input" />
                  <input type="number" placeholder="Square Feet" value={formData.sqft} onChange={e => setFormData({ ...formData, sqft: e.target.value })} required className="dashboard-form__input" />
                </div>
                <input type="text" placeholder="Address" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} className="dashboard-form__input" style={{ width: '100%', marginTop: '0.75rem' }} />
                <textarea placeholder="Description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="dashboard-form__textarea" rows={3}></textarea>
                <div className="dashboard-form__actions">
                  <button type="button" className="btn-secondary" onClick={() => { setShowForm(false); setEditingId(null); }}>Cancel</button>
                  <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Create'} Listing</button>
                </div>
              </form>
            )}

            {myListings.length === 0 && !showForm ? (
              <div className="dashboard-empty">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-warm-gray)" strokeWidth="1.5">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                <h3>No listings yet</h3>
                <p>Create your first property listing to get started.</p>
              </div>
            ) : (
              <div className="dashboard-listings">
                {myListings.map(l => (
                  <div key={l.id} className="dashboard-listing-card" id={`my-listing-${l.id}`}>
                    <img src={l.image} alt={l.title} className="dashboard-listing-card__image" />
                    <div className="dashboard-listing-card__info">
                      <h4>{l.title}</h4>
                      <p>{l.priceFormatted} · {l.type} · {l.bedrooms} bed · {l.bathrooms} bath · {l.sqft} sqft</p>
                    </div>
                    <div className="dashboard-listing-card__actions">
                      <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={() => handleEdit(l)}>Edit</button>
                      <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', borderColor: 'var(--color-terracotta)', color: 'var(--color-terracotta)' }} onClick={() => handleDelete(l.id)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
