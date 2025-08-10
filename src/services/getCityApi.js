import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";
import { PrefixApi } from "../slice/PrefixApi";

const config = {
    headers: {

        "Content-Type": "multipart/form-data",
    },
};

export const CityApi = createApi({
    reducerPath: "getCityList",
    baseQuery: fetchBaseQuery({ baseUrl: PrefixApi }),
    endpoints: (builder) => ({
        getCityList: builder.query({
            query: () => `/core/displaycities/?is_display_web=true`
        }),
        getStateList: builder.query({
            query: () => `/core/state/`
        }),
        addLead: builder.mutation({
            query(body) {
                return {
                    url: `/booking/prescription_upload/?lead=true`,
                    method: 'POST',
                    body,
                    config
                }
            },

        }),
        addLeadLab: builder.mutation({
            query(body) {
                return {
                    url: `/lead/generate-lead-by-user/`,
                    method: 'POST',
                    body,

                }
            },

        }),
        getAvailableCenters: builder.query({
            query(city = "") {
                if (city !== "") {
                    return {
                        url: `/center/center-address/?display_name=${city}`,
                        method: 'GET',
                    }
                }

            },
            

        }),


    })
})


export const { useGetCityListQuery, useGetStateListQuery, useAddLeadMutation, useGetAvailableCentersQuery, useAddLeadLabMutation } = CityApi;