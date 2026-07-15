import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isAuthenticated: false,
    userEmail: null,
    status: "idle", // idle | checking | loading | error
    bootChecked: false
  },
  reducers: {
    checkStarted(state) {
      state.status = "checking";
    },
    checkFinished(state, action) {
      state.bootChecked = true;
      state.isAuthenticated = action.payload.isAuthenticated;
      state.status = "idle";
    },
    loginStarted(state) {
      state.status = "loading";
    },
    loginSucceeded(state, action) {
      state.status = "idle";
      state.isAuthenticated = true;
      state.userEmail = action.payload.email;
    },
    loginFailed(state) {
      state.status = "error";
      state.isAuthenticated = false;
    },
    loggedOut(state) {
      state.isAuthenticated = false;
      state.userEmail = null;
    }
  }
});

export const {
  checkStarted,
  checkFinished,
  loginStarted,
  loginSucceeded,
  loginFailed,
  loggedOut
} = authSlice.actions;
export default authSlice.reducer;
