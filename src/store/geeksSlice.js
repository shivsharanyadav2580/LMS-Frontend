import { createSlice } from '@reduxjs/toolkit'

const geeksSlice = createSlice({
  name: 'geeks',
  initialState: {
    courses: [],
  },
  reducers: {
    setCourseData: (state, action) => {
      state.courses = action.payload
    },
  },
})

export const { setCourseData } = geeksSlice.actions
export default geeksSlice.reducer
