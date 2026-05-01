import { configureStore } from '@reduxjs/toolkit'
import productsReducer from '../features/products/productSlice'
import categoriesReducer from '../features/categories/categorySlice'
import newsReducer from '../features/news/newsSlice'

export const store = configureStore({
  reducer: {
    products: productsReducer,
    categories: categoriesReducer,
    news: newsReducer
  }
})
