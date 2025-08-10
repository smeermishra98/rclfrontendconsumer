// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
// import { PrefixApi } from "../slice/PrefixApi"


// //for headers

// // const headers = {
// //     Authorization: `Token ${token}`,
// // };

// // const createRequest = (url) => ({
// //     url, headers
// // })

// export const TestimonialApi = createApi({
//     reducerPath: "testimonialData",
//     baseQuery: fetchBaseQuery({ baseUrl:PrefixApi }),
//     endpoints: (builder) => ({
//         getTestimonilas: builder.query({
//             query: () => "/blog/testimonials/",
//             // query : () => createRequest("/blog/testimonials/")
//         })
//     })
// })


// export const {useGetTestimonilasQuery} = TestimonialApi;