import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Simulating API call
export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  // Simulate delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  // Return dummy data
  return [
    {
      id: 1,
      name: 'Laptop',
      price: 999,
      category: 'Electronics',
      image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
    },
    {
      id: 2,
      name: 'Headphones',
      price: 199,
      category: 'Electronics',
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg',
    },
    {
      id: 3,
      name: 'T-Shirt',
      price: 29,
      category: 'Clothing',
      image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg',
    },
    {
      id: 4,
      name: 'Jeans',
      price: 59,
      category: 'Clothing',
      image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg',
    },
    {
      id: 5,
      name: 'Novel',
      price: 15,
      category: 'Books',
      image: 'https://images.pexels.com/photos/256455/pexels-photo-256455.jpeg',
    },
  ];
});

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    status: 'idle', // idle | loading | succeeded | failed
    error: null,
    filter: 'All',
    searchTerm: '',
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { setFilter, setSearchTerm } = productSlice.actions;

export const selectAllProducts = (state) => state.products.items;
export const selectFilteredProducts = (state) => {
  const categoryFiltered = state.products.filter === 'All'
    ? state.products.items
    : state.products.items.filter((item) => item.category === state.products.filter);

  const search = state.products.searchTerm.trim().toLowerCase();
  if (!search) {
    return categoryFiltered;
  }

  return categoryFiltered.filter((item) => item.name.toLowerCase().includes(search));
};
export const selectProductStatus = (state) => state.products.status;
export const selectProductFilter = (state) => state.products.filter;
export const selectProductSearchTerm = (state) => state.products.searchTerm;

export default productSlice.reducer;
