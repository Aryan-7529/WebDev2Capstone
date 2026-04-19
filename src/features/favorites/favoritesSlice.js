import { createSlice } from '@reduxjs/toolkit';

// Load from localStorage
function loadFavorites() {
  try {
    const stored = localStorage.getItem('urbandweller_favorites');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites) {
  try {
    localStorage.setItem('urbandweller_favorites', JSON.stringify(favorites));
  } catch {
    // localStorage not available
  }
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: loadFavorites(),
  },
  reducers: {
    toggleFavorite(state, action) {
      const property = action.payload;
      const index = state.items.findIndex(item => item.id === property.id);
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(property);
      }
      saveFavorites(state.items);
    },
    removeFavorite(state, action) {
      state.items = state.items.filter(item => item.id !== action.payload);
      saveFavorites(state.items);
    },
    clearFavorites(state) {
      state.items = [];
      saveFavorites([]);
    },
  },
});

export const { toggleFavorite, removeFavorite, clearFavorites } = favoritesSlice.actions;

export const selectIsFavorite = (state, propertyId) =>
  state.favorites.items.some(item => item.id === propertyId);

export default favoritesSlice.reducer;
