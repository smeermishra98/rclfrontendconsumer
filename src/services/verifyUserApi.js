import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { PrefixApi } from "../slice/PrefixApi"

export const VerifyUser = createApi({
    reducerPath: "userVerification",
    baseQuery: fetchBaseQuery({ baseUrl: PrefixApi }),
    endpoints: (builder) => ({

        verifyUser: builder.mutation({
            query(body) {
                return {
                    url: `/payment/order_payment/`,
                    method: 'POST',
                    body,
                }
            },
        }),


        frenchiseLead: builder.mutation({
            query(body) {
                return {
                    url: `/lead/franchise_lead/`,
                    method: 'POST',
                    body,

                }
            },

        }),
    
        doctorVerification : builder.mutation({
            query(body) {
                return {
                    url: `/lead/franchise_lead/`,
                    method: 'POST',
                    body,

                }
            }, 
        })
    })
})

export const { useVerifyUserMutation  , useFrenchiseLeadMutation , useDoctorVerificationMutation} = VerifyUser;