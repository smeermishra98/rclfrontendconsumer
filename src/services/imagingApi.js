import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { PrefixApi } from "../slice/PrefixApi"


export const LpPageApi = createApi({
    reducerPath: "lpreducer",
    baseQuery: fetchBaseQuery({ baseUrl: PrefixApi }),
    endpoints: (builder) => ({
        Pagedetails: builder.query({
            query: (pageSlug) => `package/data/?lpslug=${pageSlug}`
        }),
    })
})


export const { usePagedetailsQuery } = LpPageApi