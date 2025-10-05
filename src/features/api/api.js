import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE,
  credentials: "omit",
});

async function getClerkToken() {
  if (typeof window === "undefined") return undefined;
  await window?.Clerk?.load?.();
  const token = await window?.Clerk?.session?.getToken?.();
  return token || undefined;
}

const authBaseQuery = async (args, api, extraOptions) => {
  const token = await getClerkToken();

  const headers =
    typeof args === "string"
      ? {}
      : (args.headers && typeof args.headers === "object" ? args.headers : {});
  const finalHeaders = {
    "Content-Type": "application/json",
    ...headers,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const finalArgs =
    typeof args === "string"
      ? { url: args, method: "GET", headers: finalHeaders }
      : { ...args, headers: finalHeaders };

  return rawBaseQuery(finalArgs, api, extraOptions);
};

const routeFor = (category) => `/v1/${category}`;

export const api = createApi({
  reducerPath: "api",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    forecastWeather: builder.query({
      query: (city) => ({ url: "/v1/weather", method: "GET", params: { city } }),
      keepUnusedDataFor: 3600,
    }),

    recommendCasual: builder.query({
      query: (body) => ({ url: routeFor("casual"), method: "POST", body }),
      keepUnusedDataFor: 3600,
    }),
    recommendBusiness: builder.query({
      query: (body) => ({ url: routeFor("business"), method: "POST", body }),
      keepUnusedDataFor: 3600,
    }),
    recommendEvening: builder.query({
      query: (body) => ({ url: routeFor("evening"), method: "POST", body }),
      keepUnusedDataFor: 3600,
    }),
  }),
});

export const {
  useForecastWeatherQuery,
  useLazyForecastWeatherQuery,
  useRecommendCasualQuery,
  useRecommendBusinessQuery,
  useRecommendEveningQuery,
} = api;

export default api;