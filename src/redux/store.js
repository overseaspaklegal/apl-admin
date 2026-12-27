import { configureStore } from '@reduxjs/toolkit'
import lawyersReducer from './slices/lawyersSlice'

export const store = configureStore({
  reducer: {
    lawyers: lawyersReducer,
  },
})