import { createSlice } from '@reduxjs/toolkit'

const initialState = [
  { id: 1, name: 'ceramics', label: 'Ceramics' },
  { id: 2, name: 'furniture', label: 'Furniture' },
  { id: 3, name: 'clothing', label: 'Clothing' }
]

const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {}
})

export default categorySlice.reducer
