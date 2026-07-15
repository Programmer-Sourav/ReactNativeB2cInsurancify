import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchInsuranceProducts, fetchInsuranceProductById } from "@/lib/api/reads/insurance.reads";

export const loadInsuranceList = createAsyncThunk(
  "insurance/loadList",
  async ({ category, sort } = {}) => fetchInsuranceProducts({ category, sort })
);

export const loadInsuranceDetail = createAsyncThunk("insurance/loadDetail", async (productId) =>
  fetchInsuranceProductById(productId)
);

const insuranceSlice = createSlice({
  name: "insurance",
  initialState: { list: [], listStatus: "idle", current: null, currentStatus: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadInsuranceList.pending, (state) => {
        state.listStatus = "loading";
      })
      .addCase(loadInsuranceList.fulfilled, (state, action) => {
        state.listStatus = "ready";
        state.list = action.payload;
      })
      .addCase(loadInsuranceList.rejected, (state) => {
        state.listStatus = "error";
      })
      .addCase(loadInsuranceDetail.pending, (state) => {
        state.currentStatus = "loading";
      })
      .addCase(loadInsuranceDetail.fulfilled, (state, action) => {
        state.currentStatus = "ready";
        state.current = action.payload;
      })
      .addCase(loadInsuranceDetail.rejected, (state) => {
        state.currentStatus = "error";
      });
  }
});

export default insuranceSlice.reducer;
