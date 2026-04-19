import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getProperties, getPropertyById, getFeaturedProperties } from '../../services/api';

// Async thunks
export const fetchProperties = createAsyncThunk(
  'properties/fetchProperties',
  async (filters, { rejectWithValue }) => {
    try {
      return await getProperties(filters);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchPropertyById = createAsyncThunk(
  'properties/fetchPropertyById',
  async (id, { rejectWithValue }) => {
    try {
      return await getPropertyById(id);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchFeaturedProperties = createAsyncThunk(
  'properties/fetchFeaturedProperties',
  async (_, { rejectWithValue }) => {
    try {
      return await getFeaturedProperties();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialFilters = {
  query: '',
  type: 'All',
  status: 'All',
  minPrice: 0,
  maxPrice: 0,
  bedrooms: 0,
  bathrooms: 0,
  minArea: 0,
  maxArea: 0,
  sort: 'newest',
  page: 1,
  limit: 9,
};

const propertySlice = createSlice({
  name: 'properties',
  initialState: {
    listings: [],
    featured: [],
    currentProperty: null,
    filters: initialFilters,
    total: 0,
    totalPages: 0,
    hasMore: true,
    status: 'idle', // idle | loading | succeeded | failed
    detailStatus: 'idle',
    featuredStatus: 'idle',
    error: null,
  },
  reducers: {
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload, page: 1 };
    },
    clearFilters(state) {
      state.filters = { ...initialFilters };
    },
    setPage(state, action) {
      state.filters.page = action.payload;
    },
    clearCurrentProperty(state) {
      state.currentProperty = null;
      state.detailStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchProperties
      .addCase(fetchProperties.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProperties.fulfilled, (state, action) => {
        state.status = 'succeeded';
        if (action.payload.page === 1) {
          state.listings = action.payload.data;
        } else {
          state.listings = [...state.listings, ...action.payload.data];
        }
        state.total = action.payload.total;
        state.totalPages = action.payload.totalPages;
        state.hasMore = action.payload.hasMore;
      })
      .addCase(fetchProperties.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      // fetchPropertyById
      .addCase(fetchPropertyById.pending, (state) => {
        state.detailStatus = 'loading';
      })
      .addCase(fetchPropertyById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.currentProperty = action.payload;
      })
      .addCase(fetchPropertyById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.error = action.payload;
      })
      // fetchFeaturedProperties
      .addCase(fetchFeaturedProperties.pending, (state) => {
        state.featuredStatus = 'loading';
      })
      .addCase(fetchFeaturedProperties.fulfilled, (state, action) => {
        state.featuredStatus = 'succeeded';
        state.featured = action.payload;
      })
      .addCase(fetchFeaturedProperties.rejected, (state, action) => {
        state.featuredStatus = 'failed';
        state.error = action.payload;
      });
  },
});

export const { setFilters, clearFilters, setPage, clearCurrentProperty } = propertySlice.actions;
export default propertySlice.reducer;
