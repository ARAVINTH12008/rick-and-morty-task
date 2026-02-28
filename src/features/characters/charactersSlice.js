import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchCharactersAPI } from "./charactersAPI";

export const fetchCharacters = createAsyncThunk(
  "characters/fetchCharacters",
  async (params, { rejectWithValue }) => {
    try {
      return await fetchCharactersAPI(params);
    } catch (error) {
      return rejectWithValue(error.response?.data || "Error");
    }
  },
);

const charactersSlice = createSlice({
  name: "characters",
  initialState: {
    list: [],
    page: 1,
    totalPages: 0,
    statusFilter: "",
    nameFilter: "",
    loading: false,
    error: null,
  },
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
      state.page = 1;
    },
    setNameFilter: (state, action) => {
      state.nameFilter = action.payload;
      state.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCharacters.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCharacters.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload?.results || [];
        state.totalPages = action.payload?.info?.pages || 0;
      })
      .addCase(fetchCharacters.rejected, (state, action) => {
        state.loading = false;
        state.list = [];
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { setPage, setStatusFilter, setNameFilter } =
  charactersSlice.actions;

export default charactersSlice.reducer;
