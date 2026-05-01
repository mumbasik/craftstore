import { createSlice } from '@reduxjs/toolkit'

const initialState = [
  {
    id: 1,
    title: 'Spring Craft Collection',
    content: 'Our spring collection includes fresh ceramic items, cozy knitted accessories, and compact wooden decor for home spaces.'
  },
  {
    id: 2,
    title: 'Weekend Discount',
    content: 'This weekend selected handmade goods are available with discounts up to 30 percent. Great time to try something new.'
  },
  {
    id: 3,
    title: 'Local Workshop Event',
    content: 'We are hosting a small local workshop where visitors can see how our products are made and learn basic craft techniques.'
  }
]

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {}
})

export default newsSlice.reducer
