import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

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

export const GetAllpackagesApi = createApi({
  reducerPath: 'allPackages',
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.redcliffelabs.com/api/v1" }),
  endpoints: (builder) => ({
    getAllPackages: builder.query({
      query: ({ page, cityOnurl = '', lpslug = '' ,tag,body_part,category}) => {
        return `/package/data_web/${page ? '?page=' + page : ''}${cityOnurl ? '&city=' + cityOnurl : ''
          }${lpslug ? '&lpslug=' + lpslug : ''}${tag ? '&tag='+tag:''}&package_or_test=package`
      },
    }),
    getAllTests: builder.query({
      query: ({ page, cityOnurl = '', lpslug = '' }) => {
        return `/package/data_web/?${page ? 'page=' + page : ''}${cityOnurl ? '&city=' + cityOnurl : ''
          }${lpslug ? '&lpslug=' + lpslug : ''}&package_or_test=test`
      },
    }),
    getActiveTest: builder.query({
      query: ({ packageName, page, city }) => {
        if (city== '') {
          return `/package/data_web/?page=${page}&search=${packageName}&city=delhi&package_or_test=test`
        } else {
          return `/package/data_web/?page=${page}&search=${packageName}&city=${city}&package_or_test=test`
        }
      },
    }),
 
    getActivePackage: builder.query({
      query: ({ packageName, page, cityOnurl }) => {
        if (cityOnurl == '') {
          return `/package/data_web/?page=${page}&search=${packageName}`
        } else {
          return `/package/data_web/?page=${page}&search=${packageName}&city=${cityOnurl}`
        }
      },
    }),
    }),
})

//export const {useGetTestimonilasQuery} = TestimonialApi;
{
  /** query: (page, city = "") => {

                if (city == "") {
                    `/package/data_web/?page=${page}`
                } else {
                    `/package/data_web/?&city=${city}`
                }

            }
        ///////
             query: ({packageName, page , cityOnurl}) => {
                console.log(packageName,page,cityOnurl)
                if (cityOnurl == "") {
                    `/package/data_web/?page=${page}&search=${packageName}`
                } else {
                    `/package/data_web/?page=${page}&search=${packageName}&city=${cityOnurl}`

                }
            }
        */
}
export const {
  useGetAllPackagesQuery,
  useGetAllTestsQuery,
  useGetActivePackageQuery,
  useGetActiveTestQuery,
} = GetAllpackagesApi
