import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("https://dummyjson.com/products?limit=8");

      if (!response.ok) {
        // если сервер вернул ошибку (404, 500 и т.д.)
        return rejectWithValue(`Ошибка: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data.products;
    } catch (error) {
      // если ошибка сети или парсинга JSON
      return rejectWithValue(error.message || "Неизвестная ошибка");
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    status: "idle", // idle | loading | succeeded | failed
    sort: "",
    error: null,    // добавляем поле для ошибок
  },
  reducers: {
    setSort: (state, action) => {
      state.sort = action.payload;

      if (state.sort === "title") {
        state.items.sort((a, b) => a.title.localeCompare(b.title));
      } else if (state.sort === "price") {
        state.items.sort((a, b) => a.price - b.price);
      } else if (state.sort === "stock") {
        state.items.sort((a, b) => a.stock - b.stock);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null; // очищаем старую ошибку
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Не удалось загрузить товары";
      });
  },
});

export const { setSort } = productsSlice.actions;
export default productsSlice.reducer;
