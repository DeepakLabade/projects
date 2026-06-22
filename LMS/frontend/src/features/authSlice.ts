import { createSlice } from "@reduxjs/toolkit"

export interface authSliceInterface {
    user: any
    isAuthenticated: boolean
}
 
const initialState: authSliceInterface = {
    user: null,
    isAuthenticated: false
}

const authSlice = createSlice({
    name: "authSlice",
    initialState,
    reducers: {
        loggedIn: (state, action) => {
            state.user = action.payload.user
            state.isAuthenticated = true
        },
        loggedOut: (state) => {
            state.user = null
            state.isAuthenticated = false
        } 
    }
})


export const {loggedIn, loggedOut} = authSlice.actions
export default authSlice.reducer