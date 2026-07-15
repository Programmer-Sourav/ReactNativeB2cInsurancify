import { createSlice } from "@reduxjs/toolkit";

const claimsSlice = createSlice({
  name: "claims",
  initialState: {
    list: [],
    draftIncidentDesc: "",
    draftAmount: null,
    draftDocumentKeys: [],
    submitStatus: "idle"
  },
  reducers: {
    claimsLoaded(state, action) {
      state.list = action.payload;
    },
    incidentDescChanged(state, action) {
      state.draftIncidentDesc = action.payload;
    },
    amountChanged(state, action) {
      state.draftAmount = action.payload;
    },
    documentAdded(state, action) {
      state.draftDocumentKeys.push(action.payload);
    },
    submitStarted(state) {
      state.submitStatus = "submitting";
    },
    submitSucceeded(state) {
      state.submitStatus = "submitted";
      state.draftIncidentDesc = "";
      state.draftAmount = null;
      state.draftDocumentKeys = [];
    },
    submitFailed(state) {
      state.submitStatus = "error";
    }
  }
});

export const {
  claimsLoaded,
  incidentDescChanged,
  amountChanged,
  documentAdded,
  submitStarted,
  submitSucceeded,
  submitFailed
} = claimsSlice.actions;
export default claimsSlice.reducer;
