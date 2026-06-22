import { configureStore } from '@reduxjs/toolkit'
//@ts-ignore
import authReducer from "../features/authSlice"

export const store = configureStore({
  reducer: {
    authSlice: authReducer
  },
})
