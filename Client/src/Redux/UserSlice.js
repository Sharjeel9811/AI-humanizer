import { createSlice } from "@reduxjs/toolkit";




export const slice=createSlice({
  name:'user',
  initialState:{
    user:null
  },
  reducers:{
    setUserData:(state,action)=>{
      state.user=action.payload
    }
  }
})


export const {setUserData}=slice.actions

export default slice.reducer

