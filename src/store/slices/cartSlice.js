import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    selectedPlanId: null,
    proposer: null,
    uploadedDocumentKeys: [],
    quotedPremium: null
  },
  reducers: {
    planSelected(state, action) {
      state.selectedPlanId = action.payload.planId;
      state.quotedPremium = action.payload.premium;
    },
    proposerDetailsSaved(state, action) {
      state.proposer = action.payload;
    },
    documentUploaded(state, action) {
      state.uploadedDocumentKeys.push(action.payload.key);
    },
    draftCleared() {
      return cartSlice.getInitialState();
    }
  }
});

export const { planSelected, proposerDetailsSaved, documentUploaded, draftCleared } = cartSlice.actions;
export default cartSlice.reducer;
