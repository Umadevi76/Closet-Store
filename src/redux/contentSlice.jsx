import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchContents } from "../api/contentAPI";
import { getStateFromUrl, updateUrl } from "../utils/urlState";

const initialFromUrl = getStateFromUrl();

export const getContents = createAsyncThunk("content/getContents", async () => {
  const data = await fetchContents();
  return data;
});

const initialState = {
  allItems: [],
  filteredItems: [],
  filters: {
    Paid: false,
    Free: false,
    "View Only": false,
  },
  searchTerm: initialFromUrl.search || "",
  status: "idle",
};

const contentSlice = createSlice({
  name: "content",
  initialState,
  reducers: {
    setFilter(state, action) {
      state.filters[action.payload] = !state.filters[action.payload];
      contentSlice.caseReducers.applyFilters(state);
      updateUrl(state.filters, state.searchTerm);
    },
    setSearchTerm(state, action) {
      state.searchTerm = action.payload.toLowerCase();
      contentSlice.caseReducers.applyFilters(state);
      updateUrl(state.filters, state.searchTerm);
    },
    resetFilters(state) {
      state.filters = { Paid: false, Free: false, "View Only": false };
      state.searchTerm = "";
      state.filteredItems = state.allItems;
      updateUrl(state.filters, state.searchTerm);
    },
    applyFilters(state) {
      const activeFilters = Object.keys(state.filters).filter(
        (key) => state.filters[key]
      );

      let filtered = [...state.allItems];

      // 🧩 1. Filter by priceType
      if (activeFilters.length > 0) {
        filtered = filtered.filter((item) =>
          activeFilters.includes(item.priceType)
        );
      }

      // 🧩 2. Keyword search (title + creator)
      if (state.searchTerm) {
        filtered = filtered.filter(
          (item) =>
            item.title.toLowerCase().includes(state.searchTerm) ||
            item.creator.toLowerCase().includes(state.searchTerm)
        );
      }

      state.filteredItems = filtered;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getContents.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getContents.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.allItems = action.payload;
        contentSlice.caseReducers.applyFilters(state);
      })
      .addCase(getContents.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export const { setFilter, setSearchTerm, resetFilters } = contentSlice.actions;
export default contentSlice.reducer;
