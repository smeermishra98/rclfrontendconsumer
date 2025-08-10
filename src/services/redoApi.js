import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { PrefixApi } from '../slice/PrefixApi'

export const redoApi = createApi({
  reducerPath: 'whatsappOtp',
  baseQuery: fetchBaseQuery({ baseUrl: PrefixApi }),
  endpoints: (builder) => ({
    getRedoOtp: builder.mutation({
      query(body) {
        return {
          url: `notification/send-whatsapp-otp/`,
          method: 'POST',
          body,
        }
      },
    }),
  }),
})

export const { useGetRedoOtpMutation } = redoApi