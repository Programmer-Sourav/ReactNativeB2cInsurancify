import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchTenantTheme } from "@/lib/api/reads/theme.reads";

export const loadTheme = createAsyncThunk("theme/load", fetchTenantTheme);

const themeSlice = createSlice({
  name: "theme",
  initialState: { config: null, status: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadTheme.pending, (state) => {
        state.status = "loading";
      })
      .addCase(loadTheme.fulfilled, (state, action) => {
        state.status = "ready";
        state.config = action.payload;
      })
      .addCase(loadTheme.rejected, (state) => {
        state.status = "error";
      });
  }
});

export default themeSlice.reducer;
