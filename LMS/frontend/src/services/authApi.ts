import { loggedIn } from "@/features/authSlice";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query";

export const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery: fetchBaseQuery({baseUrl: "http://localhost:3000/api/v1/user"}),
    endpoints: (builder) => ({
        signupUser: builder.mutation({
            query: (inputData) => ({
                url: "/signup",
                method: "post",
                body: inputData
            })
        }),
        signinUser: builder.mutation({
            query: (inputData) => ({
                url: "/signin",
                method: "post",
                body: inputData
            }),
            async onQueryStarted(_, {queryFulfilled, dispatch}) {
                try {
                    const result = await queryFulfilled
                    dispatch(loggedIn({user: result.data.user}))
                } catch (error) {
                    console.log("error: ", error)
                }
            }
        })
    })
})


export const {
    //@ts-ignore
    useSignupUserMutation,useSigninUserMutation
} = authApi