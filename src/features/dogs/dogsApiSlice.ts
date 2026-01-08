import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_KEY = "<API-KEY here>";
const baseUrl = "https://api.thedogapi.com/v1";

interface Breed {
  id: number;
  name: string;
  image: {
    url: string;
  };
}

export const dogsApiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders(headers) {
      headers.set("x-api-key", API_KEY);
      return headers;
    },
  }),
  endpoints(builder) {
    return {
      fetchBreeds: builder.query<Breed[], number | void>({
        query(limit = 5) {
          return `/breeds?limit=${limit}`;
        },
      }),
    };
  },
});

export const { useFetchBreedsQuery } = dogsApiSlice;
