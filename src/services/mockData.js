// Comprehensive mock data for UrbanDweller Real Estate Platform
// 25 realistic property listings with varied data

const PROPERTY_IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
  'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80',
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',
  'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80',
  'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
  'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80',
  'https://images.unsplash.com/photo-1575517111478-7f6afd0973db?w=800&q=80',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
  'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80',
  'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
  'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
  'https://images.unsplash.com/photo-1600585153490-76fb20a32601?w=800&q=80',
  'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
  'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80',
  'https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=800&q=80',
  'https://images.unsplash.com/photo-1598228723793-52759bba239c?w=800&q=80',
  'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80',
];

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80',
  'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
  'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80',
  'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=800&q=80',
];

const LOCATIONS = [
  { city: 'Manhattan', state: 'NY', lat: 40.7831, lng: -73.9712 },
  { city: 'Brooklyn', state: 'NY', lat: 40.6782, lng: -73.9442 },
  { city: 'Beverly Hills', state: 'CA', lat: 34.0736, lng: -118.4004 },
  { city: 'San Francisco', state: 'CA', lat: 37.7749, lng: -122.4194 },
  { city: 'Miami Beach', state: 'FL', lat: 25.7907, lng: -80.1300 },
  { city: 'Austin', state: 'TX', lat: 30.2672, lng: -97.7431 },
  { city: 'Seattle', state: 'WA', lat: 47.6062, lng: -122.3321 },
  { city: 'Chicago', state: 'IL', lat: 41.8781, lng: -87.6298 },
  { city: 'Denver', state: 'CO', lat: 39.7392, lng: -104.9903 },
  { city: 'Portland', state: 'OR', lat: 45.5152, lng: -122.6784 },
  { city: 'Boston', state: 'MA', lat: 42.3601, lng: -71.0589 },
  { city: 'Nashville', state: 'TN', lat: 36.1627, lng: -86.7816 },
  { city: 'Scottsdale', state: 'AZ', lat: 33.4942, lng: -111.9261 },
];

const AMENITIES_POOL = [
  'Central Air', 'Hardwood Floors', 'Granite Countertops', 'Stainless Steel Appliances',
  'Walk-in Closet', 'In-unit Laundry', 'Balcony', 'Rooftop Access', 'Gym',
  'Swimming Pool', 'Doorman', 'Parking Garage', 'Pet Friendly', 'Smart Home',
  'Wine Cellar', 'Home Theater', 'Garden', 'Fireplace', 'High Ceilings',
  'Floor-to-Ceiling Windows', 'Chef\'s Kitchen', 'Spa', 'EV Charging', 'Solar Panels',
];

const PROPERTY_TYPES = ['House', 'Apartment', 'Condo', 'Townhouse', 'Penthouse', 'Villa'];
const STATUSES = ['For Sale', 'For Rent', 'New'];
const AGENTS = [
  { name: 'Sarah Mitchell', phone: '(212) 555-0147', email: 'sarah.m@urbandweller.com', avatar: 'SM' },
  { name: 'James Rodriguez', phone: '(310) 555-0289', email: 'james.r@urbandweller.com', avatar: 'JR' },
  { name: 'Emily Chen', phone: '(415) 555-0392', email: 'emily.c@urbandweller.com', avatar: 'EC' },
  { name: 'Michael Brooks', phone: '(305) 555-0156', email: 'michael.b@urbandweller.com', avatar: 'MB' },
  { name: 'Diana Torres', phone: '(512) 555-0478', email: 'diana.t@urbandweller.com', avatar: 'DT' },
];

function pickRandom(arr, count) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generateDescription(property) {
  const intros = [
    `Stunning ${property.type.toLowerCase()} nestled in the heart of ${property.location.city}.`,
    `Welcome to this magnificent ${property.type.toLowerCase()} in ${property.location.city}, ${property.location.state}.`,
    `This exquisite ${property.type.toLowerCase()} offers an unparalleled living experience in ${property.location.city}.`,
    `A breathtaking ${property.type.toLowerCase()} that redefines luxury living in ${property.location.city}.`,
  ];
  const mids = [
    `Featuring ${property.bedrooms} spacious bedrooms and ${property.bathrooms} elegantly designed bathrooms across ${property.sqft.toLocaleString()} sq ft of meticulously crafted living space.`,
    `This ${property.sqft.toLocaleString()} sq ft residence boasts ${property.bedrooms} bedrooms, ${property.bathrooms} bathrooms, and exceptional attention to detail throughout.`,
  ];
  const endings = [
    'Natural light floods every room through oversized windows, while premium finishes create an atmosphere of refined elegance.',
    'Every detail has been thoughtfully curated to blend modern convenience with timeless design.',
    'The open floor plan seamlessly connects indoor and outdoor living spaces, perfect for entertaining.',
  ];
  return `${intros[property.id % intros.length]} ${mids[property.id % mids.length]} ${endings[property.id % endings.length]}`;
}

export const properties = Array.from({ length: 25 }, (_, i) => {
  const id = i + 1;
  const loc = LOCATIONS[i % LOCATIONS.length];
  const type = PROPERTY_TYPES[i % PROPERTY_TYPES.length];
  const status = STATUSES[i % STATUSES.length];
  const agent = AGENTS[i % AGENTS.length];
  const bedrooms = Math.floor(Math.random() * 5) + 1;
  const bathrooms = Math.floor(Math.random() * 4) + 1;
  const sqft = Math.floor(Math.random() * 4000) + 800;
  const isRent = status === 'For Rent';
  const price = isRent
    ? Math.floor(Math.random() * 8000) + 2000
    : Math.floor(Math.random() * 2000000) + 250000;
  const yearBuilt = Math.floor(Math.random() * 30) + 1994;
  const amenities = pickRandom(AMENITIES_POOL, Math.floor(Math.random() * 8) + 4);

  const property = {
    id,
    title: `${type === 'Penthouse' ? 'Luxury ' : type === 'Villa' ? 'Mediterranean ' : ''}${type} in ${loc.city}`,
    type,
    status,
    price,
    priceFormatted: isRent
      ? `$${price.toLocaleString()}/mo`
      : `$${price.toLocaleString()}`,
    location: loc,
    address: `${Math.floor(Math.random() * 9000) + 100} ${['Oak', 'Maple', 'Elm', 'Park', 'Broadway', 'Sunset', 'Willow', 'Cedar'][i % 8]} ${['St', 'Ave', 'Blvd', 'Dr', 'Ln'][i % 5]}`,
    bedrooms,
    bathrooms,
    sqft,
    yearBuilt,
    image: PROPERTY_IMAGES[i],
    gallery: [PROPERTY_IMAGES[i], ...GALLERY_IMAGES],
    amenities,
    agent,
    featured: i < 8,
    createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 86400000).toISOString(),
  };

  property.description = generateDescription(property);
  return property;
});

export const stats = {
  propertiesListed: 2847,
  happyClients: 1253,
  citiesCovered: 45,
  awardsWon: 18,
};

export const testimonials = [
  {
    id: 1,
    name: 'Alexandra Rivera',
    role: 'Home Buyer',
    text: 'UrbanDweller made finding our dream home an absolute joy. The search tools and beautiful interface made the process seamless from start to finish.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Thompson',
    role: 'Property Investor',
    text: 'The detailed property information and market insights helped me make informed investment decisions. Truly a premium experience.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sophia Laurent',
    role: 'First-time Buyer',
    text: 'As a first-time buyer, I felt confident using UrbanDweller. The filters and favorites feature made comparing properties incredibly easy.',
    rating: 5,
  },
];
