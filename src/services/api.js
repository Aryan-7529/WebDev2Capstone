// API service layer — uses mock data, designed for easy swap to real API
import { properties, stats, testimonials } from './mockData';

// Simulate network delay
const delay = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Get properties with optional filters
 */
export async function getProperties(filters = {}) {
  await delay(600);

  let result = [...properties];

  // Search query
  if (filters.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.location.city.toLowerCase().includes(q) ||
      p.location.state.toLowerCase().includes(q) ||
      p.address.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q)
    );
  }

  // Property type filter
  if (filters.type && filters.type !== 'All') {
    result = result.filter(p => p.type === filters.type);
  }

  // Status filter
  if (filters.status && filters.status !== 'All') {
    result = result.filter(p => p.status === filters.status);
  }

  // Price range
  if (filters.minPrice) {
    result = result.filter(p => p.price >= filters.minPrice);
  }
  if (filters.maxPrice) {
    result = result.filter(p => p.price <= filters.maxPrice);
  }

  // Bedrooms
  if (filters.bedrooms) {
    result = result.filter(p => p.bedrooms >= filters.bedrooms);
  }

  // Bathrooms
  if (filters.bathrooms) {
    result = result.filter(p => p.bathrooms >= filters.bathrooms);
  }

  // Area range
  if (filters.minArea) {
    result = result.filter(p => p.sqft >= filters.minArea);
  }
  if (filters.maxArea) {
    result = result.filter(p => p.sqft <= filters.maxArea);
  }

  // Sort
  switch (filters.sort) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    case 'sqft':
      result.sort((a, b) => b.sqft - a.sqft);
      break;
    default:
      break;
  }

  // Pagination (for infinite scroll)
  const page = filters.page || 1;
  const limit = filters.limit || 9;
  const start = (page - 1) * limit;
  const paged = result.slice(start, start + limit);

  return {
    data: paged,
    total: result.length,
    page,
    totalPages: Math.ceil(result.length / limit),
    hasMore: start + limit < result.length,
  };
}

/**
 * Get a single property by ID
 */
export async function getPropertyById(id) {
  await delay(300);
  const property = properties.find(p => p.id === Number(id));
  if (!property) throw new Error('Property not found');
  return property;
}

/**
 * Get featured properties
 */
export async function getFeaturedProperties() {
  await delay(400);
  return properties.filter(p => p.featured);
}

/**
 * Get site stats
 */
export async function getStats() {
  await delay(200);
  return stats;
}

/**
 * Get testimonials
 */
export async function getTestimonials() {
  await delay(200);
  return testimonials;
}

/**
 * Search properties by query (for autocomplete)
 */
export async function searchProperties(query) {
  await delay(200);
  if (!query) return [];
  const q = query.toLowerCase();
  return properties
    .filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.location.city.toLowerCase().includes(q)
    )
    .slice(0, 5);
}
