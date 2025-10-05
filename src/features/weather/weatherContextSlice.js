import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  location: null,
  time: null,
  weatherForecast: {},
  recommendation: {},
  tempC: null,
  gender: "",
  likeClothes: [],
  dislikeClothes: [],
  likeColours: [],
  dislikeColours: [],
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    updateLocation(state, action) {
      state.location = action.payload;
    },
    updateTime(state, action) {
      state.time = action.payload; // ms
    },
    updateGender(state, action) {
      state.gender = action.payload;
    },
    updateWeatherForecast(state, action) {
      state.weatherForecast = action.payload;
      const c = action.payload?.current?.temp_c;
      if (typeof c === "number") state.tempC = c;
    },
    updateLikeClothes(state, action) {
      state.likeClothes = Array.isArray(action.payload) ? action.payload : [];
    },
    updateDislikeClothes(state, action) {
      state.dislikeClothes = Array.isArray(action.payload)
        ? action.payload
        : [];
    },
    updateLikeColors(state, action) {
      state.likeColours = Array.isArray(action.payload) ? action.payload : [];
    },
    updateDislikeColours(state, action) {
      state.dislikeColours = Array.isArray(action.payload)
        ? action.payload
        : [];
    },
    mergePreferences(state, action) {
      const p = action.payload || {};
      if (typeof p.gender === "string")
        state.gender = p.gender || "unspecified";
      if (Array.isArray(p.likeClothes)) state.likeClothes = p.likeClothes;
      if (Array.isArray(p.dislikeClothes))
        state.dislikeClothes = p.dislikeClothes;
      if (Array.isArray(p.likeColors)) state.likeColours = p.likeColors; // clerk uses likeColors
      if (Array.isArray(p.dislikeColours))
        state.dislikeColours = p.dislikeColours; // clerk uses dislikeColours
    },

    cacheRecommendation(state, action) {
      const { category, data, fetchedAt } = action.payload || {};
      if (!category || !data) return;
      state.recommendation[category] = {
        data,
        fetchedAt: typeof fetchedAt === "number" ? fetchedAt : Date.now(),
      };
    },
    clearRecommendation(state, action) {
      const category = action.payload;
      if (!category) {
        state.recommendation = {};
      } else {
        delete state.recommendation[category];
      }
    },
    clearAll(state) {
      state.location = null;
      state.time = null;
      state.weatherForecast = null;
      state.recommendation = {};
      state.tempC = null;
      state.gender = "";
      state.likeClothes = [];
      state.dislikeClothes = [];
      state.likeColours = [];
      state.dislikeColours = [];
    },

    clearPreferences(state) {
      state.gender = "";
      state.likeClothes = [];
      state.dislikeClothes = [];
      state.likeColours = [];
      state.dislikeColours = [];
    },
  },
});

export const {
  updateLocation,
  updateTime,
  updateGender,
  updateWeatherForecast,
  cacheRecommendation,
  clearRecommendation,
  clearAll,
  updateLikeClothes,
  updateDislikeClothes,
  updateLikeColors,
  updateDislikeColours,
  mergePreferences,
  clearPreferences,
} = weatherSlice.actions;

export default weatherSlice.reducer;

export const selectLocation = (state) => state.weather.location;
export const selectTimeMs = (state) => state.weather.time;
export const selectWeather = (state) => state.weather.weatherForecast;
export const selectGender = (state) => state.weather.gender;
export const selectTempC = (state) => {
  const c = state.weather.weatherForecast?.current?.temp_c;
  return typeof c === "number" ? c : state.weather.tempC;
};
export const selectPreferences = (s) => ({
  gender: s.weather.gender || "unspecified",
  likeClothes: s.weather.likeClothes || [],
  dislikeClothes: s.weather.dislikeClothes || [],
  likeColours: s.weather.likeColours || [],
  dislikeColours: s.weather.dislikeColours || [],
});

export const selectRecommendation = (category) => (s) =>
  s.weather.recommendation?.[category] || null;
