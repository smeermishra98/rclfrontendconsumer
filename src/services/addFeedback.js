import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { PrefixApi } from "../slice/PrefixApi"


export const feedBackApi = createApi({
    reducerPath: "feedbackApi",
    baseQuery: fetchBaseQuery({ baseUrl: PrefixApi }),
    endpoints: (builder) => ({

        addFeedback: builder.mutation({
            query(body) {
                return {
                    url: `/blog/feedback/create/`,
                    method: 'POST',
                    body,

                }
            },

        }),
        addCall: builder.mutation({
            query(body) {
                return {
                    url: `/lead/generate-lead-by-user/`,
                    method: 'POST',
                    body,

                }
            },

        }),
        addDoctor:builder.mutation({
            query(body){
                return {
                    url: `/center/website_user/create/`,
                    method: 'POST',
                    body,

                }
            }
        }),
        
    })
})

export const { useAddFeedbackMutation, useAddCallMutation , useAddDoctorMutation } = feedBackApi;