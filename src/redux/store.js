import { configureStore } from '@reduxjs/toolkit'
import lawyersReducer from './slices/lawyersSlice'
import transactionsReducer from './slices/transactionsSlice'
import leadsReducer from './slices/leadsSlice'

export const store = configureStore({
  reducer: {
    lawyers: lawyersReducer,
    transactions: transactionsReducer,
    leads: leadsReducer,
  },
})